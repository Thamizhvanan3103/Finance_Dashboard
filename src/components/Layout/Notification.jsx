import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const Notification = () => {
  const { notification } = useDashboard();

  if (!notification) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className={`px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 text-white ${notification.type === 'error' ? 'bg-rose-600' : 'bg-slate-800 dark:bg-slate-700'}`}>
        {notification.type === 'success' ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
        ) : (
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
        )}
        <p className="font-medium text-sm">{notification.message}</p>
      </div>
    </div>
  );
};

export default Notification;
