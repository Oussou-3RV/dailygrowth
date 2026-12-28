import type { Habit, HabitCompletion } from '@/models';
import {
  addDays,
  DAYS_PER_WEEK,
  daysSinceMonday,
  fromDateKey,
  getMonday,
  toDateKey,
} from '@/services/dates';
import { isDueOn } from '@/services/habits';

/** Une habitude attendue un jour donné. `pending` : c'est aujourd'hui, il reste du temps. */
export type HabitResult = {
  date: Date;
  status: 'done' | 'missed' | 'pending';
};

/**
 * Ce qui était attendu de cette habitude, de `from` à aujourd'hui, selon sa fréquence actuelle.
 * Les jours libres et les réalisations en plus de ce qui était prévu n'y figurent pas.
 */
export function getHabitResults(
  habit: Habit,
  completions: HabitCompletion[],
  from: Date,
  today: Date,
): HabitResult[] {
  const doneDates = new Set(
    completions.filter(({ habitId }) => habitId === habit.id).map(({ date }) => date),
  );
  // On part d'un lundi pour connaître l'avancement de la première semaine.
  const firstDay = latest(getMonday(from), getStartDay(habit, doneDates));
  const results: HabitResult[] = [];
  let remainingThisWeek = 0;

  for (let day = firstDay; day <= today; day = addDays(day, 1)) {
    const isDone = doneDates.has(toDateKey(day));
    let isExpected = isDueOn(habit, day);

    if (habit.frequency.type === 'timesPerWeek') {
      const daysLeft = DAYS_PER_WEEK - daysSinceMonday(day);
      if (day === firstDay || daysLeft === DAYS_PER_WEEK) {
        remainingThisWeek = getWeekTarget(habit.frequency.times, daysLeft);
      }
      // Un jour sans l'habitude n'est manqué que s'il ne reste plus assez de jours après lui.
      isExpected = remainingThisWeek > 0 && (isDone || remainingThisWeek >= daysLeft);
      if (isExpected) remainingThisWeek -= 1;
    }

    if (!isExpected || day < from) continue;
    if (isDone) results.push({ date: day, status: 'done' });
    else results.push({ date: day, status: day < today ? 'missed' : 'pending' });
  }
  return results;
}

/** Rien n'est attendu avant la création, sauf si un jour plus ancien a été coché ensuite. */
function getStartDay(habit: Habit, doneDates: Set<string>): Date {
  const [start] = [habit.createdOn, ...doneDates].sort();
  return fromDateKey(start);
}

/** Une semaine commencée en route demande moins : 4 fois par semaine donnent 2 fois en 4 jours. */
function getWeekTarget(times: number, daysLeft: number): number {
  return Math.max(1, Math.round((times * daysLeft) / DAYS_PER_WEEK));
}

function latest(a: Date, b: Date): Date {
  return a > b ? a : b;
}
