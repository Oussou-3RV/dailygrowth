import type { Frequency } from '@/models';
import { addDays, fromDateKey, toDateKey } from '@/services/dates';
import { computeStreak, findLongestStreak, formatStreak } from '@/services/streaks';
import {
  buildHabit,
  completeOn,
  DAILY,
  FOUR_TIMES_PER_WEEK,
  MON_WED_FRI,
} from '@/test-utils/builders';

/** Le 28 décembre 2026 est un lundi. */
const MONDAY = '2026-12-28';

function streakOf(frequency: Frequency, dates: string[], today = MONDAY) {
  return computeStreak(buildHabit({ frequency }), completeOn(dates), fromDateKey(today));
}

describe('habitude quotidienne', () => {
  it.each([
    ['vaut 0 sans historique', [], 0],
    ['compte aujourd’hui', ['2026-12-26', '2026-12-27', '2026-12-28'], 3],
    ['n’est pas cassée si aujourd’hui n’est pas encore coché', ['2026-12-26', '2026-12-27'], 2],
    ['repart de zéro après un jour manqué', ['2026-12-25', '2026-12-26', '2026-12-28'], 1],
    ['est perdue si hier a été manqué', ['2026-12-26'], 0],
  ])('%s', (_, dates, count) => {
    expect(streakOf(DAILY, dates)).toEqual({ count, unit: 'day' });
  });

  it('continue au changement d’année', () => {
    const dates = ['2026-12-31', '2027-01-01', '2027-01-02'];
    expect(streakOf(DAILY, dates, '2027-01-02').count).toBe(3);
  });

  it('compte un an, changements d’heure compris', () => {
    const today = fromDateKey(MONDAY);
    const dates = Array.from({ length: 365 }, (_, index) => toDateKey(addDays(today, -index)));
    expect(streakOf(DAILY, dates).count).toBe(365);
  });

  it('ignore les autres habitudes', () => {
    const others = completeOn(['2026-12-27', '2026-12-28'], 'autre');
    expect(computeStreak(buildHabit(), others, fromDateKey(MONDAY)).count).toBe(0);
  });
});

describe('jours précis', () => {
  it('compte seulement les jours prévus', () => {
    const dates = ['2026-12-21', '2026-12-23', '2026-12-25', '2026-12-28'];
    expect(streakOf(MON_WED_FRI, dates)).toEqual({ count: 4, unit: 'day' });
  });

  it('ignore un jour coché en plus', () => {
    const dates = ['2026-12-23', '2026-12-24', '2026-12-25'];
    expect(streakOf(MON_WED_FRI, dates, '2026-12-27').count).toBe(2);
  });

  it('est cassée par un jour prévu manqué', () => {
    expect(streakOf(MON_WED_FRI, ['2026-12-21', '2026-12-25'], '2026-12-26').count).toBe(1);
  });

  it('se termine même si aucun jour n’est prévu', () => {
    expect(streakOf({ type: 'weekDays', days: [] }, ['2026-12-21']).count).toBe(0);
  });
});

describe('x fois par semaine', () => {
  const LAST_WEEK = ['2026-12-21', '2026-12-22', '2026-12-24', '2026-12-27'];
  const WEEK_BEFORE = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-20'];

  it('compte des semaines, sans casser celle qui commence', () => {
    expect(streakOf(FOUR_TIMES_PER_WEEK, LAST_WEEK)).toEqual({ count: 1, unit: 'week' });
  });

  it('compte la semaine en cours dès que le nombre est atteint, dimanche compris', () => {
    const dates = [...WEEK_BEFORE, ...LAST_WEEK];
    expect(streakOf(FOUR_TIMES_PER_WEEK, dates, '2026-12-27').count).toBe(2);
  });

  it('est cassée par une semaine incomplète', () => {
    const dates = [...WEEK_BEFORE, '2026-12-21', '2026-12-22'];
    expect(streakOf(FOUR_TIMES_PER_WEEK, dates).count).toBe(0);
  });
});

describe('affichage', () => {
  it('compare une semaine à sept jours', () => {
    const longest = findLongestStreak([
      { count: 8, unit: 'day' },
      { count: 2, unit: 'week' },
    ]);
    expect(longest).toEqual({ count: 2, unit: 'week' });
  });

  it('donne 0 jour sans habitude', () => {
    expect(formatStreak(findLongestStreak([]))).toBe('0 jour');
  });

  it('accorde les jours et abrège les semaines', () => {
    expect(formatStreak({ count: 1, unit: 'day' })).toBe('1 jour');
    expect(formatStreak({ count: 7, unit: 'day' })).toBe('7 jours');
    expect(formatStreak({ count: 2, unit: 'week' })).toBe('2 sem.');
  });
});
