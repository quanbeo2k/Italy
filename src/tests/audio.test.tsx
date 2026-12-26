import { fireEvent, render, screen } from '@testing-library/react';
import {
  computeEffectiveMusicVolume,
  playQuizFeedback,
  playTransitionChime,
} from '../lib/soundEffects';
import { Navbar } from '../components/Navbar';

describe('Italian audio and sound effects', () => {
  it('ducks background music volume while tour narration is speaking', () => {
    expect(computeEffectiveMusicVolume(0.4, false, false)).toBeCloseTo(0.4);
    expect(computeEffectiveMusicVolume(0.4, false, true)).toBeCloseTo(0.08);
    expect(computeEffectiveMusicVolume(0.4, true, false)).toBe(0);
    expect(computeEffectiveMusicVolume(1.5, false, false)).toBe(1);
  });

  it('safely handles transition chimes and quiz feedback when AudioContext is unavailable', () => {
    expect(() => playTransitionChime('rome')).not.toThrow();
    expect(() => playQuizFeedback(true)).not.toThrow();
    expect(() => playQuizFeedback(false)).not.toThrow();
  });

  it('exposes the Italian background music toggle in the Navbar', () => {
    const onToggleMusic = vi.fn();
    render(
      <Navbar
        activeSection="home"
        journeyProgress={25}
        isTourOpen={false}
        isFullscreen={false}
        isMusicPlaying={false}
        onNavigate={vi.fn()}
        onOpenSearch={vi.fn()}
        onToggleTour={vi.fn()}
        onToggleMusic={onToggleMusic}
        onToggleFullscreen={vi.fn()}
      />
    );

    const musicBtn = screen.getByRole('button', { name: /Nhạc Ý/i });
    fireEvent.click(musicBtn);
    expect(onToggleMusic).toHaveBeenCalledTimes(1);
  });
});
