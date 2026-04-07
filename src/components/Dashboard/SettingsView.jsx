import React, { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { User, Bell, Shield, Palette } from 'lucide-react';
import { cn } from '../../utils';

const inputClass = "w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2";
const cardHeadClass = "text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6";
const rowHeadClass = "font-medium text-slate-800 dark:text-slate-100";
const rowSubClass = "text-sm text-slate-500 dark:text-slate-400";

const Toggle = ({ value, onChange }) => (
  <button
    onClick={onChange}
    className={cn("relative inline-flex h-6 w-12 items-center rounded-full transition-colors shrink-0", value ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600")}
  >
    <span className={cn("inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform", value ? "translate-x-7" : "translate-x-1")} />
  </button>
);

const SettingsView = () => {
  const { role, toggleRole, profile, updateProfile, theme, setTheme, showNotification } = useDashboard();
  const [localProfile, setLocalProfile] = useState(profile);
  const [activeSetting, setActiveSetting] = useState('profile');

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');

  const handleSave = () => updateProfile(localProfile);

  const handleChangePassword = () => {
    if (!currentPwd || !newPwd) {
      showNotification('Please fill in both password fields.', 'error');
      return;
    }
    if (newPwd.length < 6) {
      showNotification('New password must be at least 6 characters.', 'error');
      return;
    }
    setCurrentPwd('');
    setNewPwd('');
    showNotification('Password changed successfully!');
  };

  const navButtonClass = (id) => cn(
    "w-full flex items-center p-4 glass rounded-xl transition-all duration-200 text-left",
    activeSetting === id
      ? "border-emerald-500/50 dark:border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-900/20 shadow-sm"
      : "opacity-70 hover:opacity-100 hover:bg-slate-50/60 dark:hover:bg-slate-700/40"
  );

  const navTextClass = (id) => cn(
    "flex items-center gap-3 font-medium transition-colors",
    activeSetting === id
      ? "text-emerald-700 dark:text-emerald-400"
      : "text-slate-600 dark:text-slate-400"
  );

  const navIconClass = (id) => cn(
    "w-5 h-5 shrink-0",
    activeSetting === id ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500"
  );

  const themeButtonClass = (id) => cn(
    "p-4 border rounded-xl flex flex-col items-center gap-2 transition-all",
    theme === id
      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 shadow-sm text-emerald-700 dark:text-emerald-400"
      : "border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 text-slate-600 dark:text-slate-400"
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account preferences and dashboard configurations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Nav */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { id: 'profile',       label: 'Account Profile', Icon: User },
            { id: 'notifications', label: 'Notifications',   Icon: Bell },
            { id: 'appearance',    label: 'Appearance',      Icon: Palette },
            { id: 'security',      label: 'Security',        Icon: Shield },
          ].map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setActiveSetting(id)} className={navButtonClass(id)}>
              <div className={navTextClass(id)}>
                <Icon className={navIconClass(id)} /> {label}
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-2">

          {/* Profile */}
          {activeSetting === 'profile' && (
            <div className="glass p-6 sm:p-8 rounded-2xl animate-in fade-in duration-300">
              <h3 className={cardHeadClass}>Account Profile</h3>
              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Display Name</label>
                  <input
                    type="text"
                    value={localProfile.name}
                    onChange={(e) => setLocalProfile({ ...localProfile, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    value={localProfile.email}
                    onChange={(e) => setLocalProfile({ ...localProfile, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="pt-2">
                  <button onClick={handleSave} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                    Save Changes
                  </button>
                </div>
                <div className="pt-6 mt-2 border-t border-slate-100 dark:border-slate-700">
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-1">Role Management</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                    Current role: <strong className="uppercase text-emerald-600 dark:text-emerald-400">{role}</strong>
                  </p>
                  <button onClick={toggleRole} className="px-5 py-2 bg-slate-800 dark:bg-slate-600 hover:bg-slate-700 dark:hover:bg-slate-500 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                    Switch to {role === 'admin' ? 'Viewer' : 'Admin'} Mode
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeSetting === 'notifications' && (
            <div className="glass p-6 sm:p-8 rounded-2xl animate-in fade-in duration-300">
              <h3 className={cardHeadClass}>Notification Preferences</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className={rowHeadClass}>Email Alerts</h4>
                    <p className={rowSubClass}>Receive weekly summaries and important security updates.</p>
                  </div>
                  <Toggle value={emailAlerts} onChange={() => setEmailAlerts(!emailAlerts)} />
                </div>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div>
                    <h4 className={rowHeadClass}>Push Notifications</h4>
                    <p className={rowSubClass}>Get instant alerts for new large transactions across devices.</p>
                  </div>
                  <Toggle value={pushAlerts} onChange={() => setPushAlerts(!pushAlerts)} />
                </div>
              </div>
            </div>
          )}

          {/* Appearance */}
          {activeSetting === 'appearance' && (
            <div className="glass p-6 sm:p-8 rounded-2xl animate-in fade-in duration-300">
              <h3 className={cardHeadClass}>Appearance</h3>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-4">Dashboard Theme</p>
              <div className="grid grid-cols-3 gap-4">
                <button onClick={() => setTheme('light')} className={themeButtonClass('light')}>
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" />
                  <span className="text-sm font-medium">Light</span>
                </button>
                <button onClick={() => setTheme('dark')} className={themeButtonClass('dark')}>
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-600" />
                  <span className="text-sm font-medium">Dark</span>
                </button>
                <button onClick={() => setTheme('system')} className={themeButtonClass('system')}>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-200 to-slate-800 border border-slate-300" />
                  <span className="text-sm font-medium">System</span>
                </button>
              </div>
            </div>
          )}

          {/* Security */}
          {activeSetting === 'security' && (
            <div className="glass p-6 sm:p-8 rounded-2xl animate-in fade-in duration-300">
              <h3 className={cardHeadClass}>Security Settings</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
                  <div>
                    <h4 className={rowHeadClass}>Two-Factor Authentication</h4>
                    <p className={rowSubClass}>Require an extra security step when logging in.</p>
                  </div>
                  <Toggle value={twoFactor} onChange={() => setTwoFactor(!twoFactor)} />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-100 mb-4">Update Password</h4>
                  <div className="space-y-3 max-w-sm">
                    <div>
                      <label className={labelClass}>Current Password</label>
                      <input
                        type="password"
                        placeholder="Enter current password"
                        value={currentPwd}
                        onChange={e => setCurrentPwd(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>New Password</label>
                      <input
                        type="password"
                        placeholder="Min. 6 characters"
                        value={newPwd}
                        onChange={e => setNewPwd(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <button
                      onClick={handleChangePassword}
                      className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm mt-1"
                    >
                      Change Password
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SettingsView;
