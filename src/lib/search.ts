import type { SearchEntry } from '../types/italy';

/**
 * Normalizes Vietnamese text by stripping diacritics, converting đ/Đ to d,
 * and lowercasing for accent-insensitive search matching.
 */
export function normalizeVietnamese(text: string): string {
  return text
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filters SearchEntry items using Vietnamese accent-insensitive substring matching
 * across title, category, summary, and keywords.
 */
export function searchEntries(
  entries: SearchEntry[],
  query: string
): SearchEntry[] {
  const normalizedQuery = normalizeVietnamese(query);
  if (!normalizedQuery) {
    return entries;
  }

  return entries.filter((entry) => {
    const haystack = normalizeVietnamese(
      [entry.title, entry.category, entry.summary, ...entry.keywords].join(' ')
    );
    return haystack.includes(normalizedQuery);
  });
}
