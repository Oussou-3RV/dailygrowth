import type { StatsPeriod } from '@/models';
import { addDays, fromDateKey, toDateKey } from '@/services/dates';
import {
  computePeriodStats,
  computeTimeShares,
  describeTrend,
  formatDuration,
  getTrend,
} from '@/services/stats';
import {
  buildHabit,
  completeOn,
  FOUR_TIMES_PER_WEEK,
  MON_WED_FRI,
} from '@/test-utils/builders';

/** Un lundi. */
const TODAY = fromDateKey('2026-12-28');

/** `count` jours de suite, en remontant depuis `daysAgo`. */
function daysBack(count: number, daysAgo = 0): string[] {
  return Array.from({ length: count }, (_, index) => toDateKey(addDays(TODAY, -daysAgo - index)));
}

describe('computePeriodStats', () => {
  it('calcule un premier jour avec plusieurs fréquences', () => {
    const createdOn = '2026-12-27';
    const habits = [
      buildHabit({ id: 'lecture', createdOn }),
      buildHabit({ id: 'anglais', createdOn }),
      buildHabit({ id: 'meditation', createdOn }),
      buildHabit({ id: 'code', createdOn, frequency: MON_WED_FRI }),
      buildHabit({ id: 'sport', createdOn, frequency: FOUR_TIMES_PER_WEEK }),
    ];
    const completions = ['lecture', 'anglais', 'sport'].flatMap((id) => completeOn([createdOn], id));

    const stats = computePeriodStats('week', habits, completions, TODAY);

    // Dimanche : 3 sur 4 prévues. Aujourd'hui : rien encore, mais la réussite n'en souffre pas.
    expect(stats.completion.map(({ ratio }) => ratio)).toEqual([
      null, null, null, null, null, 0.75, 0,
    ]);
    expect(stats.success).toBe(0.75);
    expect(stats.previousSuccess).toBeNull();
  });

  it.each<[StatsPeriod, number, number]>([
    ['week', 7, 7],
    ['month', 5, 30],
    // Octobre et novembre entiers, puis 28 jours de décembre.
    ['quarter', 3, 31 + 30 + 28],
  ])('couvre toute la période « %s »', (period, barCount, dayCount) => {
    const stats = computePeriodStats(period, [buildHabit()], completeOn(daysBack(360)), TODAY);

    expect(stats.completion).toHaveLength(barCount);
    expect(stats.completion.every(({ ratio }) => ratio === 1)).toBe(true);
    expect(stats.success).toBe(1);
    expect(stats.previousSuccess).toBe(1);
    expect(stats.time).toEqual([{ habitId: 'habit', minutes: dayCount * 10 }]);
  });

  it('sépare la période d’avant', () => {
    const stats = computePeriodStats('week', [buildHabit()], completeOn(daysBack(7, 7)), TODAY);
    expect(stats.success).toBe(0);
    expect(stats.previousSuccess).toBe(1);
    expect(stats.time).toEqual([]);
  });

  it('distingue « rien de prévu » de 0 %', () => {
    const stats = computePeriodStats('quarter', [], [], TODAY);
    expect(stats.success).toBeNull();
    expect(stats.completion.map(({ ratio }) => ratio)).toEqual([null, null, null]);
  });

  it('classe le temps du plus long au plus court', () => {
    const habits = [buildHabit({ id: 'a' }), buildHabit({ id: 'b' })];
    const completions = [...completeOn(daysBack(1), 'a'), ...completeOn(daysBack(3), 'b')];
    expect(computePeriodStats('week', habits, completions, TODAY).time).toEqual([
      { habitId: 'b', minutes: 30 },
      { habitId: 'a', minutes: 10 },
    ]);
  });
});

describe('computeTimeShares', () => {
  const entries = [40, 30, 20, 6, 4].map((minutes, index) => ({ habitId: `h${index}`, minutes }));

  it('réunit les plus petites parts au-delà du maximum', () => {
    expect(computeTimeShares(entries, 4)).toEqual([
      { habitId: 'h0', minutes: 40, ratio: 0.4 },
      { habitId: 'h1', minutes: 30, ratio: 0.3 },
      { habitId: 'h2', minutes: 20, ratio: 0.2 },
      { habitId: null, minutes: 10, ratio: 0.1 },
    ]);
  });

  it('garde chaque habitude si elles tiennent toutes', () => {
    const shares = computeTimeShares(entries.slice(0, 4), 4);
    expect(shares.map(({ habitId }) => habitId)).toEqual(['h0', 'h1', 'h2', 'h3']);
  });
});

describe('tendance', () => {
  it.each([
    [0.8, 0.6, 'up'],
    [0.6, 0.8, 'down'],
    [0.61, 0.6, 'stable'],
    [0.8, null, null],
    [null, 0.8, null],
  ])('de %p, avant %p : %p', (current, previous, expected) => {
    expect(getTrend(current, previous)).toBe(expected);
  });

  it('encourage quand il n’y a rien à comparer', () => {
    expect(describeTrend(null, 'week')).toContain('Continue');
  });
});

it.each([
  [0, '0 min'],
  [45, '45 min'],
  [125, '2 h 05'],
  [720, '12 h'],
  [5999, '99 h 59'],
  [6580, '110 h'],
])('formatDuration(%p) donne « %s »', (minutes, expected) => {
  expect(formatDuration(minutes)).toBe(expected);
});
