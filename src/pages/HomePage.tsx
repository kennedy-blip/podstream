import { useState, useEffect } from 'react';
import { PodcastCard } from '../components/PodcastCard';
import { UrlImporter } from '../components/UrlImporter';
import { storageService } from '../services/storageService';

interface Podcast {
  id: string;
  title: string;
  description: string;
  image: string;
  author: string;
  category: string;
  episodes: number;
}

interface HomePageProps {
  setCurrentPage: (page: 'home' | 'listen' | 'analytics') => void;
}

export function HomePage({ setCurrentPage }: HomePageProps) {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadPodcasts();
  }, []);

  const loadPodcasts = async () => {
    setLoading(true);
    try {
      // Free API - Using Listen Notes API alternative (public podcasts)
      const mockPodcasts: Podcast[] = [
        {
          id: '1',
          title: 'The Joe Rogan Experience',
          description: 'Long-form conversational podcast with guests from all walks of life',
          image: '🎙️',
          author: 'Joe Rogan',
          category: 'interview',
          episodes: 1500
        },
        {
          id: '2',
          title: 'Lex Fridman Podcast',
          description: 'Conversations about AI, science, technology, and humanity',
          image: '🤖',
          author: 'Lex Fridman',
          category: 'tech',
          episodes: 400
        },
        {
          id: '3',
          title: 'The Daily',
          description: 'Daily news and in-depth reporting',
          image: '📰',
          author: 'The New York Times',
          category: 'news',
          episodes: 2000
        },
        {
          id: '4',
          title: 'My First Million',
          description: 'Entrepreneurship and business insights',
          image: '💰',
          author: 'Sam Parr & Shaan Puri',
          category: 'business',
          episodes: 600
        },
        {
          id: '5',
          title: 'Huberman Lab',
          description: 'Science and health optimization',
          image: '🧠',
          author: 'Andrew Huberman',
          category: 'health',
          episodes: 250
        },
        {
          id: '6',
          title: 'StartUp',
          description: 'Stories about companies getting started',
          image: '🚀',
          author: 'Gimlet Media',
          category: 'business',
          episodes: 320
        },
        {
          id: '7',
          title: 'Stuff You Should Know',
          description: 'Learn about how everything works',
          image: '🔍',
          author: 'Josh Clark & Chuck Bryant',
          category: 'education',
          episodes: 800
        },
        {
          id: '8',
          title: 'The Tim Ferriss Show',
          description: 'Interviews with world-class performers',
          image: '⭐',
          author: 'Tim Ferriss',
          category: 'interview',
          episodes: 700
        }
      ];
      
      setPodcasts(mockPodcasts);
    } catch (error) {
      console.error('Error loading podcasts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePodcastSelect = (podcast: Podcast) => {
    storageService.addToHistory({
      id: podcast.id,
      title: podcast.title,
      author: podcast.author,
      timestamp: Date.now(),
      listenDuration: 0,
      interests: [podcast.category]
    });
    setCurrentPage('listen');
  };

  const categories = ['all', 'interview', 'tech', 'news', 'business', 'health', 'education'];
  
  const filteredPodcasts = selectedCategory === 'all' 
    ? podcasts 
    : podcasts.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Discover Podcasts</h1>
          <p className="text-slate-400 text-xl">Explore thousands of podcasts or import your own from Spotify/YouTube</p>
        </div>

        {/* URL Importer */}
        <UrlImporter onPodcastAdded={loadPodcasts} setCurrentPage={setCurrentPage} />

        {/* Category Filter */}
        <div className="mb-12 flex gap-3 overflow-x-auto pb-4">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Podcasts Grid */}
        <div>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-slate-400 text-lg">Loading podcasts...</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredPodcasts.map(podcast => (
                <PodcastCard 
                  key={podcast.id} 
                  podcast={podcast}
                  onSelect={() => handlePodcastSelect(podcast)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
