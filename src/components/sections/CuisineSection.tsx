import { useState } from 'react';
import { Headphones, MapPin, UtensilsCrossed } from 'lucide-react';
import { CUISINE_DISHES } from '../../data/cuisine';
import { DidYouKnowBox } from '../DidYouKnowBox';
import { ImageCredit } from '../ImageCredit';

interface CuisineSectionProps {
  selectedDishId?: string;
  onSelectDish?: (dishId: string) => void;
  onNarrate: (stopId: string) => void;
}

export function CuisineSection({
  selectedDishId: controlledDishId,
  onSelectDish,
  onNarrate,
}: CuisineSectionProps) {
  const [internalDishId, setInternalDishId] = useState(CUISINE_DISHES[0].id);
  const selectedDishId = controlledDishId ?? internalDishId;
  const setSelectedDishId = (id: string) => {
    setInternalDishId(id);
    onSelectDish?.(id);
  };
  const activeDish =
    CUISINE_DISHES.find((d) => d.id === selectedDishId) ?? CUISINE_DISHES[0];

  return (
    <section
      id="cuisine"
      className="border-b border-stone-200 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A84C]/20 px-3 py-1 text-xs font-semibold tracking-wider text-[#8F6D19] uppercase">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Chuyên mục C • Ẩm thực Ý
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              7 Tinh hoa Ẩm thực & Câu chuyện Văn hóa Bàn ăn
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600">
              Chọn từng món ăn bên dưới để khám phá nguồn gốc lịch sử, nguyên
              liệu trứ danh và câu chuyện thú vị phía sau.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNarrate('stop-cuisine')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
          >
            <Headphones className="h-4 w-4" />
            Nghe thuyết minh Ẩm thực
          </button>
        </div>

        {/* Dish Selector Strip */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CUISINE_DISHES.map((dish) => {
            const active = dish.id === activeDish.id;
            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => setSelectedDishId(dish.id)}
                className={`cursor-pointer rounded-2xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#CD212A] text-white shadow-sm'
                    : 'border border-stone-200 bg-[#FAF8F5] text-stone-700 hover:border-[#C9A84C]'
                }`}
              >
                {dish.name}
              </button>
            );
          })}
        </div>

        {/* Featured Active Dish Spotlight */}
        <div
          id={`dish-${activeDish.id}`}
          className="scroll-mt-24 mt-6 grid overflow-hidden rounded-3xl border border-stone-200 bg-[#FAF8F5] shadow-md lg:grid-cols-12"
        >
          <div className="relative min-h-[280px] lg:col-span-5">
            <img
              src={activeDish.image}
              alt={activeDish.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#0B0D10]/80 px-3 py-1.5 text-xs font-semibold text-[#E8D59B] backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              {activeDish.origin}
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <h3 className="font-display text-3xl font-bold text-[#1A1A1A]">
                {activeDish.name}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeDish.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700"
                  >
                    {ing}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-stone-700 sm:text-base">
                {activeDish.story}
              </p>
              <div className="mt-3">
                <ImageCredit imagePath={activeDish.image} />
              </div>
            </div>

            <div className="mt-6">
              <DidYouKnowBox
                title="Câu chuyện bên lề"
                fact={activeDish.didYouKnow}
              />
            </div>
          </div>
        </div>

        {/* All 7 Dishes Quick Cards Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CUISINE_DISHES.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => setSelectedDishId(dish.id)}
              className={`group cursor-pointer overflow-hidden rounded-2xl border text-left transition-all ${
                dish.id === activeDish.id
                  ? 'border-[#CD212A] bg-white ring-2 ring-[#CD212A]/20'
                  : 'border-stone-200 bg-white hover:border-[#C9A84C]'
              }`}
            >
              <div className="h-36 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold text-[#008C45]">
                  {dish.origin}
                </p>
                <h4 className="font-display mt-1 text-lg font-bold text-[#1A1A1A]">
                  {dish.name}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
