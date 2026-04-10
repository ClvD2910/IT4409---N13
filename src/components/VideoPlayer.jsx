"use client";

import { useState, useRef } from "react";
import {
  Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, Settings,
} from "lucide-react";

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(312);
  const [duration] = useState(1090);
  const [showCC, setShowCC] = useState(false);
  const progressRef = useRef(null);

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const seek = (e) => {
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setCurrentTime(Math.floor(ratio * duration));
  };

  const pct = (currentTime / duration) * 100;

  return (
    <div className="relative bg-gray-900 rounded-2xl overflow-hidden group aspect-video shadow-lg">
      {/* Placeholder */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 via-gray-900 to-gray-950">
        <div className="text-center">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 hover:bg-white/20 hover:scale-105 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause size={30} className="text-white" /> : <Play size={30} className="text-white ml-1" />}
          </button>
          <p className="text-white/70 text-sm font-medium">Props và cách truyền dữ liệu</p>
          <p className="text-white/40 text-xs mt-1">TS. Trần Minh Tuấn</p>
        </div>
      </div>

      {/* CC overlay */}
      {showCC && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-black/70 text-white text-sm px-4 py-2 rounded-lg max-w-lg text-center">
          Props là cách truyền dữ liệu từ component cha sang component con...
        </div>
      )}

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Progress */}
        <div
          ref={progressRef}
          onClick={seek}
          className="w-full h-1 bg-white/25 rounded-full mb-3 cursor-pointer hover:h-1.5 transition-all group/pg"
        >
          <div className="h-full bg-primary rounded-full relative" style={{ width: `${pct}%` }}>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow opacity-0 group-hover/pg:opacity-100 transition-opacity" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-primary transition-colors">
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button className="text-white/60 hover:text-white transition-colors"><SkipBack size={18} /></button>
          <button className="text-white/60 hover:text-white transition-colors"><SkipForward size={18} /></button>
          <button onClick={() => setIsMuted(!isMuted)} className="text-white/60 hover:text-white transition-colors">
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <span className="text-white/60 text-xs font-mono">{fmt(currentTime)} / {fmt(duration)}</span>
          <div className="flex-1" />
          <button
            onClick={() => setShowCC(!showCC)}
            className={`text-xs px-2 py-0.5 rounded border transition-colors ${showCC ? "border-primary text-primary" : "border-white/30 text-white/60 hover:text-white hover:border-white/60"}`}
          >
            CC
          </button>
          <button className="text-white/60 hover:text-white transition-colors"><Settings size={18} /></button>
          <button className="text-white/60 hover:text-white transition-colors"><Maximize size={18} /></button>
        </div>
      </div>
    </div>
  );
}
