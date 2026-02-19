interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
}

export function StatsCard({ title, value, change, icon }: StatsCardProps) {
  const isPositive = change.startsWith('+');

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">{value}</span>
        <span className={`text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </span>
      </div>
      <p className="text-slate-500 text-xs mt-2">vs last month</p>
    </div>
  );
}
