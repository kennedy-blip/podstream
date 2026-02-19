import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'United States', value: 45, color: '#a78bfa' },
  { name: 'United Kingdom', value: 18, color: '#f472b6' },
  { name: 'Canada', value: 14, color: '#fbbf24' },
  { name: 'Australia', value: 12, color: '#60a5fa' },
  { name: 'Other', value: 11, color: '#34d399' },
];

export function ListenerGeography() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Listener Geography</h2>
        <p className="text-slate-400 text-sm">Distribution by region (%)</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name} ${value}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
            labelStyle={{ color: '#f1f5f9' }}
            formatter={(value) => `${value}%`}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
