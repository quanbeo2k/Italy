import { act, renderHook } from '@testing-library/react';
import { useTourGuide } from '../hooks/useTourGuide';
import { TOUR_STOPS } from '../data/tourStops';

describe('useTourGuide lifecycle and TTS safety', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('does not cascade autoAdvance when no Vietnamese voice is available', () => {
    const speakMock = vi.fn();
    const cancelMock = vi.fn();
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [],
        speak: speakMock,
        cancel: cancelMock,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      },
    });

    const { result } = renderHook(() =>
      useTourGuide({ stops: TOUR_STOPS })
    );

    act(() => {
      result.current.startTour();
    });

    expect(result.current.isOpen).toBe(true);
    expect(result.current.currentStopIndex).toBe(0);
    expect(speakMock).not.toHaveBeenCalled();
    expect(result.current.isPlaying).toBe(false);
  });

  it('cancels pending autoAdvance timer when paused or closed before 450ms', () => {
    const spokenUtterances: Array<{ onend?: () => void }> = [];
    const speakMock = vi.fn((u: { onend?: () => void }) => {
      spokenUtterances.push(u);
    });
    const cancelMock = vi.fn();
    const viVoice = {
      name: 'Microsoft HoaiMy Online (Natural)',
      lang: 'vi-VN',
      localService: false,
      default: false,
      voiceURI: 'hoaimy',
    } as SpeechSynthesisVoice;

    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [viVoice],
        speak: speakMock,
        cancel: cancelMock,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      },
    });
    (window as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance =
      function MockUtterance(this: { text: string }, text: string) {
        this.text = text;
      };

    const { result } = renderHook(() =>
      useTourGuide({ stops: TOUR_STOPS })
    );

    act(() => {
      result.current.startTour();
    });
    expect(spokenUtterances).toHaveLength(1);

    // Simulate utterance finishing, then user closes tour within 450ms
    act(() => {
      spokenUtterances[0].onend?.();
      result.current.closeTour();
      vi.advanceTimersByTime(600);
    });

    expect(result.current.isOpen).toBe(false);
    expect(spokenUtterances).toHaveLength(1);
  });
});
