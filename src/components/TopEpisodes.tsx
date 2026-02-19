interface Episode {
  id: number;
  title: string;
  downloads: number;
  rating: number;
  date: string;
}

const episodes: Episode[] = [
  { id: 52, title: 'The Future of AI in Podcasting', downloads: 4250, rating: 4.8, date: 'Jan 15' },
  { id: 51, title: 'Interview with Industry Leader', downloads: 3980, rating: 4.7, date: 'Jan 8' },
  { id: 50, title: 'Behind the Scenes: Studio Setup', downloads: 3750, rating: 4.6, date: 'Jan 1' },
  { id: 49, title: 'Listener Q&A - Special Edition', downloads: 3420, rating: 4.5, date: 'Dec 25' },
  { id: 48, title: 'Trends to Watch in 2024', downloads: 3100, rating: 4.4, date: 'Dec 18' },
];

export function TopEpisodes() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Top Episodes</h2>
        <p className="text-slate-400 text-sm">Most downloaded episodes this month</p>
      </div>
      <div className="space-y-4">
        {episodes.map((episode) => (
          <div key={episode.id} className="flex items-start gap-4 p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">Ep{episode.id}</span>
              </div>
            </div>
            <div className="flex-grow">
              <h3 className="text-white font-semibold mb-1">{episode.title}</h3>
              <p className="text-slate-400 text-sm mb-2">{episode.date}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                  </svg>
                  <span className="text-slate-300">{episode.downloads.toLocaleString()} downloads</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-slate-300">{episode.rating}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
