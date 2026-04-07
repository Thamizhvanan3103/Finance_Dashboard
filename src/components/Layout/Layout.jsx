import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Notification from './Notification';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex font-sans relative transition-colors duration-300">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-64 min-w-0 transition-all">
        <Header />
        <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-auto relative">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
      <Notification />
    </div>
  );
};

export default Layout;
