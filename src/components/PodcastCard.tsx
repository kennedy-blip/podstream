import { useState } from 'react';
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

interface PodcastCardProps {
  podcast: Podcast;
  onSelect: () => void;
}

export function PodcastCard({ podcast, onSelect }: PodcastCardProps) {
  const [isFavorite, setIsFavorite] = useState(() => 
    storageService.isFavorite(podcast.id)
  );

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      storageService.removeFromFavorites(podcast.id);
      setIsFavorite(false);
    } else {
      storageService.addToFavorites(podcast.id, podcast.title);
      setIsFavorite(true);
    }
  };

  return (
    <div
      onClick={onSelect}
      className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-slate-600 transition-all hover:scale-105 cursor-pointer group"
    >
      <div className="relative h-32 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center overflow-hidden">
        <div className="text-6xl group-hover:scale-110 transition-transform">{podcast.image}</div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-white text-sm mb-1 line-clamp-2">{podcast.title}</h3>
        <p className="text-slate-400 text-xs mb-3 line-clamp-2">{podcast.author}</p>
        
        <p className="text-slate-300 text-xs mb-4 line-clamp-2">{podcast.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
              {podcast.category}
            </span>
            <span className="text-xs text-slate-400">
              {podcast.episodes} eps
            </span>
          </div>
          <button
            onClick={handleFavorite}
            className="text-lg transition-transform hover:scale-125"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <button className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all">
          Play Now
        </button>
      </div>
    </div>
  );
}
