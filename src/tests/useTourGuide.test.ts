import { act, renderHook } from '@testing-library/react';
import { BUILTIN_VOICE_URI, useTourGuide } from '../hooks/useTourGuide';
import { TOUR_STOPS } from '../data/tourStops';

describe('useTourGuide lifecycle, built-in MP3 voice, and TTS safety', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('plays bundled Vietnamese MP3 narration by default even when browser speechSynthesis has no vi-VN voices', () => {
    const playMock = vi.fn().mockResolvedValue(undefined);
    const pauseMock = vi.fn();
    const createdSrcs: string[] = [];

    class MockAudio {
      src = '';
      playbackRate = 1;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(src: string) {
        this.src = src;
        createdSrcs.push(src);
      }
      play = playMock;
      pause = pauseMock;
    }

    Object.defineProperty(window, 'Audio', {
      configurable: true,
      writable: true,
      value: MockAudio,
    });
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [],
        speak: vi.fn(),
        cancel: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      },
    });

    const { result } = renderHook(() =>
      useTourGuide({ stops: TOUR_STOPS })
    );

    expect(result.current.selectedVoiceURI).toBe(BUILTIN_VOICE_URI);

    act(() => {
      result.current.startTour();
    });

    expect(result.current.isOpen).toBe(true);
    expect(result.current.isPlaying).toBe(true);
    expect(createdSrcs[0]).toContain('/audio/voice/stop-welcome.mp3');
    expect(playMock).toHaveBeenCalledTimes(1);
  });

  it('cancels pending autoAdvance timer when paused or closed before 450ms', () => {
    const instances: Array<{
      onended: (() => void) | null;
      pause: ReturnType<typeof vi.fn>;
    }> = [];

    class MockAudio {
      src = '';
      playbackRate = 1;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      pause = vi.fn();
      play = vi.fn().mockResolvedValue(undefined);
      constructor(src: string) {
        this.src = src;
        instances.push(this);
      }
    }

    Object.defineProperty(window, 'Audio', {
      configurable: true,
      writable: true,
      value: MockAudio,
    });

    const { result } = renderHook(() =>
      useTourGuide({ stops: TOUR_STOPS })
    );

    act(() => {
      result.current.startTour();
    });
    expect(instances).toHaveLength(1);

    act(() => {
      instances[0].onended?.();
      result.current.closeTour();
      vi.advanceTimersByTime(600);
    });

    expect(result.current.isOpen).toBe(false);
    expect(instances).toHaveLength(1);
  });
});
