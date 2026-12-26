import type { ChapterId } from '../types/italy';

export const EXPLORATION_CHAPTERS: ChapterId[] = [
  'history',
  'culture',
  'cuisine',
  'landmarks',
  'supercars',
  'fashion',
  'science',
  'facts',
];

export function mergeVisitedChapters(
  visited: ChapterId[],
  chapterId: ChapterId
): ChapterId[] {
  if (visited.includes(chapterId)) {
    return visited;
  }
  return [...visited, chapterId];
}

export function calculateJourneyProgress(
  visited: ChapterId[],
  totalChapters: number = EXPLORATION_CHAPTERS.length
): number {
  if (totalChapters <= 0) return 0;
  const uniqueExplorationCount = visited.filter((id) =>
    EXPLORATION_CHAPTERS.includes(id)
  ).length;
  const ratio = Math.min(uniqueExplorationCount / totalChapters, 1);
  return Math.round(ratio * 100);
}
