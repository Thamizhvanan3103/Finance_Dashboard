import React, { useState } from 'react';
import { X, Check, Zap, Shield, Star } from 'lucide-react';

const PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    icon: Zap,
    price: 199,
    period: 'month',
    color: 'blue',
    description: 'Perfect for individuals tracking personal finances.',
    features: [
      '500 transactions / month',
      'Basic charts & reports',
      'CSV export',
      'Email support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    icon: Star,
    price: 499,
    period: 'month',
    color: 'emerald',
    popular: true,
    description: 'Everything you need for serious financial management.',
    features: [
      'Unlimited transactions',
      'Advanced analytics & trends',
      'CSV & PDF export',
      'Multi-account support',
      'Priority support',
      'Custom categories',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    icon: Shield,
    price: 999,
    period: 'month',
    color: 'violet',
    description: 'Built for teams and growing businesses.',
    features: [
      'Everything in Pro',
      'Team collaboration (5 users)',
      'Role-based access',
      'API access',
      'Dedicated account manager',
      'SLA guarantee',
    ],
  },
];

const colorMap = {
  blue:    { badge: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',    ring: 'ring-blue-500',    btn: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200 dark:shadow-blue-900' },
  emerald: { badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-500', btn: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200 dark:shadow-emerald-900' },
  violet:  { badge: 'bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400',   ring: 'ring-violet-500',  btn: 'bg-violet-600 hover:bg-violet-700 shadow-violet-200 dark:shadow-violet-900' },
};

const UpgradeModal = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState('pro');

  if (!isOpen) return null;

  const selectedPkg = PACKAGES.find(p => p.id === selected);
  const c = colorMap[selectedPkg.color];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Choose a Plan</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Upgrade to unlock more features. Cancel anytime.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Package Cards */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PACKAGES.map((pkg) => {
            const colors = colorMap[pkg.color];
            const isSelected = selected === pkg.id;
            return (
              <button
                key={pkg.id}
                onClick={() => setSelected(pkg.id)}
                className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? `ring-2 ${colors.ring} border-transparent`
                    : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold bg-emerald-500 text-white px-3 py-0.5 rounded-full">
                    Most Popular
                  </span>
                )}
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${colors.badge}`}>
                  <pkg.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mt-1 mb-2">
                  <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">₹{pkg.price}</span>
                  <span className="text-xs text-slate-400">/{pkg.period}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{pkg.description}</p>
              </button>
            );
          })}
        </div>

        {/* Features of selected plan */}
        <div className="px-6 pb-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
            {selectedPkg.name} includes:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selectedPkg.features.map((f) => (
              <div key={f} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-sm text-slate-700 dark:text-slate-300">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="px-6 pb-6 pt-2">
          <button
            onClick={() => {
              alert(`Subscribing to the ${selectedPkg.name} plan at ₹${selectedPkg.price}/month… (demo)`);
              onClose();
            }}
            className={`w-full py-3 text-white font-semibold rounded-xl shadow-md transition-all active:scale-95 ${c.btn}`}
          >
            Get {selectedPkg.name} — ₹{selectedPkg.price}/mo
          </button>
          <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-3">
            No commitment. Cancel anytime. Billed monthly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
