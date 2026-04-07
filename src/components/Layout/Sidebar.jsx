import React, { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  LayoutDashboard,
  ArrowRightLeft,
  PieChart,
  Settings,
  Wallet
} from 'lucide-react';
import UpgradeModal from './UpgradeModal';

const Sidebar = () => {
  const { activeTab, setActiveTab } = useDashboard();
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard',    icon: LayoutDashboard },
    { name: 'Transactions', icon: ArrowRightLeft },
    { name: 'Analytics',    icon: PieChart },
    { name: 'Settings',     icon: Settings }
  ];

  return (
    <>
      <aside className="fixed inset-y-0 left-0 w-64 glass hidden md:flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center border border-emerald-500/20">
            <Wallet className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
            FinDash
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.name);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === item.name
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 shadow-sm font-medium'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.name ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}`} />
              {item.name}
            </a>
          ))}
        </nav>

        <div className="p-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-xl p-4 border border-emerald-100/50 dark:border-emerald-700/30">
            <h4 className="font-semibold text-emerald-900 dark:text-emerald-300 mb-1">Go Premium</h4>
            <p className="text-sm text-emerald-700 dark:text-emerald-400 mb-3">Unlock all features and integrations.</p>
            <button
              onClick={() => setUpgradeOpen(true)}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-lg text-sm font-medium transition-all shadow-sm shadow-emerald-200 dark:shadow-emerald-900"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>

      <UpgradeModal isOpen={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </>
  );
};

export default Sidebar;
