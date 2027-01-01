import { useState } from 'react';
import { DataCategory, UserDataSelection } from '../types/database';
import * as Icons from 'lucide-react';
import { Shield, ShieldOff } from 'lucide-react';

interface DataCategoryCardProps {
  category: DataCategory;
  selection?: UserDataSelection;
  onUpdate: (updates: Partial<UserDataSelection>) => void;
  calculateValue: (category: DataCategory, volumeLevel: string) => number;
}

export const DataCategoryCard = ({
  category,
  selection,
  onUpdate,
  calculateValue,
}: DataCategoryCardProps) => {
  const isEnabled = selection?.is_enabled || false;
  const volumeLevel = selection?.volume_level || 'medium';
  const consentGiven = selection?.consent_given || false;
  const [isExpanded, setIsExpanded] = useState(false);

  const IconComponent = (Icons as any)[category.icon] || Icons.Database;

  const currentValue = isEnabled && consentGiven ? calculateValue(category, volumeLevel) : 0;

  const volumeLevels = [
    { value: 'low', label: 'Low', multiplier: '0.5x' },
    { value: 'medium', label: 'Medium', multiplier: '1x' },
    { value: 'high', label: 'High', multiplier: '1.5x' },
  ];

  return (
    <div
      className={`backdrop-blur-xl bg-white/80 dark:bg-white/5 border rounded-3xl p-6 shadow-xl transition-all duration-300 ${
        isEnabled
          ? 'border-slate-300 dark:border-white/30 shadow-lg hover:shadow-2xl'
          : 'border-slate-200 dark:border-white/10 opacity-75'
      } hover:scale-105 floating-orb`}
      style={{
        boxShadow: isEnabled && consentGiven ? `0 0 30px ${category.color}40` : undefined,
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br"
          style={{
            backgroundImage: `linear-gradient(to bottom right, ${category.color}, ${category.color}dd)`,
          }}
        >
          <IconComponent className="w-6 h-6 text-white" />
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={isEnabled}
            onChange={(e) => onUpdate({ is_enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-300 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-cyan-600 peer-checked:to-purple-600"></div>
        </label>
      </div>

      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{category.name}</h3>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{category.description}</p>

      {isEnabled && (
        <div className="space-y-4 animate-fade-in">
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
              Data Volume
            </label>
            <div className="grid grid-cols-3 gap-2">
              {volumeLevels.map((level) => (
                <button
                  key={level.value}
                  onClick={() => onUpdate({ volume_level: level.value })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    volumeLevel === level.value
                      ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white'
                      : 'bg-slate-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              {consentGiven ? (
                <Shield className="w-5 h-5 text-green-400" />
              ) : (
                <ShieldOff className="w-5 h-5 text-gray-500 dark:text-gray-500" />
              )}
              <span className="text-sm font-medium">
                {consentGiven ? 'Consent Given' : 'No Consent'}
              </span>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => onUpdate({ consent_given: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-300 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">Monthly Value</span>
              <span
                className={`text-2xl font-bold transition-all ${
                  currentValue > 0
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                ${currentValue.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      {!isEnabled && (
        <div className="text-center py-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Enable to explore value</p>
        </div>
      )}
    </div>
  );
};
