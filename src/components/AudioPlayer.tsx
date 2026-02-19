import { useRef, useEffect } from 'react';

interface AudioPlayerProps {
  duration: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  currentTime: number;
  onTimeChange: (time: number) => void;
  onEnded: () => void;
  audioUrl?: string;
  onPlaybackRateChange?: (rate: number) => void;
  playbackRate?: number;
}

function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

export function AudioPlayer({
  duration,
  isPlaying,
  onPlayPause,
  currentTime,
  onTimeChange,
  onEnded,
  audioUrl,
  onPlaybackRateChange = () => {},
  playbackRate = 1
}: AudioPlayerProps) {
  const progress = (currentTime / duration) * 100;
  const audioRef = useRef<HTMLAudioElement>(null);

  // Handle audio element updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, playbackRate]);

  // Handle time updates
  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.currentTime = currentTime;
    }
  }, [currentTime, audioUrl]);

  // Simulate playback when no audio URL
  useEffect(() => {
    if (!audioUrl && isPlaying && currentTime < duration) {
      const interval = setInterval(() => {
        const newTime = currentTime + 1;
        onTimeChange(newTime);
        if (newTime >= duration) {
          onEnded();
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [audioUrl, isPlaying, currentTime, duration, onTimeChange, onEnded]);

  // Handle audio time updates
  const handleTimeUpdate = () => {
    if (audioRef.current && audioUrl) {
      onTimeChange(audioRef.current.currentTime);
    }
  };

  // Handle audio ended
  const handleEnded = () => {
    if (audioUrl) {
      onEnded();
    }
  };

  // Handle progress click
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = Math.floor(percent * duration);
    onTimeChange(newTime);
  };

  // Default high-quality podcast audio (free public domain)
  const defaultAudioUrl = audioUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  return (
    <div className="space-y-4">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={defaultAudioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        preload="metadata"
      />

      {/* Progress Bar */}
      <div className="space-y-2">
        <div 
          className="w-full bg-slate-600 rounded-full h-2 overflow-hidden cursor-pointer group"
          onClick={handleProgressClick}
        >
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all group-hover:from-purple-400 group-hover:to-pink-400"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-center gap-4">
        <button className="text-2xl hover:scale-110 transition-transform">
          ⏮️
        </button>
        <button
          onClick={onPlayPause}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center justify-center text-3xl hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-110"
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <button className="text-2xl hover:scale-110 transition-transform">
          ⏭️
        </button>
      </div>

      {/* Speed Control */}
      <div className="flex justify-center gap-2">
        {[0.75, 1, 1.25, 1.5, 2].map((speed) => (
          <button
            key={speed}
            onClick={() => onPlaybackRateChange(speed)}
            className={`px-3 py-1 rounded-full text-sm transition-all ${
              playbackRate === speed
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {speed}x
          </button>
        ))}
      </div>
    </div>
  );
}