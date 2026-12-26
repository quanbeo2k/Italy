import { useCallback, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { useModalDialog } from '../hooks/useModalDialog';
import { ImageCredit } from './ImageCredit';
import type { GalleryItem } from '../types/italy';

const GALLERY_CATEGORIES = [
  'Tất cả',
  'Danh lam',
  'Ẩm thực',
  'Siêu xe',
  'Văn hóa & Thời trang',
] as const;

export function GallerySection() {
  const [category, setCategory] = useState<string>('Tất cả');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const items: GalleryItem[] =
    category === 'Tất cả'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useModalDialog({
    dialogRef,
    isOpen: Boolean(activeItem),
    onClose: handleClose,
    initialFocusRef: closeBtnRef,
  });

  const showPrev = () => {
    if (activeIndex === null || items.length === 0) return;
    setActiveIndex((activeIndex - 1 + items.length) % items.length);
  };

  const showNext = () => {
    if (activeIndex === null || items.length === 0) return;
    setActiveIndex((activeIndex + 1) % items.length);
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-b border-stone-200 bg-[#FAF8F5] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#008C45]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#008C45] uppercase">
              <Camera className="h-3.5 w-3.5" />
              Thư viện Ảnh Nước Ý
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Góc nhìn Toàn cảnh Qua Từng Khung hình
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? 'bg-[#CD212A] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:border-[#C9A84C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="flex-1 cursor-pointer text-left"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[11px] font-semibold text-[#008C45]">
                    {item.category} • {item.location}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold text-[#1A1A1A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-stone-600">
                    {item.caption}
                  </p>
                </div>
              </button>
              <div className="px-4 pb-4">
                <ImageCredit imagePath={item.image} />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="gallery-lightbox-title"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') showPrev();
          if (e.key === 'ArrowRight') showNext();
        }}
        className="m-auto w-[min(94vw,58rem)] rounded-3xl border border-white/15 bg-[#0B0D10] p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3 pb-3">
              <div>
                <p className="text-xs font-semibold text-[#E8D59B]">
                  {activeItem.category} • {activeItem.location}
                </p>
                <h2
                  id="gallery-lightbox-title"
                  className="font-display text-xl font-bold text-white"
                >
                  {activeItem.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-xl border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20"
                aria-label="Đóng ảnh"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-stone-300">{activeItem.caption}</p>
                <ImageCredit imagePath={activeItem.image} dark className="mt-1" />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Trước
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Sau
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
