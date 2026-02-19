import { useState } from 'react';
import { storageService } from '../services/storageService';

interface UrlImporterProps {
  onPodcastAdded: () => void;
  setCurrentPage: (page: 'home' | 'listen' | 'analytics') => void;
}

export function UrlImporter({ onPodcastAdded, setCurrentPage }: UrlImporterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const parseUrl = (inputUrl: string) => {
    // Check if it's a Spotify podcast link
    if (inputUrl.includes('spotify.com')) {
      return {
        source: 'spotify',
        title: 'Spotify Podcast',
        description: 'Imported from Spotify'
      };
    }
    // Check if it's a YouTube link
    if (inputUrl.includes('youtube.com') || inputUrl.includes('youtu.be')) {
      return {
        source: 'youtube',
        title: 'YouTube Podcast',
        description: 'Imported from YouTube'
      };
    }
    // Check if it's an RSS feed
    if (inputUrl.includes('feed') || inputUrl.includes('rss') || inputUrl.endsWith('.xml')) {
      return {
        source: 'rss',
        title: 'Imported Podcast',
        description: 'From RSS Feed'
      };
    }
    return null;
  };

  const handleImport = async () => {
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const parsed = parseUrl(url);
      if (!parsed) {
        setError('Please enter a valid Spotify, YouTube, or RSS feed URL');
        setLoading(false);
        return;
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Add to history/favorites
      const podcastId = `imported_${Date.now()}`;
      storageService.addToFavorites(podcastId, parsed.title);
      storageService.addToHistory({
        id: podcastId,
        title: parsed.title,
        author: parsed.source,
        timestamp: Date.now(),
        listenDuration: 0,
        interests: [parsed.source]
      });

      setUrl('');
      setIsOpen(false);
      onPodcastAdded();
      
      // Auto-navigate to listen page
      setTimeout(() => setCurrentPage('listen'), 500);
    } catch (err) {
      setError('Failed to import podcast. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-12 p-6 bg-slate-800 rounded-xl border border-slate-700">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Import from Spotify or YouTube</h2>
            <p className="text-slate-400">Paste a link to start listening to any podcast</p>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            + Add Podcast
          </button>
        </div>

        {isOpen && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-slate-300 text-sm font-semibold mb-2">
                Paste URL (Spotify, YouTube, or RSS Feed)
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://open.spotify.com/show/... or https://youtube.com/... or RSS feed URL"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
                onKeyPress={(e) => e.key === 'Enter' && handleImport()}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleImport}
                disabled={loading}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
              >
                {loading ? 'Importing...' : 'Import Podcast'}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setUrl('');
                  setError('');
                }}
                className="px-4 py-3 bg-slate-700 text-slate-300 font-semibold rounded-lg hover:bg-slate-600 transition-all"
              >
                Cancel
              </button>
            </div>

            <div className="text-xs text-slate-400 space-y-1">
              <p>💡 Supported sources:</p>
              <p>• Spotify podcast links</p>
              <p>• YouTube video/playlist links</p>
              <p>• RSS feed URLs</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
