interface NavigationProps {
  currentPage: 'home' | 'listen' | 'analytics';
  setCurrentPage: (page: 'home' | 'listen' | 'analytics') => void;
}

export function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setCurrentPage('home')}
        >
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">PodStream</h1>
        </div>

        <div className="flex items-center gap-8">
          <button
            onClick={() => setCurrentPage('home')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              currentPage === 'home'
                ? 'bg-purple-500 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            🎙️ Discover
          </button>
          <button
            onClick={() => setCurrentPage('listen')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              currentPage === 'listen'
                ? 'bg-purple-500 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            ▶️ Listen
          </button>
          <button
            onClick={() => setCurrentPage('analytics')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              currentPage === 'analytics'
                ? 'bg-purple-500 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            📊 My Analytics
          </button>
        </div>
      </div>
    </nav>
  );
}
