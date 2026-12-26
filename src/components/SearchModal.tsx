import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useModalDialog } from '../hooks/useModalDialog';
import { searchEntries } from '../lib/search';
import type { ChapterId, SearchEntry } from '../types/italy';

interface SearchModalProps {
  isOpen: boolean;
  entries: SearchEntry[];
  onNavigate: (section: ChapterId, itemId?: string) => void;
  onClose: () => void;
}

export function SearchModal({
  isOpen,
  entries,
  onNavigate,
  onClose,
}: SearchModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');

  useModalDialog({
    dialogRef,
    isOpen,
    onClose,
    initialFocusRef: inputRef,
  });

  const allMatches = useMemo(
    () => searchEntries(entries, query),
    [entries, query]
  );
  const results = allMatches.slice(0, 12);

  const handleSelect = (entry: SearchEntry) => {
    onNavigate(entry.targetSection, entry.itemId);
    setQuery('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="search-modal-title"
      className="m-auto w-[min(92vw,42rem)] rounded-3xl border border-stone-200 bg-[#FAF8F5] p-0 text-[#1A1A1A] shadow-2xl"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4">
          <div>
            <h2
              id="search-modal-title"
              className="font-display text-xl font-bold text-[#1A1A1A]"
            >
              Tìm kiếm Hành trình CIAO ITALIA
            </h2>
            <p className="text-xs text-stone-500">
              Hỗ trợ tìm kiếm tiếng Việt có dấu hoặc không dấu (ví dụ: thap
              nghieng, ferrari, tiramisu)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-stone-200 bg-white p-2 text-stone-600 hover:text-[#1A1A1A]"
            aria-label="Đóng tìm kiếm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results[0]) {
                e.preventDefault();
                handleSelect(results[0]);
              }
            }}
            placeholder="Tìm kiếm địa danh, món ăn, siêu xe, nhà mốt, nhà khoa học..."
            className="w-full rounded-2xl border border-stone-300 bg-white py-3 pr-4 pl-10 text-sm text-[#1A1A1A] outline-none focus:border-[#008C45] focus:ring-2 focus:ring-[#008C45]/20"
          />
        </div>

        <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500">
              Không tìm thấy nội dung phù hợp với “{query}”.
            </p>
          ) : (
            <>
              {results.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleSelect(entry)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-3.5 text-left transition-colors hover:border-[#C9A84C] hover:bg-[#FAF3E0]/60"
                >
                  <div>
                    <span className="inline-block rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#008C45] uppercase">
                      {entry.category}
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#1A1A1A]">
                      {entry.title}
                    </p>
                    <p className="line-clamp-1 text-xs text-stone-600">
                      {entry.summary}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" />
                </button>
              ))}
              {allMatches.length > results.length && (
                <p className="pt-1 text-center text-[11px] text-stone-500">
                  Hiển thị {results.length}/{allMatches.length} kết quả phù hợp nhất
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
