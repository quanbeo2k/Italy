import { Atom, GraduationCap, Headphones, Rocket } from 'lucide-react';
import {
  ITALIAN_UNIVERSITIES,
  MODERN_TECH_PILLARS,
  SCIENCE_FIGURES,
} from '../../data/science';
import { assetUrl } from '../../lib/assets';
import { ImageCredit } from '../ImageCredit';

interface ScienceSectionProps {
  onNarrate: (stopId: string) => void;
}

export function ScienceSection({ onNarrate }: ScienceSectionProps) {
  return (
    <section
      id="science"
      className="border-b border-stone-200 bg-[#FAF8F5] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#008C45]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#008C45] uppercase">
              <Atom className="h-3.5 w-3.5" />
              Chuyên mục G • Khoa học, Giáo dục & Thành tựu
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Từ Kính thiên văn Galileo đến Khoang Trạm Vũ trụ ISS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNarrate('stop-science')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
          >
            <Headphones className="h-4 w-4" />
            Thuyết minh Khoa học Ý
          </button>
        </div>

        {/* Science Pioneers + Editorial Image */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm lg:col-span-5">
            <img
              src={assetUrl('images/science-renaissance.jpg')}
              alt="Chân dung Galileo Galilei (Justus Sustermans, 1636)"
              className="h-64 w-full object-cover object-top sm:h-72"
            />
            <div className="px-6 pt-3">
              <ImageCredit imagePath="images/science-renaissance.jpg" />
            </div>
            <div className="p-6 pt-3">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#8F6D19] uppercase">
                <Rocket className="h-4 w-4" />
                Công nghệ & Công nghiệp Hiện đại
              </p>
              <div className="mt-4 space-y-4">
                {MODERN_TECH_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-[#FAF8F5] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#1A1A1A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {SCIENCE_FIGURES.map((figure) => (
              <article
                key={figure.id}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
                    {figure.name}
                  </h3>
                  <span className="rounded-full bg-[#FAF3E0] px-3 py-1 text-xs font-semibold text-[#8F6D19]">
                    {figure.lifespan}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#008C45]">
                  {figure.field}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">
                  {figure.summary}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-stone-100 pt-3">
                  {figure.achievements.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-stone-600"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Historic Universities */}
        <div className="mt-10">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#CD212A]" />
            <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
              Những Ngôi trường Đại học Huyền thoại
            </h3>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {ITALIAN_UNIVERSITIES.map((uni) => (
              <div
                key={uni.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between text-xs font-bold text-[#CD212A]">
                  <span>{uni.city}</span>
                  <span>Thành lập {uni.founded}</span>
                </div>
                <h4 className="font-display mt-2 text-xl font-bold text-[#1A1A1A]">
                  {uni.name}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
                  {uni.distinction}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
