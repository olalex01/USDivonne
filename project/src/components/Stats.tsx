import { TrendingUp, Target, Shield, Flame } from 'lucide-react';

export default function Stats() {
  const stats = [
    { icon: TrendingUp, value: '1er', label: 'Classement', color: 'primary' },
    { icon: Flame, value: '12-2-1', label: 'V-N-D', color: 'orange' },
    { icon: Target, value: '38', label: 'Buts Marqués', color: 'secondary' },
    { icon: Shield, value: '12', label: 'Buts Encaissés', color: 'neutral' },
  ];

  const colorClasses: Record<string, { bg: string; text: string; iconBg: string }> = {
    primary: { bg: 'bg-primary-50', text: 'text-primary-700', iconBg: 'bg-primary-100' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', iconBg: 'bg-orange-100' },
    secondary: { bg: 'bg-secondary-50', text: 'text-secondary-700', iconBg: 'bg-secondary-100' },
    neutral: { bg: 'bg-gray-50', text: 'text-gray-700', iconBg: 'bg-gray-100' },
  };

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">Saison en cours</h2>
          <p className="text-secondary-700">Performance de l'équipe</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colors = colorClasses[stat.color];

            return (
              <div
                key={index}
                className={`${colors.bg} rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg`}
              >
                <div className={`${colors.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <div className={`text-3xl font-bold ${colors.text} mb-1`}>{stat.value}</div>
                <div className="text-sm text-secondary-700 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
