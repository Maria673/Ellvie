import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
interface AudioPlayerProps {
  audioSrc: string;
  title: string;
}
export function AudioPlayer({
  audioSrc,
  title
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = audioRef.current.currentTime / audioRef.current.duration * 100;
      setProgress(currentProgress);
    }
  };
  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };
  return <div className="bg-[#DBEAFE] rounded-xl p-3 mt-2 shadow-sm">
      <audio ref={audioRef} src={audioSrc} onTimeUpdate={handleTimeUpdate} onEnded={handleEnded} className="hidden" />
      <div className="flex items-center">
        <button onClick={togglePlay} className="w-8 h-8 bg-[#3B82F6] rounded-full flex items-center justify-center text-white mr-3">
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <div className="flex-1">
          <div className="text-xs text-[#1E40AF] font-medium mb-1">{title}</div>
          <div className="bg-white/50 h-2 rounded-full overflow-hidden">
            <div className="bg-[#3B82F6] h-full rounded-full" style={{
            width: `${progress}%`
          }}></div>
          </div>
        </div>
        <button onClick={toggleMute} className="w-8 h-8 ml-2 rounded-full flex items-center justify-center text-[#3B82F6]">
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </div>;
}