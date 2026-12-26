import { calculateJourneyProgress, mergeVisitedChapters } from '../lib/progress';
import type { ChapterId } from '../types/italy';

describe('Journey progress tracking', () => {
  it('merges visited chapters without duplicates', () => {
    const visited: ChapterId[] = ['home', 'history'];
    expect(mergeVisitedChapters(visited, 'history')).toEqual(['home', 'history']);
    expect(mergeVisitedChapters(visited, 'cuisine')).toEqual([
      'home',
      'history',
      'cuisine',
    ]);
  });

  it('calculates bounded percentage from 0 to 100', () => {
    expect(calculateJourneyProgress([], 8)).toBe(0);
    expect(calculateJourneyProgress(['history', 'culture', 'cuisine', 'landmarks'], 8)).toBe(50);
    expect(
      calculateJourneyProgress(
        ['history', 'culture', 'cuisine', 'landmarks', 'supercars', 'fashion', 'science', 'facts', 'quiz'],
        8
      )
    ).toBe(100);
  });
});
