import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { week: 'Week 1', downloads: 12400, listeners: 8200 },
  { week: 'Week 2', downloads: 15300, listeners: 9800 },
  { week: 'Week 3', downloads: 13900, listeners: 8500 },
  { week: 'Week 4', downloads: 18200, listeners: 11200 },
  { week: 'Week 5', downloads: 21400, listeners: 13800 },
  { week: 'Week 6', downloads: 19800, listeners: 12500 },
  { week: 'Week 7', downloads: 24600, listeners: 15200 },
];

export function DownloadsChart() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Downloads & Listeners</h2>
        <p className="text-slate-400 text-sm">Weekly trends over the last 7 weeks</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis dataKey="week" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
            labelStyle={{ color: '#f1f5f9' }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="downloads" 
            stroke="#a78bfa" 
            strokeWidth={2}
            dot={{ fill: '#a78bfa', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="listeners" 
            stroke="#f472b6" 
            strokeWidth={2}
            dot={{ fill: '#f472b6', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
