import type { HabitCompletion } from '@/models';

/** Habitudes complétées à cette date (AAAA-MM-JJ). */
export function getCompletedHabitIds(completions: HabitCompletion[], date: string): string[] {
  return completions
    .filter((completion) => completion.date === date)
    .map((completion) => completion.habitId);
}

/** Exemples : « 1 complétée », « 3 complétées ». */
export function formatCompletedCount(count: number): string {
  return `${count} ${count > 1 ? 'complétées' : 'complétée'}`;
}
