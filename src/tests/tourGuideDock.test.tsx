import { fireEvent, render, screen } from '@testing-library/react';
import { TourGuideDock } from '../components/TourGuideDock';
import { TOUR_STOPS } from '../data/tourStops';

describe('TourGuideDock', () => {
  it('displays current tour stop script and supports Next/Prev/Play controls even without TTS', () => {
    const onNext = vi.fn();
    const onPrev = vi.fn();
    const onTogglePlay = vi.fn();
    const onClose = vi.fn();

    render(
      <TourGuideDock
        isOpen={true}
        stops={TOUR_STOPS}
        currentStopIndex={0}
        isPlaying={false}
        autoAdvance={false}
        speechRate={1}
        voices={[]}
        selectedVoiceURI=""
        ttsSupported={false}
        onTogglePlay={onTogglePlay}
        onNext={onNext}
        onPrev={onPrev}
        onSelectStop={vi.fn()}
        onToggleAutoAdvance={vi.fn()}
        onChangeRate={vi.fn()}
        onChangeVoice={vi.fn()}
        onClose={onClose}
      />
    );

    expect(screen.getByText(/TOUR GUIDE MODE/i)).toBeInTheDocument();
    expect(screen.getByText(/Xin chào mọi người!/i)).toBeInTheDocument();
    expect(
      screen.getByText(/trình duyệt chưa hỗ trợ giọng đọc/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Phát thuyết minh/i }));
    expect(onTogglePlay).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Điểm tiếp theo/i }));
    expect(onNext).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Điểm trước/i }));
    expect(onPrev).toHaveBeenCalledTimes(1);
  });
});
