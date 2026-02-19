import { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { AudioPlayer } from '../components/AudioPlayer';

interface CurrentPodcast {
  id: string;
  title: string;
  author: string;
  description: string;
  duration: number;
  episodes: Array<{
    id: string;
    title: string;
    duration: number;
    date: string;
  }>;
}

export function ListenPage() {
  const [currentPodcast, setCurrentPodcast] = useState<CurrentPodcast | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [audioUrl, setAudioUrl] = useState<string>('');

  useEffect(() => {
    // Load favorites or recent
    const favorites = storageService.getFavorites();
    if (favorites.length > 0) {
      loadPodcastDetails(favorites[0].id);
    } else {
      loadPodcastDetails('1');
    }
  }, []);

  const loadPodcastDetails = (podcastId: string) => {
    // Mock podcast details with high-quality audio URLs
    const mockPodcasts: Record<string, CurrentPodcast> = {
      '1': {
        id: '1',
        title: 'The Joe Rogan Experience',
        author: 'Joe Rogan',
        description: 'Long-form conversational podcast with guests from all walks of life',
        duration: 3000,
        episodes: [
          { id: '1', title: 'Elon Musk on the Future', duration: 180, date: 'Jan 15, 2024' },
          { id: '2', title: 'AI and Consciousness Debate', duration: 165, date: 'Jan 12, 2024' },
          { id: '3', title: 'Space Exploration Deep Dive', duration: 150, date: 'Jan 10, 2024' },
          { id: '4', title: 'The Future of Technology', duration: 155, date: 'Jan 8, 2024' },
        ]
      },
      '2': {
        id: '2',
        title: 'Lex Fridman Podcast',
        author: 'Lex Fridman',
        description: 'Conversations about AI, science, technology, and humanity',
        duration: 2500,
        episodes: [
          { id: '1', title: 'Large Language Models Explained', duration: 140, date: 'Jan 14, 2024' },
          { id: '2', title: 'AI Safety and Alignment', duration: 135, date: 'Jan 11, 2024' },
          { id: '3', title: 'Neural Networks Deep Dive', duration: 145, date: 'Jan 9, 2024' },
        ]
      },
      '3': {
        id: '3',
        title: 'The Daily',
        author: 'The New York Times',
        description: 'Daily news and in-depth reporting',
        duration: 1500,
        episodes: [
          { id: '1', title: 'Breaking News Analysis', duration: 30, date: 'Jan 16, 2024' },
          { id: '2', title: 'Investigative Report', duration: 28, date: 'Jan 15, 2024' },
          { id: '3', title: 'Political Deep Dive', duration: 32, date: 'Jan 14, 2024' },
        ]
      }
    };

    const podcast = mockPodcasts[podcastId] || mockPodcasts['1'];
    setCurrentPodcast(podcast);
    setSelectedEpisode(0);
    setCurrentTime(0);
    // Set initial audio URL
    setAudioUrl('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
  };

  const handleAddToDownloads = (episodeId: string, episodeTitle: string, duration: number) => {
    storageService.addDownloadedEpisode(episodeId, episodeTitle, duration);
    alert(`Episode added to downloads!`);
  };

  const handleEpisodeEnd = () => {
    if (currentPodcast && selectedEpisode < currentPodcast.episodes.length - 1) {
      setSelectedEpisode(selectedEpisode + 1);
      setCurrentTime(0);
    } else {
      setIsPlaying(false);
    }
  };

  if (!currentPodcast) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 flex items-center justify-center">
        <div className="text-center text-slate-400">
          <p className="text-xl mb-4">No podcast selected. Go back and choose a podcast.</p>
        </div>
      </div>
    );
  }

  const episode = currentPodcast.episodes[selectedEpisode];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Podcast Header */}
        <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 mb-8">
          <div className="flex gap-8">
            <div className="w-40 h-40 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
              <div className="text-8xl">🎙️</div>
            </div>
            <div className="flex-grow">
              <h1 className="text-4xl font-bold text-white mb-2">{currentPodcast.title}</h1>
              <p className="text-slate-400 text-lg mb-4">by {currentPodcast.author}</p>
              <p className="text-slate-300 mb-6">{currentPodcast.description}</p>
              <div className="flex gap-4">
                <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                  ❤️ Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Player Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Now Playing */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-6">Now Playing</h2>
              <div className="bg-slate-700 rounded-lg p-6 mb-6">
                <p className="text-slate-400 text-sm mb-2">Episode {selectedEpisode + 1}</p>
                <h3 className="text-xl font-bold text-white mb-4">{episode.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{episode.date}</p>

                <AudioPlayer
                  duration={episode.duration * 60}
                  isPlaying={isPlaying}
                  onPlayPause={() => setIsPlaying(!isPlaying)}
                  currentTime={currentTime}
                  onTimeChange={setCurrentTime}
                  onEnded={handleEpisodeEnd}
                  audioUrl={audioUrl}
                  onPlaybackRateChange={setPlaybackRate}
                  playbackRate={playbackRate}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleAddToDownloads(episode.id, episode.title, episode.duration)}
                  className="flex-1 px-4 py-3 bg-slate-700 text-slate-300 font-semibold rounded-lg hover:bg-slate-600 transition-all"
                >
                  ⬇️ Download
                </button>
                <button className="flex-1 px-4 py-3 bg-slate-700 text-slate-300 font-semibold rounded-lg hover:bg-slate-600 transition-all">
                  📤 Share
                </button>
              </div>
            </div>
          </div>

          {/* Episodes List */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4">Episodes</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {currentPodcast.episodes.map((ep, idx) => (
                <button
                  key={ep.id}
                  onClick={() => {
                    setSelectedEpisode(idx);
                    setCurrentTime(0);
                    setIsPlaying(true);
                    // Set high-quality audio URL for each episode
                    setAudioUrl(`https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(idx % 10) + 1}.mp3`);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedEpisode === idx
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  <p className="font-semibold text-sm line-clamp-2">{ep.title}</p>
                  <p className="text-xs opacity-70 mt-1">{ep.duration} min</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-white mb-4">Other Recommended Podcasts</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['2', '3', '4', '5'].map((id) => (
              <button
                key={id}
                onClick={() => loadPodcastDetails(id)}
                className="p-4 bg-slate-800 rounded-lg border border-slate-700 hover:border-purple-500 transition-all text-left"
              >
                <div className="text-3xl mb-2">🎙️</div>
                <p className="text-sm font-semibold text-white truncate">Podcast {id}</p>
                <p className="text-xs text-slate-400">Click to listen</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
