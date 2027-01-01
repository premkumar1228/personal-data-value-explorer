import { useEffect, useState } from 'react';
import { UserDataSelection } from '../types/database';
import { TrendingUp, DollarSign, Database, Shield } from 'lucide-react';

interface ValueCalculatorProps {
  selections: UserDataSelection[];
  saving: boolean;
}

export const ValueCalculator = ({ selections, saving }: ValueCalculatorProps) => {
  const [animatedMonthly, setAnimatedMonthly] = useState(0);
  const [animatedYearly, setAnimatedYearly] = useState(0);

  const totalMonthly = selections.reduce((sum, sel) => sum + (sel.monthly_value || 0), 0);
  const totalYearly = totalMonthly * 12;
  const enabledCount = selections.filter((s) => s.is_enabled).length;
  const consentCount = selections.filter((s) => s.consent_given).length;

  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const monthlyIncrement = totalMonthly / steps;
    const yearlyIncrement = totalYearly / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep < steps) {
        setAnimatedMonthly((prev) => Math.min(prev + monthlyIncrement, totalMonthly));
        setAnimatedYearly((prev) => Math.min(prev + yearlyIncrement, totalYearly));
        currentStep++;
      } else {
        clearInterval(interval);
        setAnimatedMonthly(totalMonthly);
        setAnimatedYearly(totalYearly);
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [totalMonthly, totalYearly]);

  return (
    <div className="backdrop-blur-xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/20 rounded-3xl p-8 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-500">
          <TrendingUp className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Data Value</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Real-time calculation based on your selections
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-100 dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Monthly Value</span>
          </div>
          <div className="text-4xl font-bold text-gradient-green">
            ${animatedMonthly.toFixed(2)}
          </div>
        </div>

        <div className="bg-slate-100 dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Yearly Value</span>
          </div>
          <div className="text-4xl font-bold text-gradient-brand">
            ${animatedYearly.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-100 dark:bg-white/5 rounded-xl p-4 border border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Enabled Categories</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{enabledCount}</div>
        </div>

        <div className="bg-slate-100 dark:bg-white/5 rounded-xl p-4 border border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">With Consent</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{consentCount}</div>
        </div>
      </div>

      {saving && (
          <div className="mt-4 text-center text-sm text-cyan-600 dark:text-cyan-400 animate-pulse">
          Saving changes...
        </div>
      )}

      {totalMonthly === 0 && !saving && (
        <div className="mt-4 text-center text-sm text-gray-500">
          Enable categories and give consent to unlock value
        </div>
      )}
    </div>
  );
};
