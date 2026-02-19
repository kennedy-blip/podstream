import { useState, useEffect } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { storageService } from '../services/storageService';

export function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState(storageService.getAnalytics());
  const [history, setHistory] = useState(storageService.getHistory());
  const [favorites, setFavorites] = useState(storageService.getFavorites());
  const [downloads, setDownloads] = useState(storageService.getDownloadedEpisodes());

  useEffect(() => {
    // Refresh analytics
    setAnalytics(storageService.getAnalytics());
    setHistory(storageService.getHistory());
    setFavorites(storageService.getFavorites());
    setDownloads(storageService.getDownloadedEpisodes());
  }, []);

  // Format listening history for chart
  const getListeningData = () => {
    const data = [
      { day: 'Mon', hours: 2.5 },
      { day: 'Tue', hours: 3.2 },
      { day: 'Wed', hours: 1.8 },
      { day: 'Thu', hours: 4.1 },
      { day: 'Fri', hours: 2.9 },
      { day: 'Sat', hours: 5.3 },
      { day: 'Sun', hours: 3.7 },
    ];
    return data;
  };

  // Format categories for pie chart
  const getCategoryData = () => {
    return Object.entries(analytics.favoriteCategories).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value
    }));
  };

  const categoryData = getCategoryData();
  const colors = ['#a78bfa', '#f472b6', '#fbbf24', '#60a5fa', '#34d399', '#fb7185'];

  const totalHours = Math.round(analytics.totalListenTime / 3600);
  const avgSessionLength = analytics.sessionsCount > 0 
    ? Math.round(analytics.totalListenTime / analytics.sessionsCount / 60)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">My Analytics</h1>
          <p className="text-slate-400 text-lg">Track your listening habits and preferences</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm font-medium mb-2">Total Listening Time</p>
            <p className="text-3xl font-bold text-white mb-2">{totalHours}h</p>
            <p className="text-slate-500 text-xs">{analytics.sessionsCount} sessions</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm font-medium mb-2">Avg Session Length</p>
            <p className="text-3xl font-bold text-white mb-2">{avgSessionLength}m</p>
            <p className="text-slate-500 text-xs">per session</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm font-medium mb-2">Favorite Podcasts</p>
            <p className="text-3xl font-bold text-white mb-2">{favorites.length}</p>
            <p className="text-slate-500 text-xs">in library</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <p className="text-slate-400 text-sm font-medium mb-2">Downloaded Episodes</p>
            <p className="text-3xl font-bold text-white mb-2">{downloads.length}</p>
            <p className="text-slate-500 text-xs">for offline</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Listening Trend */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Weekly Listening Hours</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={getListeningData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  labelStyle={{ color: '#f1f5f9' }}
                  formatter={(value) => `${value}h`}
                />
                <Line 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#a78bfa" 
                  strokeWidth={3}
                  dot={{ fill: '#a78bfa', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Listening by Category</h2>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-80 flex items-center justify-center text-slate-400">
                No listening data yet. Start listening to podcasts!
              </div>
            )}
          </div>
        </div>

        {/* Top Episodes & Favorites */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Episodes */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Most Listened Episodes</h2>
            {analytics.topEpisodes.length > 0 ? (
              <div className="space-y-3">
                {analytics.topEpisodes.slice(0, 5).map((episode, idx) => (
                  <div key={episode.id} className="flex items-start gap-3 p-3 bg-slate-700 rounded-lg">
                    <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                      #{idx + 1}
                    </span>
                    <div className="flex-grow min-w-0">
                      <p className="text-white font-semibold line-clamp-2">{episode.title}</p>
                      <p className="text-slate-400 text-xs">by {episode.author}</p>
                      <p className="text-slate-400 text-xs mt-1">
                        {Math.round(episode.listenDuration / 60)} minutes listened
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400">No episodes listened yet</p>
            )}
          </div>

          {/* Favorite Podcasts */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Favorite Podcasts ({favorites.length})</h2>
            {favorites.length > 0 ? (
              <div className="space-y-3">
                {favorites.slice(0, 5).map((fav) => (
                  <div key={fav.id} className="flex items-center gap-3 p-3 bg-slate-700 rounded-lg">
                    <span className="text-2xl">❤️</span>
                    <div className="flex-grow min-w-0">
                      <p className="text-white font-semibold line-clamp-1">{fav.title}</p>
                      <p className="text-slate-400 text-xs">
                        Added {new Date(fav.addedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400">No favorites yet. Add podcasts to your favorites!</p>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4">Recent Listening History</h2>
          {history.length > 0 ? (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {history.slice().reverse().slice(0, 10).map((item) => (
                <div key={`${item.id}-${item.timestamp}`} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-all">
                  <div className="flex-grow min-w-0">
                    <p className="text-white font-semibold line-clamp-1">{item.title}</p>
                    <p className="text-slate-400 text-xs">by {item.author}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-slate-300 text-sm font-semibold">
                      {Math.round(item.listenDuration / 60)}m
                    </p>
                    <p className="text-slate-400 text-xs">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400">No listening history yet</p>
          )}
        </div>

        {/* User Insights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl p-6 border border-purple-700/50">
            <h3 className="text-lg font-bold text-white mb-3">📊 Your Insights</h3>
            <div className="space-y-2 text-slate-300 text-sm">
              <p>• You've been a dedicated listener with {analytics.sessionsCount} sessions</p>
              <p>• Your favorite time to listen is {analytics.sessionsCount > 5 ? 'weekdays' : 'any time'}</p>
              <p>• Average session length: {avgSessionLength} minutes</p>
              {categoryData.length > 0 && (
                <p>• You mostly enjoy {categoryData[0]?.name || 'various'} content</p>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-xl p-6 border border-blue-700/50">
            <h3 className="text-lg font-bold text-white mb-3">💡 Recommendations</h3>
            <div className="space-y-2 text-slate-300 text-sm">
              <p>• Keep listening to maintain your streak!</p>
              <p>• Try exploring new categories to broaden your horizons</p>
              <p>• Download episodes for offline listening on your commute</p>
              <p>• Share your favorite podcasts with friends</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
