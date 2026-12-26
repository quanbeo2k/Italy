import { useState } from 'react';
import { Headphones, Lightbulb } from 'lucide-react';
import { FUN_FACTS } from '../../data/funFacts';

interface FunFactsSectionProps {
  onNarrate: (stopId: string) => void;
}

const CATEGORIES = ['Tất cả', 'Kỷ lục', 'Văn hóa', 'Ẩm thực', 'Lịch sử'] as const;

export function FunFactsSection({ onNarrate }: FunFactsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [expandedId, setExpandedId] = useState<string>(FUN_FACTS[0].id);

  const filtered =
    selectedCategory === 'Tất cả'
      ? FUN_FACTS
      : FUN_FACTS.filter((f) => f.category === selectedCategory);

  return (
    <section
      id="facts"
      className="border-b border-stone-200 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A84C]/20 px-3 py-1 text-xs font-semibold tracking-wider text-[#8F6D19] uppercase">
              <Lightbulb className="h-3.5 w-3.5" />
              Chuyên mục H • Những điều thú vị về nước Ý
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Kỷ lục, Truyền thống Độc đáo & Bí mật Ít người biết
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNarrate('stop-facts')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
          >
            <Headphones className="h-4 w-4" />
            Nghe bật mí thú vị
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#1A1A1A] text-white'
                  : 'border border-stone-300 bg-[#FAF8F5] text-stone-700 hover:border-[#C9A84C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((fact) => {
            const isExpanded = expandedId === fact.id;
            return (
              <button
                key={fact.id}
                type="button"
                onClick={() =>
                  setExpandedId(isExpanded ? '' : fact.id)
                }
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isExpanded
                    ? 'border-[#C9A84C] bg-[#FAF3E0]/75 shadow-sm'
                    : 'border-stone-200 bg-[#FAF8F5] hover:border-[#C9A84C]/60'
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#008C45] uppercase">
                    {fact.category}
                  </span>
                  <h3 className="font-display mt-2.5 text-lg font-bold text-[#1A1A1A]">
                    {fact.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-700">
                    {fact.summary}
                  </p>
                  {isExpanded && (
                    <p className="mt-3 border-t border-[#C9A84C]/30 pt-3 text-xs leading-relaxed text-stone-800">
                      {fact.detail}
                    </p>
                  )}
                </div>

                <span className="mt-4 text-[11px] font-semibold text-[#8F6D19]">
                  {isExpanded ? 'Thu gọn ↑' : 'Xem câu chuyện chi tiết →'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
