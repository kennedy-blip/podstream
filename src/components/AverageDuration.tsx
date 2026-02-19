import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { episode: 'Ep 47', duration: 45, target: 40 },
  { episode: 'Ep 48', duration: 38, target: 40 },
  { episode: 'Ep 49', duration: 52, target: 40 },
  { episode: 'Ep 50', duration: 41, target: 40 },
  { episode: 'Ep 51', duration: 48, target: 40 },
  { episode: 'Ep 52', duration: 43, target: 40 },
];

export function AverageDuration() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Episode Duration</h2>
        <p className="text-slate-400 text-sm">Actual vs target duration (minutes)</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis dataKey="episode" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
            labelStyle={{ color: '#f1f5f9' }}
          />
          <Legend />
          <Bar dataKey="duration" fill="#fbbf24" radius={[8, 8, 0, 0]} />
          <Bar dataKey="target" fill="#60a5fa" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
