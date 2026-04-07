import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../utils';

const StatCard = ({ title, amount, icon: Icon, type }) => {
  const isPositive = type === 'income' || (type === 'balance' && amount >= 0);
  const isExpense = type === 'expense' || (type === 'balance' && amount < 0);

  const amountColor = isExpense
    ? 'text-rose-600 dark:text-rose-400'
    : isPositive
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-slate-800 dark:text-slate-100';

  const iconBgColor = isExpense
    ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400'
    : isPositive
    ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400'
    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300';

  const TrendIcon = isExpense ? TrendingDown : TrendingUp;

  return (
    <div className={cn("glass rounded-2xl p-6 relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md")}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-500 dark:text-slate-400 font-medium">{title}</h3>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", iconBgColor)}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <h2 className={cn("text-3xl font-bold tracking-tight", amountColor)}>
          ₹{Math.abs(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm">
        <span className={cn("flex items-center font-medium", isExpense ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400")}>
          <TrendIcon className="w-4 h-4 mr-1" />
          {type === 'balance' ? 'Current' : 'Total'}
        </span>
        <span className="text-slate-400 dark:text-slate-500">vs last month</span>
      </div>

      <div className={cn(
        "absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-10 pointer-events-none",
        isExpense ? "bg-rose-500" : "bg-emerald-500"
      )} />
    </div>
  );
};

export default StatCard;
