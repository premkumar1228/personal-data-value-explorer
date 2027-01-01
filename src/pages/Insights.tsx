import { Shield, TrendingUp, Lock, Eye, DollarSign, AlertCircle } from 'lucide-react';

export const Insights = () => {
  const insights = [
    {
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      title: 'Your Data Has Real Value',
      description:
        'Companies pay billions for personal data. Location data can be worth $8-15/month per person, browsing history $10-20/month, and health data up to $25/month. When you use "free" services, you\'re actually paying with your data.',
    },
    {
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-500',
      title: 'Data Brokers Profit From You',
      description:
        'Data broker companies collect, analyze, and sell your personal information to advertisers, insurers, and other businesses. The global data broker industry is worth over $200 billion annually.',
    },
    {
      icon: Shield,
      color: 'from-purple-500 to-pink-500',
      title: 'Consent Is Your Power',
      description:
        'Your consent is the legal mechanism that determines who can use your data and how. Without your explicit consent, companies cannot legally collect or share your personal information in most jurisdictions.',
    },
    {
      icon: Lock,
      color: 'from-orange-500 to-red-500',
      title: 'Control Equals Protection',
      description:
        'When you actively manage your data consent, you reduce risks of identity theft, unwanted profiling, and privacy breaches. You decide what information is shared and with whom.',
    },
    {
      icon: Eye,
      color: 'from-cyan-500 to-blue-500',
      title: 'Transparency Matters',
      description:
        'Most people have no idea how much their data is worth or who has access to it. By understanding your data\'s value, you can make informed decisions about privacy and sharing.',
    },
    {
      icon: AlertCircle,
      color: 'from-yellow-500 to-orange-500',
      title: 'The Hidden Data Economy',
      description:
        'Every click, search, purchase, and location ping generates data. This creates a detailed profile of you that\'s continuously updated and sold. The average person\'s data profile is worth $150-300 per year.',
    },
  ];

  const educationalTips = [
    {
      category: 'Location Data',
      worth: '$8-15/month',
      why: 'Used for targeted advertising, urban planning, retail analytics, and insurance risk assessment.',
    },
    {
      category: 'Browsing History',
      worth: '$10-20/month',
      why: 'Reveals interests, shopping habits, and intent. Valuable for advertisers and market researchers.',
    },
    {
      category: 'Health & Fitness',
      worth: '$18-25/month',
      why: 'Highly sought after by insurance companies, pharmaceutical firms, and health tech companies.',
    },
    {
      category: 'Purchase History',
      worth: '$15-20/month',
      why: 'Direct indicator of spending power and brand preferences. Essential for retailers and financial services.',
    },
    {
      category: 'Social Media Data',
      worth: '$10-18/month',
      why: 'Provides social connections, interests, and behavioral patterns for targeted marketing.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2 text-gradient-brand">
            Data Value Insights
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Learn what your data is worth to companies and why consent matters
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/20 rounded-3xl p-6 hover:border-slate-400 dark:hover:border-white/40 transition-all duration-300 hover:scale-105 floating-orb"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${insight.color} mb-4`}
              >
                <insight.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{insight.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{insight.description}</p>
            </div>
          ))}
        </div>

        <div className="backdrop-blur-xl bg-gradient-to-br from-purple-100/60 to-cyan-100/60 dark:from-purple-500/10 dark:to-cyan-500/10 border border-slate-200 dark:border-white/20 rounded-3xl p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">
            What This Data Is Worth To Companies
          </h2>
          <div className="space-y-4">
            {educationalTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm dark:shadow-none"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{tip.category}</h3>
                    <p className="text-gray-500 dark:text-gray-400">{tip.why}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gradient-green">
                      {tip.worth}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">per person</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="backdrop-blur-xl bg-gradient-to-br from-cyan-100/60 to-purple-100/60 dark:from-cyan-500/10 dark:to-purple-500/10 border border-slate-200 dark:border-white/20 rounded-3xl p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">How Consent Keeps You In Control</h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Your consent is the key that protects and unlocks the value of your data
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10">
              <h3 className="text-xl font-semibold mb-3 text-green-600 dark:text-green-400">With Your Consent</h3>
              <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                  <span>You know exactly who has access to your data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                  <span>You can revoke access at any time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                  <span>You may receive benefits or compensation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                  <span>Data usage is transparent and controlled</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10">
              <h3 className="text-xl font-semibold mb-3 text-red-600 dark:text-red-400">Without Your Consent</h3>
              <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400 mt-1">✗</span>
                  <span>Data may be collected without your knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400 mt-1">✗</span>
                  <span>No control over who sees your information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400 mt-1">✗</span>
                  <span>Risk of data breaches and misuse</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400 mt-1">✗</span>
                  <span>You receive no value from your data</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
