import type {
  CompletionPoint,
  Habit,
  HabitCompletion,
  PeriodStats,
  StatsPeriod,
  TimeEntry,
} from '@/models';
import {
  addDays,
  formatDayInitial,
  formatLongDate,
  formatMonth,
  formatShortDate,
  fromDateKey,
  toDateKey,
} from '@/services/dates';
import { getHabitResults, type HabitResult } from '@/services/habit-results';

export type TimeShare = {
  /** `null` réunit les habitudes qui ne sont pas affichées une par une. */
  habitId: string | null;
  minutes: number;
  /** Part du temps total, entre 0 et 1. */
  ratio: number;
};

export type TrendDirection = 'up' | 'down' | 'stable';

/** Une barre du graphique : du début inclus à la fin exclue. */
type Bar = Omit<CompletionPoint, 'ratio'> & { start: Date; end: Date };

/** Écart à partir duquel on parle d'une hausse ou d'une baisse. */
const TREND_THRESHOLD = 0.02;

/** 100 heures, en minutes. */
const PRECISE_LIMIT = 100 * 60;

const COMPARISONS: Record<StatsPeriod, string> = {
  week: 'ces 7 derniers jours que les 7 précédents',
  month: 'ces 30 derniers jours que les 30 précédents',
  quarter: 'ces 3 derniers mois que les 3 précédents',
};

const TREND_WORDS: Record<TrendDirection, string> = {
  up: 'plus',
  down: 'moins',
  stable: 'aussi',
};

export function computePeriodStats(
  period: StatsPeriod,
  habits: Habit[],
  completions: HabitCompletion[],
  today: Date,
): PeriodStats {
  const bars = getBars(period, today);
  const start = bars[0].start;
  const previousStart = getPreviousStart(period, today);
  const results = habits.flatMap((habit) =>
    getHabitResults(habit, completions, previousStart, today),
  );

  return {
    // Le graphique montre l'état actuel : ce qui reste à faire aujourd'hui y compte.
    completion: bars.map(({ start: barStart, end, ...bar }) => ({
      ...bar,
      ratio: getDoneRatio(between(results, barStart, end)),
    })),
    // La réussite, elle, ne juge pas une journée qui n'est pas finie.
    success: getDoneRatio(withoutPending(between(results, start, addDays(today, 1)))),
    previousSuccess: getDoneRatio(between(results, previousStart, start)),
    time: sumMinutes(completions, start, today),
  };
}

export function totalMinutes(entries: TimeEntry[]): number {
  return entries.reduce((sum, entry) => sum + entry.minutes, 0);
}

/** Au plus `maxCount` parts. S'il y a plus d'habitudes, la dernière part réunit les plus petites. */
export function computeTimeShares(entries: TimeEntry[], maxCount: number): TimeShare[] {
  const total = totalMinutes(entries);
  const toShare = (habitId: string | null, minutes: number): TimeShare => ({
    habitId,
    minutes,
    ratio: total === 0 ? 0 : minutes / total,
  });
  const toShares = (list: TimeEntry[]) => list.map((entry) => toShare(entry.habitId, entry.minutes));

  if (entries.length <= maxCount) return toShares(entries);
  const main = entries.slice(0, maxCount - 1);
  const others = entries.slice(maxCount - 1);
  return [...toShares(main), toShare(null, totalMinutes(others))];
}

/** Exemples : « 12 h », « 2 h 05 », « 45 min ». Dès 100 h, arrondi à l'heure pour tenir dans l'anneau. */
export function formatDuration(minutes: number): string {
  if (minutes >= PRECISE_LIMIT) return `${Math.round(minutes / 60)} h`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${String(rest).padStart(2, '0')}`;
}

/** Compare la période affichée à la précédente. `null` si l'une des deux est vide. */
export function getTrend(current: number | null, previous: number | null): TrendDirection | null {
  if (current === null || previous === null) return null;
  const difference = current - previous;
  if (difference > TREND_THRESHOLD) return 'up';
  if (difference < -TREND_THRESHOLD) return 'down';
  return 'stable';
}

export function describeTrend(trend: TrendDirection | null, period: StatsPeriod): string {
  if (trend === null) return 'Continue ! Il faut encore un peu d’historique pour comparer.';
  return `Tu es ${TREND_WORDS[trend]} régulier ${COMPARISONS[period]}.`;
}

function getBars(period: StatsPeriod, today: Date): Bar[] {
  switch (period) {
    case 'week':
      return createBars(7, (index) => {
        const start = addDays(today, index - 6);
        return {
          start,
          end: addDays(start, 1),
          label: formatDayInitial(start),
          name: formatLongDate(start),
        };
      });
    case 'month':
      // Cinq tranches de 6 jours, désignées par leur premier jour.
      return createBars(5, (index) => {
        const start = addDays(today, index * 6 - 29);
        const label = formatShortDate(start);
        return { start, end: addDays(start, 6), label, name: `6 jours à partir du ${label}` };
      });
    case 'quarter':
      return createBars(3, (index) => {
        const start = getMonthStart(today, index - 2);
        const label = formatMonth(start);
        return { start, end: getMonthStart(today, index - 1), label, name: label };
      });
  }
}

function createBars(count: number, createBar: (index: number) => Omit<Bar, 'id'>): Bar[] {
  return Array.from({ length: count }, (_, index) => {
    const bar = createBar(index);
    return { ...bar, id: toDateKey(bar.start) };
  });
}

/** Début de la période d'avant, de même longueur. */
function getPreviousStart(period: StatsPeriod, today: Date): Date {
  switch (period) {
    case 'week':
      return addDays(today, -13);
    case 'month':
      return addDays(today, -59);
    case 'quarter':
      return getMonthStart(today, -5);
  }
}

function getMonthStart(date: Date, monthOffset: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + monthOffset, 1);
}

/** Du début inclus à la fin exclue. */
function between(results: HabitResult[], start: Date, end: Date): HabitResult[] {
  return results.filter(({ date }) => date >= start && date < end);
}

function withoutPending(results: HabitResult[]): HabitResult[] {
  return results.filter(({ status }) => status !== 'pending');
}

/** `null` si rien n'était prévu : ce n'est pas un échec. */
function getDoneRatio(results: HabitResult[]): number | null {
  if (results.length === 0) return null;
  return results.filter(({ status }) => status === 'done').length / results.length;
}

/** Temps par habitude, du plus long au plus court. Tout ce qui est coché compte. */
function sumMinutes(completions: HabitCompletion[], start: Date, today: Date): TimeEntry[] {
  const minutesByHabit = new Map<string, number>();
  for (const { habitId, date, minutes } of completions) {
    const day = fromDateKey(date);
    if (day < start || day > today) continue;
    minutesByHabit.set(habitId, (minutesByHabit.get(habitId) ?? 0) + minutes);
  }
  return [...minutesByHabit]
    .map(([habitId, minutes]) => ({ habitId, minutes }))
    .sort((a, b) => b.minutes - a.minutes);
}
