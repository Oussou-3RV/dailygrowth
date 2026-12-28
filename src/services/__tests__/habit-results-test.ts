import type { Habit } from '@/models';
import { fromDateKey, toDateKey } from '@/services/dates';
import { getHabitResults } from '@/services/habit-results';
import {
  buildHabit,
  completeOn,
  DAILY,
  FOUR_TIMES_PER_WEEK,
  MON_WED_FRI,
} from '@/test-utils/builders';

/** Le 28 décembre 2026 est un lundi. */
const MONDAY = '2026-12-28';

type Options = { from: string; today?: string; deadline?: string };

/** Une ligne par jour attendu, par exemple « 2026-12-26 done ». */
function resultsOf(
  habit: Partial<Habit>,
  dates: string[],
  { from, today = MONDAY, deadline }: Options,
): string[] {
  return getHabitResults(
    buildHabit(habit),
    completeOn(dates),
    fromDateKey(from),
    fromDateKey(today),
    deadline ? fromDateKey(deadline) : undefined,
  ).map(({ date, status }) => `${toDateKey(date)} ${status}`);
}

describe('début du suivi', () => {
  it('n’attend rien avant la création', () => {
    const habit = { frequency: DAILY, createdOn: '2026-12-26' };
    expect(resultsOf(habit, ['2026-12-26'], { from: '2026-12-01' })).toEqual([
      '2026-12-26 done',
      '2026-12-27 missed',
      '2026-12-28 pending',
    ]);
  });

  it('commence plus tôt si un jour ancien a été coché', () => {
    const habit = { frequency: DAILY, createdOn: MONDAY };
    expect(resultsOf(habit, ['2026-12-26'], { from: '2026-12-01' })).toEqual([
      '2026-12-26 done',
      '2026-12-27 missed',
      '2026-12-28 pending',
    ]);
  });
});

it('ignore un jour coché qui n’était pas prévu', () => {
  const dates = ['2026-12-22', '2026-12-23'];
  expect(resultsOf({ frequency: MON_WED_FRI }, dates, { from: '2026-12-22' })).toEqual([
    '2026-12-23 done',
    '2026-12-25 missed',
    '2026-12-28 pending',
  ]);
});

describe('x fois par semaine', () => {
  const habit = { frequency: FOUR_TIMES_PER_WEEK };

  it('ne compte un jour manqué que s’il n’en reste plus assez', () => {
    expect(resultsOf(habit, [], { from: '2026-12-21' })).toEqual([
      '2026-12-24 missed',
      '2026-12-25 missed',
      '2026-12-26 missed',
      '2026-12-27 missed',
    ]);
  });

  it('ignore ce qui dépasse le nombre prévu', () => {
    const dates = ['2026-12-21', '2026-12-22', '2026-12-24', '2026-12-26', '2026-12-27'];
    expect(resultsOf(habit, dates, { from: '2026-12-21' })).toEqual([
      '2026-12-21 done',
      '2026-12-22 done',
      '2026-12-24 done',
      '2026-12-26 done',
    ]);
  });

  it('tient compte du début de la semaine, même hors de la période', () => {
    const dates = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24'];
    expect(resultsOf(habit, dates, { from: '2026-12-25' })).toEqual([]);
  });

  it('laisse en attente le dernier jour possible', () => {
    const dates = ['2026-12-21', '2026-12-22', '2026-12-23'];
    const results = resultsOf(habit, dates, { from: '2026-12-21', today: '2026-12-27' });
    expect(results.at(-1)).toBe('2026-12-27 pending');
  });

  it('demande moins la semaine de la création', () => {
    const recent = { ...habit, createdOn: '2026-12-24' };
    expect(resultsOf(recent, [], { from: '2026-12-01' })).toEqual([
      '2026-12-26 missed',
      '2026-12-27 missed',
    ]);
  });
});

describe('jusqu’à une échéance', () => {
  const recent = { createdOn: '2026-12-27' };

  it('prévoit les séances à venir', () => {
    const habit = { ...recent, frequency: MON_WED_FRI };
    const options = { from: '2026-12-27', deadline: '2027-01-10' };
    expect(resultsOf(habit, [], options)).toHaveLength(6);
  });

  it.each([
    ['deux semaines entières', '2027-01-10', 9],
    ['une dernière semaine coupée le mercredi', '2027-01-13', 11],
  ])('adapte « x fois par semaine » : %s', (_, deadline, count) => {
    const habit = { ...recent, frequency: FOUR_TIMES_PER_WEEK };
    expect(resultsOf(habit, [], { from: '2026-12-27', deadline })).toHaveLength(count);
  });

  it('garde le même total quand on coche tôt dans la semaine', () => {
    const habit = { ...recent, frequency: FOUR_TIMES_PER_WEEK };
    const options = { from: '2026-12-27', deadline: '2027-01-10' };
    expect(resultsOf(habit, ['2026-12-27', '2026-12-28'], options)).toHaveLength(9);
  });
});
