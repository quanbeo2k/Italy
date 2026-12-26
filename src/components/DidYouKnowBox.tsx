import { Sparkles } from 'lucide-react';

interface DidYouKnowBoxProps {
  title?: string;
  fact: string;
  dark?: boolean;
}

export function DidYouKnowBox({
  title = 'Bạn có biết? (Did You Know?)',
  fact,
  dark = false,
}: DidYouKnowBoxProps) {
  return (
    <aside
      className={`rounded-2xl border p-5 transition-colors ${
        dark
          ? 'border-[#C9A84C]/35 bg-[#14181F]/90 text-stone-100'
          : 'border-[#C9A84C]/40 bg-gradient-to-br from-[#FAF3E0] to-[#FFFDF8] text-[#1A1A1A]'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
            dark
              ? 'bg-[#C9A84C]/20 text-[#E8D59B]'
              : 'bg-[#C9A84C]/20 text-[#8F6D19]'
          }`}
        >
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p
            className={`text-xs font-semibold tracking-wider uppercase ${
              dark ? 'text-[#E8D59B]' : 'text-[#8F6D19]'
            }`}
          >
            {title}
          </p>
          <p
            className={`mt-1.5 text-sm leading-relaxed ${
              dark ? 'text-stone-300' : 'text-stone-700'
            }`}
          >
            {fact}
          </p>
        </div>
      </div>
    </aside>
  );
}
