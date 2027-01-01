import { Sparkles, Shield, TrendingUp, Database } from 'lucide-react';

interface LandingProps {
  onGetStarted: () => void;
}

export const Landing = ({ onGetStarted }: LandingProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-100 to-slate-100 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 text-slate-900 dark:text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTI0IDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9IiM4YjVjZjYiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L2c+PC9zdmc+')] opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-sm border border-slate-200 dark:border-white/20 mb-6 animate-fade-in shadow-sm dark:shadow-none">
            <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-sm font-medium">Powered by Hushh</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient animate-fade-in">
            Personal Data Value Explorer
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in">
            Discover what your personal data is really worth — and why consent is the key that unlocks it.
          </p>

          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-full font-semibold text-lg hover:from-cyan-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all transform hover:scale-105 shadow-xl animate-fade-in"
          >
            Start Exploring
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: Database,
              color: 'from-cyan-500 to-blue-500',
              title: 'Location Data',
              value: '$8.50/mo',
              delay: '0s',
            },
            {
              icon: Shield,
              color: 'from-purple-500 to-pink-500',
              title: 'Browsing History',
              value: '$12.75/mo',
              delay: '0.1s',
            },
            {
              icon: TrendingUp,
              color: 'from-green-500 to-emerald-500',
              title: 'Purchase Data',
              value: '$15.50/mo',
              delay: '0.2s',
            },
            {
              icon: Sparkles,
              color: 'from-orange-500 to-red-500',
              title: 'Health & Fitness',
              value: '$18.00/mo',
              delay: '0.3s',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="floating-orb backdrop-blur-xl bg-white/70 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-3xl p-6 shadow-2xl hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300 hover:border-slate-400 dark:hover:border-white/40"
              style={{ animationDelay: item.delay }}
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} mb-4`}
              >
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-2xl font-bold text-gradient-brand">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-500 mb-4">
              <Database className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Know Your Data</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Visual breakdown of all the personal data types you hold and their categories.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/20 border-2 border-purple-500 mb-4">
              <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">See Your Value</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Real-time calculator showing the monetary value your data unlocks when shared.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 mb-4">
              <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Control Consent</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your consent is the key that protects and unlocks the value of your data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
