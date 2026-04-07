import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const TransactionForm = ({ isOpen, onClose, initialData }) => {
  const { addTransaction, updateTransaction } = useDashboard();

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  React.useEffect(() => {
    if (initialData) {
      setFormData({
        description: initialData.description,
        amount: initialData.amount.toString(),
        category: initialData.category,
        type: initialData.type,
        date: initialData.date.split('T')[0]
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        category: '',
        type: 'expense',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.category) return;

    const submittedData = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (initialData) {
      updateTransaction(initialData.id, submittedData);
    } else {
      addTransaction(submittedData);
    }

    onClose();
  };

  const inputClass = "w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all";
  const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{initialData ? 'Edit Transaction' : 'New Transaction'}</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div
              className={`p-3 rounded-xl border cursor-pointer transition-all ${formData.type === 'expense' ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20' : 'border-slate-200 dark:border-slate-600 hover:border-slate-300'}`}
              onClick={() => setFormData({...formData, type: 'expense'})}
            >
              <p className={`text-center font-medium ${formData.type === 'expense' ? 'text-rose-700 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>Expense</p>
            </div>
            <div
              className={`p-3 rounded-xl border cursor-pointer transition-all ${formData.type === 'income' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 'border-slate-200 dark:border-slate-600 hover:border-slate-300'}`}
              onClick={() => setFormData({...formData, type: 'income'})}
            >
              <p className={`text-center font-medium ${formData.type === 'income' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>Income</p>
            </div>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <input
              required
              type="text"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className={inputClass}
              placeholder="e.g., Grocery Shopping"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Amount (₹)</label>
              <input
                required
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={e => setFormData({...formData, amount: e.target.value})}
                className={inputClass}
                placeholder="0.00"
              />
            </div>
            <div>
              <label className={labelClass}>Date</label>
              <input
                required
                type="date"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <input
              required
              type="text"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
              className={inputClass}
              placeholder="e.g., Food, Rent, Salary..."
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-sm transition-colors"
            >
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
