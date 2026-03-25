import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Profile as ProfileType, ValueHistory } from '../types/database';
import { User, Mail, Calendar, TrendingUp, Loader2 } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [history, setHistory] = useState<ValueHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user) return;

    try {
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (profileError) throw profileError;

      const { data: historyData, error: historyError } = await supabase
        .from('value_history')
        .select('*')
        .eq('user_id', user.id)
        .order('recorded_at', { ascending: false })
        .limit(10);

      if (historyError) throw historyError;

      setProfile(profileData);
      setHistory(historyData || []);
      setLoading(false);
    } catch (error) {
      console.error('Error loading profile:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" />
      </div>
    );
  }

  const latestValue = history.length > 0 ? history[0] : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
            Your Profile
          </h1>
          <p className="text-gray-400 text-lg">
            Manage your account and view your data value history
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-8">
            <div className="flex items-start gap-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500">
                <User className="w-10 h-10 text-white" />
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4">{profile?.full_name || 'User'}</h2>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-400">
                    <Mail className="w-5 h-5" />
                    <span>{profile?.email}</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-400">
                    <Calendar className="w-5 h-5" />
                    <span>
                      Member since {new Date(profile?.created_at || '').toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium text-gray-400">Current Value</span>
            </div>
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-1">
              ${latestValue?.total_monthly_value.toFixed(2) || '0.00'}
            </div>
            <div className="text-sm text-gray-500">per month</div>
          </div>
        </div>

        {latestValue && (
          <div className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Current Statistics</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-1">
                  {latestValue.categories_count}
                </div>
                <div className="text-sm text-gray-400">Active Categories</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">
                  {latestValue.consent_count}
                </div>
                <div className="text-sm text-gray-400">With Consent</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  ${latestValue.total_monthly_value.toFixed(0)}
                </div>
                <div className="text-sm text-gray-400">Monthly Value</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-1">
                  ${latestValue.total_yearly_value.toFixed(0)}
                </div>
                <div className="text-sm text-gray-400">Yearly Value</div>
              </div>
            </div>
          </div>
        )}

        <div className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6">Value History</h2>

          {history.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">
                No history yet. Start enabling data categories to track your value over time.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((record, index) => (
                <div
                  key={record.id}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">
                        {new Date(record.recorded_at).toLocaleString()}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-300">
                        <span>{record.categories_count} categories</span>
                        <span>•</span>
                        <span>{record.consent_count} with consent</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                        ${record.total_monthly_value.toFixed(2)}/mo
                      </div>
                      <div className="text-sm text-gray-500">
                        ${record.total_yearly_value.toFixed(2)}/year
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
