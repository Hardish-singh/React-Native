import { useState, useCallback } from 'react';
import { Song } from '@/types/music';

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isLoading: boolean;
}

export function usePlayer() {
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isLoading: false
  });

  const playSong = useCallback((song: Song) => {
    setPlayerState(prev => ({
      ...prev,
      currentSong: song,
      isPlaying: true,
      currentTime: 0,
      duration: song.duration,
      isLoading: true
    }));
    
    // Simulate loading
    setTimeout(() => {
      setPlayerState(prev => ({
        ...prev,
        isLoading: false
      }));
    }, 1000);
  }, []);

  const togglePlayPause = useCallback(() => {
    setPlayerState(prev => ({
      ...prev,
      isPlaying: !prev.isPlaying
    }));
  }, []);

  const seekTo = useCallback((time: number) => {
    setPlayerState(prev => ({
      ...prev,
      currentTime: time
    }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    setPlayerState(prev => ({
      ...prev,
      volume
    }));
  }, []);

  const nextSong = useCallback(() => {
    // Implementation for next song logic
    console.log('Next song');
  }, []);

  const previousSong = useCallback(() => {
    // Implementation for previous song logic
    console.log('Previous song');
  }, []);

  return {
    ...playerState,
    playSong,
    togglePlayPause,
    seekTo,
    setVolume,
    nextSong,
    previousSong
  };
}