import type { TransitionTheme } from '../types/italy';

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new Ctor();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

/**
 * Computes effective background music volume with automatic ducking while
 * Tour Guide voice narration is speaking.
 */
export function computeEffectiveMusicVolume(
  baseVolume: number,
  isMuted: boolean,
  isNarrationPlaying: boolean
): number {
  if (isMuted) return 0;
  const clamped = Math.max(0, Math.min(1, baseVolume));
  return isNarrationPlaying ? Math.min(clamped, 0.08) : clamped;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  gainPeak: number,
  type: OscillatorType = 'sine'
) {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

const THEME_CHORDS: Record<TransitionTheme, number[]> = {
  rome: [261.63, 329.63, 392.0],
  venice: [293.66, 369.99, 440.0],
  tuscan: [329.63, 415.3, 493.88],
  cuisine: [349.23, 440.0, 523.25],
  supercar: [220.0, 329.63, 440.0],
  fashion: [392.0, 493.88, 587.33],
  science: [293.66, 349.23, 523.25],
  finale: [261.63, 329.63, 392.0, 523.25],
};

/**
 * Plays a gentle European harp-like arpeggio when arriving at a new Tour Guide stop.
 */
export function playTransitionChime(theme: TransitionTheme): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = THEME_CHORDS[theme] ?? THEME_CHORDS.rome;
  const oscType: OscillatorType =
    theme === 'supercar' ? 'triangle' : 'sine';

  notes.forEach((freq, idx) => {
    playTone(ctx, freq, idx * 0.075, 0.36, 0.045, oscType);
  });
}

/**
 * Plays subtle audio feedback when answering a Quiz question.
 */
export function playQuizFeedback(isCorrect: boolean): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (isCorrect) {
    playTone(ctx, 523.25, 0, 0.22, 0.05, 'sine');
    playTone(ctx, 659.25, 0.09, 0.3, 0.05, 'sine');
  } else {
    playTone(ctx, 246.94, 0, 0.22, 0.035, 'triangle');
  }
}
