import { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Headphones,
  Pause,
  Play,
  Volume2,
  X,
} from 'lucide-react';
import { isOnlineVoice } from '../lib/tts';
import { BUILTIN_VOICE_URI } from '../hooks/useTourGuide';
import type { TourStop } from '../types/italy';

interface TourGuideDockProps {
  isOpen: boolean;
  stops: TourStop[];
  currentStopIndex: number;
  isPlaying: boolean;
  autoAdvance: boolean;
  speechRate: number;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  ttsSupported: boolean;
  transitionBanner?: TourStop | null;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSelectStop: (index: number) => void;
  onToggleAutoAdvance: (value: boolean) => void;
  onChangeRate: (rate: number) => void;
  onChangeVoice: (voiceURI: string) => void;
  onClose: () => void;
}

export function TourGuideDock({
  isOpen,
  stops,
  currentStopIndex,
  isPlaying,
  autoAdvance,
  speechRate,
  voices,
  selectedVoiceURI,
  ttsSupported,
  transitionBanner,
  onTogglePlay,
  onNext,
  onPrev,
  onSelectStop,
  onToggleAutoAdvance,
  onChangeRate,
  onChangeVoice,
  onClose,
}: TourGuideDockProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (!isOpen) return null;

  const currentStop = stops[currentStopIndex] ?? stops[0];

  return (
    <>
      {/* Destination Transition Toast Banner */}
      {transitionBanner && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-full border border-[#C9A84C]/60 bg-[#0B0D10]/95 px-5 py-2 text-center text-xs font-semibold text-[#E8D59B] shadow-xl backdrop-blur-md"
        >
          Chuyển điểm dừng: {transitionBanner.title} •{' '}
          {transitionBanner.locationLabel}
        </div>
      )}

      {/* Floating Tour Guide HUD */}
      <aside
        aria-label="Bảng điều khiển Tour Guide Mode"
        className="fixed right-3 bottom-3 left-3 z-50 mx-auto max-w-4xl rounded-3xl border border-[#C9A84C]/45 bg-[#0B0D10]/95 text-stone-100 shadow-2xl backdrop-blur-xl sm:right-6 sm:bottom-5 sm:left-6"
      >
        <div className="italy-tricolor-bar h-1 w-full rounded-t-3xl" aria-hidden="true" />

        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#008C45] text-white">
              <Headphones className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold tracking-widest text-[#E8D59B] uppercase">
                  TOUR GUIDE MODE
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-stone-300">
                  Điểm {currentStopIndex + 1}/{stops.length} • {currentStop.badge}
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-white sm:text-lg">
                {currentStop.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="cursor-pointer rounded-xl border border-white/15 bg-white/5 p-2 text-stone-300 hover:text-white"
              aria-label={collapsed ? 'Mở rộng lời dẫn' : 'Thu gọn lời dẫn'}
            >
              {collapsed ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-white/15 bg-white/5 p-2 text-stone-300 hover:text-white"
              aria-label="Tắt Tour Guide Mode"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Teleprompter Script & Voice Settings */}
        {!collapsed && (
          <div className="border-t border-white/10 px-4 py-3 sm:px-6">
            <p
              tabIndex={0}
              className="max-h-28 overflow-y-auto text-sm leading-relaxed text-stone-200 sm:text-base"
            >
              {currentStop.script}
            </p>

            {selectedVoiceURI !== BUILTIN_VOICE_URI &&
              (!ttsSupported || voices.length === 0) && (
              <p className="mt-2 text-xs text-amber-300/90">
                Lưu ý: Trình duyệt chưa hỗ trợ giọng đọc tiếng Việt tự động hoặc
                chưa tải xong giọng Online — bạn có thể chọn lại “🎙️ Giọng Tiếng
                Việt (Có sẵn)” hoặc đọc trực tiếp kịch bản phía trên.
              </p>
            )}

            {/* Controls Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-stone-200 hover:bg-white/10"
                  aria-label="Điểm trước"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Trước
                </button>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#008C45] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#00A854]"
                  aria-label={isPlaying ? 'Dừng thuyết minh' : 'Phát thuyết minh'}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" />
                      Dừng
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      Phát thuyết minh
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-stone-200 hover:bg-white/10"
                  aria-label="Điểm tiếp theo"
                >
                  Tiếp
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-300">
                <label className="flex items-center gap-1.5">
                  <span className="text-stone-400">Điểm:</span>
                  <select
                    aria-label="Chọn điểm dừng"
                    value={currentStopIndex}
                    onChange={(e) => onSelectStop(Number(e.target.value))}
                    className="max-w-[160px] rounded-lg border border-white/15 bg-[#14181F] px-2 py-1 text-xs text-stone-100"
                  >
                    {stops.map((s, idx) => (
                      <option key={s.id} value={idx}>
                        {idx + 1}. {s.badge}: {s.locationLabel}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-[#E8D59B]" />
                  <select
                    aria-label="Chọn giọng đọc tiếng Việt"
                    value={selectedVoiceURI || BUILTIN_VOICE_URI}
                    onChange={(e) => onChangeVoice(e.target.value)}
                    className="max-w-[195px] rounded-lg border border-white/15 bg-[#14181F] px-2 py-1 text-xs text-stone-100"
                  >
                    <option value={BUILTIN_VOICE_URI}>
                      🎙️ Giọng Tiếng Việt (Có sẵn)
                    </option>
                    {voices.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>
                        {isOnlineVoice(v) ? '🌐 Online: ' : ''}
                        {v.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-1.5">
                  <span className="text-stone-400">Tốc độ:</span>
                  <select
                    aria-label="Tốc độ đọc"
                    value={speechRate}
                    onChange={(e) => onChangeRate(Number(e.target.value))}
                    className="rounded-lg border border-white/15 bg-[#14181F] px-2 py-1 text-xs text-stone-100"
                  >
                    <option value={0.85}>0.85x</option>
                    <option value={1}>1.0x</option>
                    <option value={1.15}>1.15x</option>
                    <option value={1.25}>1.25x</option>
                  </select>
                </label>

                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => onToggleAutoAdvance(e.target.checked)}
                    className="accent-[#008C45]"
                  />
                  <span>Tự chuyển chặng</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
