import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { DataCategory, UserDataSelection } from '../types/database';
import { DataCategoryCard } from '../components/DataCategoryCard';
import { ValueCalculator } from '../components/ValueCalculator';
import { Loader2, Info } from 'lucide-react';

export const Dashboard = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState<DataCategory[]>([]);
  const [selections, setSelections] = useState<Map<string, UserDataSelection>>(new Map());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    try {
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('data_categories')
        .select('*')
        .order('name');

      if (categoriesError) throw categoriesError;

      const { data: selectionsData, error: selectionsError } = await supabase
        .from('user_data_selections')
        .select('*')
        .eq('user_id', user.id);

      if (selectionsError) throw selectionsError;

      setCategories(categoriesData || []);

      const selectionsMap = new Map();
      (selectionsData || []).forEach((selection) => {
        selectionsMap.set(selection.category_id, selection);
      });
      setSelections(selectionsMap);

      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const calculateValue = (category: DataCategory, volumeLevel: string): number => {
    const multipliers = { low: 0.5, medium: 1, high: 1.5 };
    return category.base_value * (multipliers[volumeLevel as keyof typeof multipliers] || 1);
  };

  const updateSelection = async (
    categoryId: string,
    updates: Partial<UserDataSelection>
  ) => {
    if (!user) return;

    setSaving(true);

    try {
      const currentSelection = selections.get(categoryId);
      const category = categories.find((c) => c.id === categoryId);
      if (!category) return;

      const volumeLevel = updates.volume_level || currentSelection?.volume_level || 'medium';
      const isEnabled = updates.is_enabled !== undefined ? updates.is_enabled : currentSelection?.is_enabled || false;
      const consentGiven = updates.consent_given !== undefined ? updates.consent_given : currentSelection?.consent_given || false;
      const monthlyValue = isEnabled && consentGiven ? calculateValue(category, volumeLevel) : 0;

      if (currentSelection) {
        const { error } = await supabase
          .from('user_data_selections')
          .update({
            ...updates,
            monthly_value: monthlyValue,
            updated_at: new Date().toISOString(),
          })
          .eq('id', currentSelection.id);

        if (error) throw error;

        setSelections(
          new Map(
            selections.set(categoryId, {
              ...currentSelection,
              ...updates,
              monthly_value: monthlyValue,
            })
          )
        );
      } else {
        const { data, error } = await supabase
          .from('user_data_selections')
          .insert({
            user_id: user.id,
            category_id: categoryId,
            is_enabled: isEnabled,
            volume_level: volumeLevel,
            consent_given: consentGiven,
            monthly_value: monthlyValue,
          })
          .select()
          .single();

        if (error) throw error;
        if (data) {
          setSelections(new Map(selections.set(categoryId, data)));
        }
      }

      await saveValueHistory();
    } catch (error) {
      console.error('Error updating selection:', error);
    } finally {
      setSaving(false);
    }
  };

  const saveValueHistory = async () => {
    if (!user) return;

    const totalMonthly = Array.from(selections.values()).reduce(
      (sum, sel) => sum + (sel.monthly_value || 0),
      0
    );
    const categoriesCount = Array.from(selections.values()).filter((s) => s.is_enabled).length;
    const consentCount = Array.from(selections.values()).filter((s) => s.consent_given).length;

    await supabase.from('value_history').insert({
      user_id: user.id,
      total_monthly_value: totalMonthly,
      total_yearly_value: totalMonthly * 12,
      categories_count: categoriesCount,
      consent_count: consentCount,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gradient-brand">
            Your Data Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Explore, enable, and control your personal data categories
          </p>
        </div>

        <div className="mb-8">
          <ValueCalculator selections={Array.from(selections.values())} saving={saving} />
        </div>

        <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
          <Info className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-slate-600 dark:text-gray-300">
            <p className="font-semibold text-cyan-700 dark:text-cyan-400 mb-1">How it works:</p>
            <p>
              Toggle data categories ON to enable them. Adjust the volume slider to set how much data you have.
              Give CONSENT to unlock the monetary value. Only data with consent contributes to your total value.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <DataCategoryCard
              key={category.id}
              category={category}
              selection={selections.get(category.id)}
              onUpdate={(updates) => updateSelection(category.id, updates)}
              calculateValue={calculateValue}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
