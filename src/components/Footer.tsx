import { useState } from 'react';
import { ArrowUp, BookOpen, ChevronDown, ChevronUp, Compass, ExternalLink } from 'lucide-react';
import { IMAGE_SOURCES } from '../data/imageSources';

interface FooterProps {
  onBackToHome: () => void;
}

export function Footer({ onBackToHome }: FooterProps) {
  const [showSources, setShowSources] = useState(false);
  const sources = Object.values(IMAGE_SOURCES);

  return (
    <footer className="bg-[#0B0D10] py-12 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#008C45] text-white">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">
                CIAO ITALIA – Khám Phá Nước Ý
              </p>
              <p className="text-xs text-stone-400">
                Website hành trình du lịch tương tác • Grazie e Arrivederci!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowSources((prev) => !prev)}
              aria-expanded={showSources}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#14181F] px-4 py-2.5 text-xs font-semibold text-stone-200 transition-colors hover:border-[#C9A84C]/60 hover:text-[#E8D59B]"
            >
              <BookOpen className="h-4 w-4 text-[#C9A84C]" />
              Nguồn ảnh tư liệu ({sources.length})
              {showSources ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C9A84C]/50 bg-[#14181F] px-4 py-2.5 text-xs font-semibold text-[#E8D59B] transition-colors hover:bg-[#C9A84C]/20"
            >
              <ArrowUp className="h-4 w-4" />
              Quay lại Trang chủ
            </button>
          </div>
        </div>

        {showSources && (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#14181F] p-5">
            <p className="text-xs font-bold tracking-wider text-[#E8D59B] uppercase">
              Danh mục nguồn ảnh thực tế (Wikimedia Commons & Public Domain)
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Toàn bộ ảnh trên trang đều là ảnh chụp hoặc tư liệu lịch sử có thật, sử dụng theo giấy phép mở Creative Commons / Public Domain với đầy đủ thông tin tác giả và đường dẫn gốc:
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {sources.map((src) => (
                <li
                  key={src.file}
                  className="rounded-xl border border-white/10 bg-[#0B0D10]/70 p-3 text-xs"
                >
                  <p className="font-semibold text-white">{src.label}</p>
                  <p className="mt-0.5 text-stone-400">
                    Tác giả: {src.author} • {src.license}
                  </p>
                  <a
                    href={src.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#E8D59B] hover:underline"
                  >
                    Xem nguồn Wikimedia Commons
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </footer>
  );
}
