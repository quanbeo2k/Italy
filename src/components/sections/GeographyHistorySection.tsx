import { useState } from 'react';
import { BookOpen, Globe2, Headphones, Landmark, Users } from 'lucide-react';
import {
  HISTORICAL_FIGURES,
  HISTORY_TIMELINE,
  ITALY_QUICK_FACTS,
  MACRO_REGIONS,
} from '../../data/geographyHistory';
import { DidYouKnowBox } from '../DidYouKnowBox';

interface GeographyHistorySectionProps {
  onNarrate: (stopId: string) => void;
}

export function GeographyHistorySection({
  onNarrate,
}: GeographyHistorySectionProps) {
  const [activeRegionId, setActiveRegionId] = useState(MACRO_REGIONS[0].id);
  const activeRegion =
    MACRO_REGIONS.find((r) => r.id === activeRegionId) ?? MACRO_REGIONS[0];

  return (
    <section
      id="history"
      className="border-b border-stone-200 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#008C45]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#008C45] uppercase">
              <Globe2 className="h-3.5 w-3.5" />
              Chuyên mục A • Địa lý & Lịch sử
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Từ Đế chế La Mã đến Ánh sáng Phục Hưng
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNarrate('stop-history')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
          >
            <Headphones className="h-4 w-4" />
            Nghe thuyết minh Chặng A
          </button>
        </div>

        {/* National Quick Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITALY_QUICK_FACTS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5"
            >
              <p className="text-xs font-semibold tracking-wider text-[#8F6D19] uppercase">
                {stat.label}
              </p>
              <p className="font-display mt-1.5 text-2xl font-bold text-[#1A1A1A]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        {/* Macro Regions Interactive Tabs */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
              Các vùng miền đặc trưng
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              Chọn từng vùng để khám phá sự đa dạng địa lý, kinh tế và bản sắc
              văn hóa dọc bán đảo hình chiếc ủng.
            </p>

            <div className="mt-5 space-y-2.5">
              {MACRO_REGIONS.map((region) => {
                const active = region.id === activeRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setActiveRegionId(region.id)}
                    className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-[#C9A84C] bg-[#FAF3E0] shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <p className="font-display text-lg font-bold text-[#1A1A1A]">
                      {region.name}
                    </p>
                    <p className="text-xs font-medium text-stone-600">
                      {region.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {activeRegion.cities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1A1A1A] shadow-xs"
                  >
                    {city}
                  </span>
                ))}
              </div>
              <h4 className="font-display mt-5 text-2xl font-bold text-[#1A1A1A]">
                {activeRegion.name}
              </h4>
              <p className="mt-1 text-sm font-semibold text-[#008C45]">
                {activeRegion.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
                {activeRegion.description}
              </p>
            </div>

            <div className="mt-6">
              <DidYouKnowBox
                title="Điểm nhấn vùng miền"
                fact={activeRegion.highlight}
              />
            </div>
          </div>
        </div>

        {/* Historical Timeline */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5">
            <Landmark className="h-5 w-5 text-[#CD212A]" />
            <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
              Dòng chảy Lịch sử & Thời kỳ Phục Hưng
            </h3>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {HISTORY_TIMELINE.map((era, index) => (
              <article
                key={era.id}
                className="flex flex-col rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5"
              >
                <span className="text-xs font-bold tracking-wider text-[#CD212A] uppercase">
                  0{index + 1} • {era.period}
                </span>
                <h4 className="font-display mt-2 text-lg font-bold text-[#1A1A1A]">
                  {era.title}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
                  {era.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Famous Historical Figures */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-[#008C45]" />
            <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
              Những Nhân vật Lịch sử Định hình Nước Ý
            </h3>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HISTORICAL_FIGURES.map((person) => (
              <div
                key={person.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <BookOpen className="h-4 w-4 text-[#C9A84C]" />
                  <span className="text-[11px] font-semibold text-stone-500">
                    {person.era}
                  </span>
                </div>
                <h4 className="font-display mt-3 text-lg font-bold text-[#1A1A1A]">
                  {person.name}
                </h4>
                <p className="mt-1 text-xs font-semibold text-[#008C45]">
                  {person.role}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
                  {person.contribution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
