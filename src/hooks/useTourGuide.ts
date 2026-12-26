import { useCallback, useEffect, useRef, useState } from 'react';
import { assetUrl } from '../lib/assets';
import {
  selectPreferredVietnameseVoice,
  sortVietnameseVoices,
} from '../lib/tts';
import type { TourStop } from '../types/italy';

export const BUILTIN_VOICE_URI = 'builtin-vi-studio';

interface UseTourGuideOptions {
  stops: TourStop[];
  onNavigateToStop?: (stop: TourStop) => void;
}

export function useTourGuide({ stops, onNavigateToStop }: UseTourGuideOptions) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [speechRate, setSpeechRate] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState(BUILTIN_VOICE_URI);
  const [transitionBanner, setTransitionBanner] = useState<TourStop | null>(
    null
  );

  const ttsSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window &&
    typeof window.speechSynthesis.getVoices === 'function';

  const audioSupported = typeof window !== 'undefined' && 'Audio' in window;

  const autoAdvanceRef = useRef(autoAdvance);
  autoAdvanceRef.current = autoAdvance;

  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const speechRateRef = useRef(speechRate);
  speechRateRef.current = speechRate;

  const autoAdvanceTimerRef = useRef<number | null>(null);
  const utteranceSeqRef = useRef(0);
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);

  const currentStop = stops[currentStopIndex] ?? stops[0];

  const clearAutoAdvanceTimer = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  // Discover optional browser SpeechSynthesis Vietnamese voices
  useEffect(() => {
    if (!ttsSupported) return;

    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      const viVoices = sortVietnameseVoices(allVoices);
      setVoices(viVoices);
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [ttsSupported]);

  // Apply playbackRate immediately to active MP3 audio when user changes speed
  useEffect(() => {
    if (voiceAudioRef.current) {
      voiceAudioRef.current.playbackRate = speechRate;
    }
  }, [speechRate]);

  const stopSpeech = useCallback(() => {
    utteranceSeqRef.current += 1;
    clearAutoAdvanceTimer();
    if (voiceAudioRef.current) {
      voiceAudioRef.current.onended = null;
      voiceAudioRef.current.onerror = null;
      voiceAudioRef.current.pause();
      voiceAudioRef.current = null;
    }
    if (ttsSupported) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, [ttsSupported, clearAutoAdvanceTimer]);

  const speakStopRef = useRef<(stop: TourStop, stopIdx: number) => void>(() => {});

  const scheduleNextStop = useCallback(
    (mySeq: number, stopIdx: number) => {
      if (!autoAdvanceRef.current || !isOpenRef.current) return;
      const nextIdx = stopIdx + 1;
      if (nextIdx >= stops.length) return;

      autoAdvanceTimerRef.current = window.setTimeout(() => {
        autoAdvanceTimerRef.current = null;
        if (utteranceSeqRef.current !== mySeq || !isOpenRef.current) {
          return;
        }
        const nextStop = stops[nextIdx];
        setCurrentStopIndex(nextIdx);
        setTransitionBanner(nextStop);
        onNavigateToStop?.(nextStop);
        speakStopRef.current(nextStop, nextIdx);
      }, 450);
    },
    [stops, onNavigateToStop]
  );

  const speakStop = useCallback(
    (stop: TourStop, stopIdx: number) => {
      utteranceSeqRef.current += 1;
      const mySeq = utteranceSeqRef.current;
      clearAutoAdvanceTimer();

      if (voiceAudioRef.current) {
        voiceAudioRef.current.onended = null;
        voiceAudioRef.current.onerror = null;
        voiceAudioRef.current.pause();
        voiceAudioRef.current = null;
      }
      if (ttsSupported) {
        window.speechSynthesis.cancel();
      }

      // Primary path: Built-in bundled Vietnamese MP3 voice (works on every browser/OS)
      if (selectedVoiceURI === BUILTIN_VOICE_URI && audioSupported) {
        const audio = new window.Audio(assetUrl(`audio/voice/${stop.id}.mp3`));
        audio.playbackRate = speechRateRef.current;

        audio.onended = () => {
          if (utteranceSeqRef.current !== mySeq) return;
          setIsPlaying(false);
          scheduleNextStop(mySeq, stopIdx);
        };
        audio.onerror = () => {
          if (utteranceSeqRef.current !== mySeq) return;
          setIsPlaying(false);
        };

        voiceAudioRef.current = audio;
        setIsPlaying(true);
        const playResult = audio.play();
        if (playResult && typeof playResult.catch === 'function') {
          playResult.catch(() => {
            if (utteranceSeqRef.current !== mySeq) return;
            setIsPlaying(false);
          });
        }
        return;
      }

      // Secondary path: Browser Web Speech API Vietnamese voice
      const liveVoices = ttsSupported
        ? sortVietnameseVoices(window.speechSynthesis.getVoices())
        : [];
      const activeVoices = voices.length > 0 ? voices : liveVoices;

      if (!ttsSupported || activeVoices.length === 0) {
        setIsPlaying(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(stop.script);
      utterance.lang = 'vi-VN';
      utterance.rate = speechRateRef.current;

      const chosen =
        activeVoices.find((v) => v.voiceURI === selectedVoiceURI) ??
        selectPreferredVietnameseVoice(activeVoices);
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang || 'vi-VN';
      }

      utterance.onstart = () => {
        if (utteranceSeqRef.current !== mySeq) return;
        setIsPlaying(true);
      };
      utterance.onend = () => {
        if (utteranceSeqRef.current !== mySeq) return;
        setIsPlaying(false);
        scheduleNextStop(mySeq, stopIdx);
      };
      utterance.onerror = () => {
        if (utteranceSeqRef.current !== mySeq) return;
        setIsPlaying(false);
      };

      setIsPlaying(true);
      window.speechSynthesis.speak(utterance);
    },
    [
      clearAutoAdvanceTimer,
      ttsSupported,
      selectedVoiceURI,
      audioSupported,
      voices,
      scheduleNextStop,
    ]
  );

  speakStopRef.current = speakStop;

  // Clear transition toast automatically
  useEffect(() => {
    if (!transitionBanner) return;
    const timer = window.setTimeout(() => setTransitionBanner(null), 2600);
    return () => window.clearTimeout(timer);
  }, [transitionBanner]);

  // Cancel speech, audio, and timers on unmount
  useEffect(() => {
    return () => {
      utteranceSeqRef.current += 1;
      clearAutoAdvanceTimer();
      if (voiceAudioRef.current) {
        voiceAudioRef.current.pause();
        voiceAudioRef.current = null;
      }
      if (ttsSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [ttsSupported, clearAutoAdvanceTimer]);

  const goToStop = useCallback(
    (index: number, autoPlay = true) => {
      if (stops.length === 0) return;
      const clamped = Math.max(0, Math.min(index, stops.length - 1));
      const target = stops[clamped];
      setCurrentStopIndex(clamped);
      setIsOpen(true);
      setTransitionBanner(target);
      onNavigateToStop?.(target);
      if (autoPlay) {
        speakStop(target, clamped);
      } else {
        stopSpeech();
      }
    },
    [stops, onNavigateToStop, speakStop, stopSpeech]
  );

  const goToStopById = useCallback(
    (stopId: string, autoPlay = true) => {
      const idx = stops.findIndex((s) => s.id === stopId);
      goToStop(idx >= 0 ? idx : 0, autoPlay);
    },
    [stops, goToStop]
  );

  const startTour = useCallback(() => {
    goToStop(0, true);
  }, [goToStop]);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        stopSpeech();
        return false;
      }
      const target = stops[currentStopIndex] ?? stops[0];
      if (target) {
        setTransitionBanner(target);
        onNavigateToStop?.(target);
      }
      return true;
    });
  }, [stopSpeech, stops, currentStopIndex, onNavigateToStop]);

  const closeTour = useCallback(() => {
    stopSpeech();
    setIsOpen(false);
  }, [stopSpeech]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stopSpeech();
    } else if (currentStop) {
      speakStop(currentStop, currentStopIndex);
    }
  }, [isPlaying, stopSpeech, currentStop, speakStop, currentStopIndex]);

  const nextStop = useCallback(() => {
    if (stops.length === 0) return;
    const nextIdx = currentStopIndex < stops.length - 1 ? currentStopIndex + 1 : 0;
    goToStop(nextIdx, isPlaying);
  }, [currentStopIndex, stops.length, goToStop, isPlaying]);

  const prevStop = useCallback(() => {
    if (stops.length === 0) return;
    const prevIdx = currentStopIndex > 0 ? currentStopIndex - 1 : stops.length - 1;
    goToStop(prevIdx, isPlaying);
  }, [currentStopIndex, stops.length, goToStop, isPlaying]);

  const handleChangeVoice = useCallback(
    (voiceURI: string) => {
      setSelectedVoiceURI(voiceURI);
      if (isPlaying) {
        stopSpeech();
      }
    },
    [isPlaying, stopSpeech]
  );

  return {
    isOpen,
    currentStop,
    currentStopIndex,
    isPlaying,
    autoAdvance,
    speechRate,
    voices,
    selectedVoiceURI,
    ttsSupported: true,
    transitionBanner,
    startTour,
    toggleOpen,
    closeTour,
    togglePlay,
    nextStop,
    prevStop,
    goToStop,
    goToStopById,
    setAutoAdvance,
    setSpeechRate,
    setSelectedVoiceURI: handleChangeVoice,
  };
}
