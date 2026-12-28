import type { CompletionPoint, StatsPeriod, TimeEntry } from '@/models';

export type TimeShare = TimeEntry & {
  /** Part du temps total, entre 0 et 1. */
  ratio: number;
};

export type TrendDirection = 'up' | 'down' | 'stable';

/** Écart à partir duquel on parle d'une hausse ou d'une baisse. */
const TREND_THRESHOLD = 0.02;

const COMPARISONS: Record<StatsPeriod, string> = {
  week: 'cette semaine que la semaine dernière',
  month: 'ces 30 derniers jours que les 30 précédents',
  quarter: 'ces 3 derniers mois que les 3 précédents',
};

const TREND_WORDS: Record<TrendDirection, string> = {
  up: 'plus',
  down: 'moins',
  stable: 'aussi',
};

/** Moyenne des taux de réussite de la période. */
export function averageCompletion(points: CompletionPoint[]): number {
  if (points.length === 0) return 0;
  return points.reduce((sum, point) => sum + point.ratio, 0) / points.length;
}

export function totalMinutes(entries: TimeEntry[]): number {
  return entries.reduce((sum, entry) => sum + entry.minutes, 0);
}

export function computeTimeShares(entries: TimeEntry[]): TimeShare[] {
  const total = totalMinutes(entries);
  return entries.map((entry) => ({ ...entry, ratio: total === 0 ? 0 : entry.minutes / total }));
}

/** Exemples : « 12 h », « 2 h 05 », « 45 min ». */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${String(rest).padStart(2, '0')}`;
}

/** Compare la période affichée à la précédente. */
export function getTrend(current: number, previous: number): TrendDirection {
  const difference = current - previous;
  if (difference > TREND_THRESHOLD) return 'up';
  if (difference < -TREND_THRESHOLD) return 'down';
  return 'stable';
}

export function describeTrend(trend: TrendDirection, period: StatsPeriod): string {
  return `Tu es ${TREND_WORDS[trend]} régulier ${COMPARISONS[period]}.`;
}
