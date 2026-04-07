import React, { useState, useRef, useEffect } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Bell, Search, User, ArrowUpRight, ArrowDownRight, Settings, LogOut, CheckCheck, Trash2 } from 'lucide-react';

const useDropdown = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return { open, setOpen, ref };
};

const iconColorMap = {
  alert:   'bg-rose-100 dark:bg-rose-900/30 text-rose-500 dark:text-rose-400',
  success: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 dark:text-emerald-400',
  info:    'bg-blue-100 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400',
};

const Header = () => {
  const { role, toggleRole, transactions, profile, setActiveTab, alerts, markAlertRead, markAllAlertsRead, deleteAlert } = useDashboard();

  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const bellDropdown = useDropdown();
  const profileDropdown = useDropdown();

  const unread = alerts.filter(n => !n.read).length;

  const suggestions = query.trim().length >= 1
    ? transactions.filter(t =>
        t.description.toLowerCase().includes(query.toLowerCase()) ||
        t.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    const handler = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-10 glass border-b border-white/20 dark:border-slate-700/50 h-20 px-6 sm:px-10 flex items-center justify-between">
      {/* Mobile Title */}
      <div className="md:hidden">
        <span className="text-xl font-bold text-slate-800 dark:text-slate-100">FinDash</span>
      </div>

      {/* Search */}
      <div className="hidden sm:flex flex-1 max-w-md relative" ref={searchRef}>
        <div className="flex items-center w-full bg-slate-100/80 dark:bg-slate-700/50 rounded-full px-4 py-2 border border-slate-200/50 dark:border-slate-600/50 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
          <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={query}
            onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            className="bg-transparent border-none outline-none pl-3 w-full text-slate-700 dark:text-slate-200 placeholder-slate-400 text-sm"
          />
          {query && (
            <button onClick={() => { setQuery(''); setShowSuggestions(false); }} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs pl-2">✕</button>
          )}
        </div>
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
            <p className="px-4 py-2 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide border-b border-slate-100 dark:border-slate-700">Suggestions</p>
            {suggestions.map(t => (
              <button key={t.id} onClick={() => { setQuery(t.description); setShowSuggestions(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-left">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${t.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-rose-100 dark:bg-rose-900/30'}`}>
                  {t.type === 'income' ? <ArrowUpRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <ArrowDownRight className="w-4 h-4 text-rose-600 dark:text-rose-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">{t.description}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{t.category} · {t.date}</p>
                </div>
                <span className={`text-sm font-semibold shrink-0 ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                </span>
              </button>
            ))}
          </div>
        )}
        {showSuggestions && query.trim().length >= 1 && suggestions.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl px-4 py-6 text-center z-50">
            <p className="text-sm text-slate-500 dark:text-slate-400">No transactions match "<strong>{query}</strong>"</p>
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4 sm:gap-5 ml-auto">
        {/* Role Switcher */}
        <div className="flex items-center gap-2 pr-4 sm:pr-5 border-r border-slate-200 dark:border-slate-700">
          <label className="text-sm font-medium text-slate-600 dark:text-slate-400 hidden sm:block">Role:</label>
          <button onClick={toggleRole}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide uppercase transition-colors border ${
              role === 'admin'
                ? 'bg-slate-800 text-white border-slate-800 hover:bg-slate-700 dark:bg-emerald-700 dark:border-emerald-700'
                : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600'
            }`}>
            {role}
          </button>
        </div>

        {/* Bell */}
        <div className="relative" ref={bellDropdown.ref}>
          <button
            onClick={() => { bellDropdown.setOpen(o => !o); profileDropdown.setOpen(false); }}
            className="relative text-slate-500 dark:text-slate-400 hover:text-emerald-600 transition-colors"
          >
            <Bell className="w-6 h-6" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white dark:border-slate-900">
                {unread}
              </span>
            )}
          </button>

          {bellDropdown.open && (
            <div className="absolute right-0 top-full mt-3 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm">Notifications {unread > 0 && <span className="ml-1 text-xs bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 rounded-full">{unread}</span>}</h3>
                {unread > 0 && (
                  <button onClick={markAllAlertsRead} className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 hover:underline">
                    <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-72 overflow-y-auto">
                {alerts.slice(0, 5).map(n => (
                  <div key={n.id}
                    onClick={() => markAlertRead(n.id)}
                    className={`flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/40 group ${!n.read ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${iconColorMap[n.type] || iconColorMap.info}`}>
                      <n.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">{n.title}</p>
                        <div className="flex items-center gap-1 shrink-0">
                          {!n.read && <span className="w-2 h-2 bg-emerald-500 rounded-full" />}
                          <button onClick={(e) => { e.stopPropagation(); deleteAlert(n.id); }} className="hidden group-hover:block text-slate-300 hover:text-rose-500 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{n.body}</p>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  onClick={() => { setActiveTab('Notifications'); bellDropdown.setOpen(false); }}
                  className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline w-full text-center font-medium"
                >
                  View all {alerts.length} notifications →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileDropdown.ref}>
          <button
            onClick={() => { profileDropdown.setOpen(o => !o); bellDropdown.setOpen(false); }}
            className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 border-2 border-emerald-200 dark:border-emerald-700 flex items-center justify-center text-emerald-700 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-800/50 transition-colors font-bold text-sm"
          >
            {profile.name.charAt(0).toUpperCase()}
          </button>

          {profileDropdown.open && (
            <div className="absolute right-0 top-full mt-3 w-60 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden">
              <div className="px-4 py-4 border-b border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-lg font-bold border border-emerald-200 dark:border-emerald-700">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{profile.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{profile.email}</p>
                  </div>
                </div>
              </div>
              <div className="py-2">
                <button
                  onClick={() => { setActiveTab('Settings'); profileDropdown.setOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <Settings className="w-4 h-4 text-slate-400" /> Account Settings
                </button>
                <button
                  onClick={() => { profileDropdown.setOpen(false); alert('Logged out (demo)'); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
