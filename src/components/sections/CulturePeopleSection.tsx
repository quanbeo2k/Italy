import { Headphones, Music, Palette } from 'lucide-react';
import { CULTURE_ASPECTS } from '../../data/culturePeople';
import { DidYouKnowBox } from '../DidYouKnowBox';
import { ImageCredit } from '../ImageCredit';

interface CulturePeopleSectionProps {
  onNarrate: (stopId: string) => void;
}

export function CulturePeopleSection({
  onNarrate,
}: CulturePeopleSectionProps) {
  return (
    <section
      id="culture"
      className="border-b border-stone-200 bg-[#FAF8F5] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CD212A]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#CD212A] uppercase">
              <Palette className="h-3.5 w-3.5" />
              Chuyên mục B • Văn hóa & Con người
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Ngôn ngữ, Lễ hội, Nghệ thuật & Lối sống “La Dolce Vita”
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNarrate('stop-culture')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
          >
            <Headphones className="h-4 w-4" />
            Nghe thuyết minh Chặng B
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CULTURE_ASPECTS.map((aspect) => (
            <article
              key={aspect.id}
              className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              {aspect.image && (
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={aspect.image}
                    alt={aspect.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <p className="absolute right-5 bottom-4 left-5 text-xs font-semibold tracking-wide text-[#E8D59B] uppercase">
                    {aspect.subtitle}
                  </p>
                </div>
              )}

              <div className="p-6">
                {aspect.image && (
                  <div className="mb-2">
                    <ImageCredit imagePath={aspect.image} />
                  </div>
                )}
                <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
                  {aspect.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">
                  {aspect.story}
                </p>

                <ul className="mt-4 space-y-2 border-t border-stone-100 pt-4">
                  {aspect.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-stone-600"
                    >
                      <Music className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008C45]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <DidYouKnowBox fact="Trong âm nhạc cổ điển quốc tế, phần lớn ký hiệu chỉ dẫn nhịp độ và sắc thái như Piano (nhẹ), Forte (mạnh), Allegro (nhanh vui), Adagio (chậm rãi) đều dùng nguyên tiếng Ý!" />
        </div>
      </div>
    </section>
  );
}
