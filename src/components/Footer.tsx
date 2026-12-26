import { ArrowUp, Compass } from 'lucide-react';

interface FooterProps {
  onBackToHome: () => void;
}

export function Footer({ onBackToHome }: FooterProps) {
  return (
    <footer className="bg-[#0B0D10] py-12 text-stone-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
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

        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C9A84C]/50 bg-[#14181F] px-4 py-2.5 text-xs font-semibold text-[#E8D59B] transition-colors hover:bg-[#C9A84C]/20"
        >
          <ArrowUp className="h-4 w-4" />
          Quay lại Trang chủ
        </button>
      </div>
    </footer>
  );
}
