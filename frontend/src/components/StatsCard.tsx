interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: 'blue' | 'green' | 'red' | 'purple' | 'yellow';
  trend?: string;
}

const colorClasses = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  red: 'from-red-500 to-red-600',
  purple: 'from-purple-500 to-purple-600',
  yellow: 'from-yellow-500 to-yellow-600',
};

export function StatsCard({ title, value, icon, color, trend }: StatsCardProps) {
  return (
    <div className="card p-6 relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-r ${colorClasses[color]} opacity-5`}></div>
      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
            {trend && (
              <p className={`text-sm mt-1 flex items-center ${
                trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                <span className="mr-1">
                  {trend.startsWith('+') ? '↗' : '↘'}
                </span>
                {trend}
              </p>
            )}
          </div>
          <div className={`text-3xl bg-gradient-to-r ${colorClasses[color]} bg-clip-text text-transparent`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}
