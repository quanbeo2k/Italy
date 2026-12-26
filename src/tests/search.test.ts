import { normalizeVietnamese, searchEntries } from '../lib/search';
import type { SearchEntry } from '../types/italy';

const SAMPLE_ENTRIES: SearchEntry[] = [
  {
    id: 'pisa',
    title: 'Tháp nghiêng Pisa',
    category: 'Danh lam',
    summary: 'Kỳ quan kiến trúc nổi tiếng tại vùng Tuscany.',
    keywords: ['thap nghieng', 'pisa', 'tuscany'],
    targetSection: 'landmarks',
    itemId: 'pisa',
  },
  {
    id: 'ferrari',
    title: 'Ferrari – Ngựa chồm Maranello',
    category: 'Siêu xe',
    summary: 'Biểu tượng tốc độ và giải đua Công thức 1.',
    keywords: ['enzo ferrari', 'maranello', 'sieu xe'],
    targetSection: 'supercars',
    itemId: 'ferrari',
  },
  {
    id: 'pizza',
    title: 'Pizza Napoli',
    category: 'Ẩm thực',
    summary: 'Di sản UNESCO từ thành phố Naples.',
    keywords: ['pizza', 'napoli', 'margherita'],
    targetSection: 'cuisine',
    itemId: 'pizza-napoli',
  },
];

describe('Vietnamese accent-insensitive search', () => {
  it('normalizes Vietnamese diacritics including đ/Đ', () => {
    expect(normalizeVietnamese('Đấu trường Colosseum ở Ý')).toBe(
      'dau truong colosseum o y'
    );
    expect(normalizeVietnamese('Tháp nghiêng Pisa')).toBe('thap nghieng pisa');
  });

  it('matches entries when query omits Vietnamese tone marks', () => {
    const results = searchEntries(SAMPLE_ENTRIES, 'thap nghieng');
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('pisa');
  });

  it('returns all entries when query is blank', () => {
    expect(searchEntries(SAMPLE_ENTRIES, '   ')).toHaveLength(3);
  });

  it('matches keywords and categories case-insensitively', () => {
    const results = searchEntries(SAMPLE_ENTRIES, 'MARANELLO');
    expect(results.map((r) => r.id)).toEqual(['ferrari']);
  });
});
