import React, { useMemo } from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import Layout from './components/Layout/Layout';
import StatCard from './components/Dashboard/StatCard';
import Charts from './components/Dashboard/Charts';
import TransactionTable from './components/Transactions/TransactionTable';
import SettingsView from './components/Dashboard/SettingsView';
import NotificationsView from './components/Dashboard/NotificationsView';
import { Wallet, LogIn, LogOut } from 'lucide-react';

const DashboardView = () => {
  const { transactions, profile } = useDashboard();
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let inc = 0, exp = 0;
    transactions.forEach(t => {
      if (t.type === 'income') inc += t.amount;
      else exp += t.amount;
    });
    return { totalIncome: inc, totalExpense: exp, balance: inc - exp };
  }, [transactions]);

  return (
    <>
      <div className="mb-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, {profile.name.split(' ')[0]}! Here's what's happening with your finances.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Balance" amount={balance} icon={Wallet} type="balance" />
        <StatCard title="Total Income" amount={totalIncome} icon={LogIn} type="income" />
        <StatCard title="Total Expenses" amount={totalExpense} icon={LogOut} type="expense" />
      </div>
      <Charts transactions={transactions} />
      <div className="pb-8"><TransactionTable /></div>
    </>
  );
};

const TransactionsView = () => (
  <>
    <div className="mb-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Transactions</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and review all your financial transactions.</p>
    </div>
    <div className="pb-8"><TransactionTable /></div>
  </>
);

const AnalyticsView = ({ transactions }) => (
  <>
    <div className="mb-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Analytics</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-1">Visualise your income and spending trends over time.</p>
    </div>
    <Charts transactions={transactions} />
  </>
);

const MainContent = () => {
  const { activeTab, transactions } = useDashboard();
  return (
    <Layout>
      {activeTab === 'Dashboard'      && <DashboardView />}
      {activeTab === 'Transactions'   && <TransactionsView />}
      {activeTab === 'Analytics'      && <AnalyticsView transactions={transactions} />}
      {activeTab === 'Settings'       && <SettingsView />}
      {activeTab === 'Notifications'  && <NotificationsView />}
    </Layout>
  );
};

function App() {
  return (
    <DashboardProvider>
      <MainContent />
    </DashboardProvider>
  );
}

export default App;
