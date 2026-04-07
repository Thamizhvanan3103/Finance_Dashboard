import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';
import { TrendingUp, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

const INITIAL_ALERTS = [
  { id: 1, type: 'alert',   icon: AlertCircle,  title: 'Large expense detected',     body: 'A ₹12,000 expense was recorded under Rent.',             time: '2m ago',  read: false },
  { id: 2, type: 'success', icon: CheckCircle2, title: 'Income goal reached!',        body: 'Your monthly income target of ₹50,000 is met.',         time: '1h ago',  read: false },
  { id: 3, type: 'info',    icon: TrendingUp,   title: 'Spending trend detected',     body: 'Your Food expenses have increased by 20% this month.',  time: '3h ago',  read: false },
  { id: 4, type: 'info',    icon: Info,         title: 'New feature: Analytics tab',  body: 'Explore charts and spending trends in the Analytics tab.', time: '5h ago', read: true  },
  { id: 5, type: 'alert',   icon: AlertCircle,  title: 'Budget limit warning',        body: 'You have used 85% of your Food budget for this month.', time: '1d ago',  read: true  },
  { id: 6, type: 'success', icon: CheckCircle2, title: 'Transaction synced',          body: 'Your last 3 transactions were saved successfully.',      time: '2d ago',  read: true  },
];

const DashboardContext = createContext();

export const useDashboard = () => {
  return useContext(DashboardContext);
};

export const DashboardProvider = ({ children }) => {
  // Role can be 'admin' or 'viewer'
  const [role, setRole] = useState('admin');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [notification, setNotification] = useState(null);
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('finance-profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return { name: 'Alex Financer', email: 'alex@example.com' };
  });
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finance-theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('finance-theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('finance-profile', JSON.stringify(profile));
  }, [profile]);
  
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  
  // Initialize transactions from localStorage if available, otherwise mock data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance-transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse transactions from local storage');
      }
    }
    return mockTransactions;
  });

  // Persist to local storage whenever transactions change
  useEffect(() => {
    localStorage.setItem('finance-transactions', JSON.stringify(transactions));
  }, [transactions]);

  const toggleRole = () => {
    setRole((prev) => (prev === 'admin' ? 'viewer' : 'admin'));
  };

  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      { id: Date.now().toString(), ...transaction },
      ...prev
    ]);
    showNotification('Transaction added successfully!');
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showNotification('Transaction deleted!');
  };

  const updateTransaction = (id, updatedFields) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
    showNotification('Transaction updated successfully!');
  };

  const updateProfile = (newProfile) => {
    setProfile(newProfile);
    showNotification('Profile updated successfully!');
  };

  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const markAlertRead = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  const markAllAlertsRead = () => setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  const deleteAlert = (id) => setAlerts(prev => prev.filter(a => a.id !== id));

  return (
    <DashboardContext.Provider
      value={{
        role,
        toggleRole,
        transactions,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        notification,
        showNotification,
        activeTab,
        setActiveTab,
        profile,
        updateProfile,
        theme,
        setTheme,
        alerts,
        markAlertRead,
        markAllAlertsRead,
        deleteAlert,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
