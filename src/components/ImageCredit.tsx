import { ExternalLink } from 'lucide-react';
import { getImageSource } from '../data/imageSources';

interface ImageCreditProps {
  imagePath: string;
  dark?: boolean;
  className?: string;
}

export function ImageCredit({
  imagePath,
  dark = false,
  className = '',
}: ImageCreditProps) {
  const meta = getImageSource(imagePath);
  if (!meta) return null;

  return (
    <a
      href={meta.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1 text-[11px] leading-snug underline-offset-2 hover:underline ${
        dark
          ? 'text-stone-300/90 hover:text-[#E8D59B]'
          : 'text-stone-500 hover:text-[#008C45]'
      } ${className}`}
      title={`Mở nguồn gốc trên Wikimedia Commons (${meta.license})`}
    >
      <span>
        Nguồn: {meta.author} ({meta.license}) • Wikimedia Commons
      </span>
      <ExternalLink className="h-3 w-3 shrink-0" />
    </a>
  );
}
