import { Headphones, Scissors, Sparkles } from 'lucide-react';
import { FASHION_HOUSES, ITALIAN_FASHION_TRENDS } from '../../data/fashion';
import { assetUrl } from '../../lib/assets';
import { ImageCredit } from '../ImageCredit';

interface FashionSectionProps {
  onNarrate: (stopId: string) => void;
}

export function FashionSection({ onNarrate }: FashionSectionProps) {
  return (
    <section
      id="fashion"
      className="border-b border-stone-200 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A84C]/20 px-3 py-1 text-xs font-semibold tracking-wider text-[#8F6D19] uppercase">
              <Scissors className="h-3.5 w-3.5" />
              Chuyên mục F • Thời trang & Thiết kế
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Milan – Kinh đô Thời trang & 5 Đế chế Xa xỉ Nước Ý
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNarrate('stop-milan-fashion')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
          >
            <Headphones className="h-4 w-4" />
            Thuyết minh Thời trang Milan
          </button>
        </div>

        {/* Milan Capital Feature Banner */}
        <div className="mt-8 grid overflow-hidden rounded-3xl border border-stone-200 bg-[#FAF8F5] lg:grid-cols-12">
          <div className="flex flex-col justify-between bg-[#0B0D10] lg:col-span-5">
            <img
              src={assetUrl('images/fashion-milan.jpg')}
              alt="Thương xá Galleria Vittorio Emanuele II ở Milan"
              className="h-72 w-full flex-1 object-cover lg:h-full"
            />
            <div className="px-4 py-2">
              <ImageCredit imagePath="images/fashion-milan.jpg" dark />
            </div>
          </div>
          <div className="p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-bold tracking-widest text-[#CD212A] uppercase">
              Milan • Quadrilatero della Moda
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold text-[#1A1A1A]">
              Nơi Nghệ thuật May đo Gặp gỡ Sàn diễn Toàn cầu
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              Cùng với Paris, New York và London, Milan là một trong “Tứ đại
              kinh đô thời trang” của hành tinh. Từ Tuần lễ Thời trang Milan
              (Milan Fashion Week) ra đời năm 1958 đến khu phố mua sắm Via
              Montenapoleone, nước Ý đã biến kỹ nghệ thủ công gia truyền thành
              chuẩn mực sang trọng được cả thế giới ngưỡng mộ.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {ITALIAN_FASHION_TRENDS.map((trend) => (
                <div
                  key={trend.title}
                  className="rounded-2xl border border-stone-200 bg-white p-4"
                >
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#8F6D19]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    {trend.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">
                    {trend.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5 Iconic Fashion Houses */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {FASHION_HOUSES.map((house) => (
            <article
              key={house.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-stone-500">
                  <span>{house.city}</span>
                  <span>Từ {house.founded}</span>
                </div>
                <h4 className="font-display mt-2 text-2xl font-bold text-[#1A1A1A]">
                  {house.name}
                </h4>
                <p className="mt-1 text-xs font-semibold text-[#008C45]">
                  Sáng lập: {house.founder}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-stone-700">
                  {house.story}
                </p>
              </div>

              <div className="mt-4 border-t border-stone-200 pt-3">
                <p className="text-[11px] font-bold text-[#8F6D19] uppercase">
                  Dấu ấn biểu tượng
                </p>
                <p className="mt-1 text-xs text-stone-600">
                  {house.iconicPiece}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
