import { Compass, Headphones, MapPin } from 'lucide-react';
import { LANDMARKS } from '../../data/landmarks';
import { ImageCredit } from '../ImageCredit';

interface LandmarksSectionProps {
  onFocusMapLocation: (mapLocationId: string) => void;
  onNarrateLandmark: (mapLocationId: string) => void;
}

export function LandmarksSection({
  onFocusMapLocation,
  onNarrateLandmark,
}: LandmarksSectionProps) {
  return (
    <section
      id="landmarks"
      className="border-b border-stone-200 bg-[#FAF8F5] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#008C45]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#008C45] uppercase">
            <Compass className="h-3.5 w-3.5" />
            Chuyên mục D • Du lịch & Danh lam thắng cảnh
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
            7 Kỳ quan Du lịch Làm say đắm Thế giới
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Mỗi điểm đến đều liên kết trực tiếp với bản đồ tương tác và điểm
            thuyết minh riêng của hướng dẫn viên.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LANDMARKS.map((landmark, index) => (
            <article
              key={landmark.id}
              id={`landmark-${landmark.id}`}
              className={`flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm ${
                index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={landmark.image}
                  alt={landmark.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute right-5 bottom-4 left-5 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C9A84C] px-2.5 py-0.5 text-[11px] font-bold text-[#1A1A1A]">
                    <MapPin className="h-3 w-3" />
                    {landmark.city} • {landmark.coordinatesLabel}
                  </span>
                  <h3 className="font-display mt-1.5 text-2xl font-bold">
                    {landmark.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm leading-relaxed text-stone-700">
                    {landmark.history}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-stone-100 pt-3">
                    {landmark.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs leading-relaxed text-stone-600"
                      >
                        • {h}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 rounded-xl bg-[#FAF3E0] p-3 text-xs leading-relaxed text-[#5C450E]">
                    <strong>Điều thú vị:</strong> {landmark.funFact}
                  </p>
                  <div className="mt-2.5">
                    <ImageCredit imagePath={landmark.image} />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onFocusMapLocation(landmark.mapLocationId)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-[#C9A84C]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#CD212A]" />
                    Xem trên bản đồ
                  </button>

                  <button
                    type="button"
                    onClick={() => onNarrateLandmark(landmark.mapLocationId)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#008C45] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
                  >
                    <Headphones className="h-3.5 w-3.5" />
                    Thuyết minh
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
