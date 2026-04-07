import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { AlertCircle, CheckCircle2, Info, TrendingUp, Trash2, CheckCheck, Bell } from 'lucide-react';

const iconMap = {
  alert:   { Icon: AlertCircle,  bg: 'bg-rose-100 dark:bg-rose-900/30',    text: 'text-rose-500 dark:text-rose-400' },
  success: { Icon: CheckCircle2, bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-500 dark:text-emerald-400' },
  info:    { Icon: TrendingUp,   bg: 'bg-blue-100 dark:bg-blue-900/30',    text: 'text-blue-500 dark:text-blue-400' },
};

const NotificationsView = () => {
  const { alerts, markAlertRead, markAllAlertsRead, deleteAlert } = useDashboard();
  const unread = alerts.filter(a => !a.read).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Notifications</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {unread > 0 ? `You have ${unread} unread notification${unread > 1 ? 's' : ''}.` : 'All caught up! No unread notifications.'}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={markAllAlertsRead}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 rounded-lg transition-colors"
          >
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="glass rounded-2xl py-24 flex flex-col items-center justify-center text-slate-400">
          <Bell className="w-12 h-12 mb-4 opacity-30" />
          <p className="text-lg font-medium text-slate-600 dark:text-slate-400">No notifications</p>
          <p className="text-sm mt-1">You're all caught up!</p>
        </div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden">
          {/* Unread section */}
          {alerts.filter(a => !a.read).length > 0 && (
            <div>
              <div className="px-6 py-3 bg-slate-50/80 dark:bg-slate-700/40 border-b border-slate-100 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Unread</p>
              </div>
              {alerts.filter(a => !a.read).map(alert => (
                <AlertRow key={alert.id} alert={alert} onRead={markAlertRead} onDelete={deleteAlert} />
              ))}
            </div>
          )}

          {/* Read section */}
          {alerts.filter(a => a.read).length > 0 && (
            <div>
              <div className="px-6 py-3 bg-slate-50/80 dark:bg-slate-700/40 border-b border-slate-100 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Earlier</p>
              </div>
              {alerts.filter(a => a.read).map(alert => (
                <AlertRow key={alert.id} alert={alert} onRead={markAlertRead} onDelete={deleteAlert} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AlertRow = ({ alert, onRead, onDelete }) => {
  const style = iconMap[alert.type] || iconMap.info;
  const Icon = alert.icon || style.Icon;

  return (
    <div
      className={`flex items-start gap-4 px-6 py-4 border-b border-slate-100 dark:border-slate-700 last:border-0 group transition-colors cursor-pointer
        ${!alert.read ? 'bg-emerald-50/40 dark:bg-emerald-900/10 hover:bg-emerald-50/70 dark:hover:bg-emerald-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'}`}
      onClick={() => onRead(alert.id)}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${style.bg}`}>
        <Icon className={`w-5 h-5 ${style.text}`} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{alert.title}</p>
          {!alert.read && <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full shrink-0 mt-1.5" />}
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{alert.body}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">{alert.time}</p>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onDelete(alert.id); }}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-md transition-all shrink-0"
        title="Dismiss"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

export default NotificationsView;
