import { useCallback, useEffect, useRef, useState } from 'react';
import { assetUrl } from '../lib/assets';
import { computeEffectiveMusicVolume } from '../lib/soundEffects';

interface UseBackgroundMusicOptions {
  isNarrationPlaying: boolean;
}

export function useBackgroundMusic({
  isNarrationPlaying,
}: UseBackgroundMusicOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.32);
  const [audioUnavailable, setAudioUnavailable] = useState(false);

  // Lazily create HTMLAudioElement on client
  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    if (typeof Audio === 'undefined') return null;

    const audio = new Audio(assetUrl('audio/vivaldi-spring.ogg'));
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = computeEffectiveMusicVolume(
      musicVolume,
      false,
      isNarrationPlaying
    );
    audio.addEventListener('error', () => {
      setAudioUnavailable(true);
      setIsMusicPlaying(false);
    });
    audioRef.current = audio;
    return audio;
  }, [musicVolume, isNarrationPlaying]);

  // Smoothly adjust volume when narration starts/stops or slider moves
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = computeEffectiveMusicVolume(
      musicVolume,
      !isMusicPlaying,
      isNarrationPlaying
    );
  }, [musicVolume, isMusicPlaying, isNarrationPlaying]);

  // Pause & cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const startMusic = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return;
    try {
      audio.volume = computeEffectiveMusicVolume(
        musicVolume,
        false,
        isNarrationPlaying
      );
      await audio.play();
      setAudioUnavailable(false);
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
    }
  }, [ensureAudio, musicVolume, isNarrationPlaying]);

  const stopMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsMusicPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      stopMusic();
    } else {
      void startMusic();
    }
  }, [isMusicPlaying, stopMusic, startMusic]);

  return {
    isMusicPlaying,
    musicVolume,
    audioUnavailable,
    startMusic,
    stopMusic,
    toggleMusic,
    setMusicVolume,
  };
}
