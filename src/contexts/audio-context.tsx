"use client";

import { createContext, useContext, useState, useRef, ReactNode } from "react";

interface AudioContextType {
  currentPlayingId: string | null;
  playAudio: (id: string, audioUrl: string) => void;
  pauseAudio: (id: string) => void;
  isPlaying: (id: string) => boolean;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = (id: string, audioUrl: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const audio = new Audio();
    audio.src = audioUrl.startsWith("//") ? `https:${audioUrl}` : audioUrl;

    audio.addEventListener("ended", () => {
      setCurrentPlayingId(null);
      audioRef.current = null;
    });

    audio.addEventListener("error", () => {
      console.error("Error playing audio");
      setCurrentPlayingId(null);
      audioRef.current = null;
    });

    audio.play().catch((error) => {
      console.error("Error playing audio:", error);
      setCurrentPlayingId(null);
    });

    audioRef.current = audio;
    setCurrentPlayingId(id);
  };

  const pauseAudio = (id: string) => {
    if (currentPlayingId === id && audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setCurrentPlayingId(null);
    }
  };

  const isPlaying = (id: string) => {
    return currentPlayingId === id;
  };

  return (
    <AudioContext.Provider
      value={{ currentPlayingId, playAudio, pauseAudio, isPlaying }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
