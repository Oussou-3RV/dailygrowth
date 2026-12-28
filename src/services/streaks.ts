import type { Habit, HabitCompletion } from '@/models';
import { addDays, fromDateKey, toDateKey } from '@/services/dates';
import { isDueOn } from '@/services/habits';

/** Des jours prévus, ou des semaines pour une habitude « x fois par semaine ». */
export type Streak = {
  count: number;
  unit: 'day' | 'week';
};

const DAYS_PER_WEEK = 7;

/** Série en cours d'une habitude, selon sa fréquence actuelle. */
export function computeStreak(habit: Habit, completions: HabitCompletion[], today: Date): Streak {
  const doneDates = new Set(
    completions.filter(({ habitId }) => habitId === habit.id).map(({ date }) => date),
  );
  return habit.frequency.type === 'timesPerWeek'
    ? { count: countWeeks(doneDates, habit.frequency.times, today), unit: 'week' }
    : { count: countDueDays(habit, doneDates, today), unit: 'day' };
}

/** La plus longue des séries en cours. Une semaine y vaut sept jours. */
export function findLongestStreak(streaks: Streak[]): Streak {
  return streaks.reduce(
    (longest, streak) => (toDays(streak) > toDays(longest) ? streak : longest),
    { count: 0, unit: 'day' },
  );
}

/** Exemples : « 0 jour », « 7 jours », « 2 sem. » : le mot entier ne tient pas sur une ligne. */
export function formatStreak({ count, unit }: Streak): string {
  if (unit === 'week') return `${count} sem.`;
  return `${count} ${count > 1 ? 'jours' : 'jour'}`;
}

/**
 * Remonte le temps jusqu'au premier jour prévu qui a été manqué. Les jours non prévus sont
 * ignorés. Aujourd'hui ne casse pas la série : il reste du temps pour cocher.
 */
function countDueDays(habit: Habit, doneDates: Set<string>, today: Date): number {
  // Aucune série ne commence avant la première réalisation : la boucle a toujours une fin.
  const [firstDate] = [...doneDates].sort();
  if (firstDate === undefined) return 0;

  const firstDay = fromDateKey(firstDate);
  let count = 0;
  for (let day = today; day >= firstDay; day = addDays(day, -1)) {
    if (!isDueOn(habit, day)) continue;
    if (doneDates.has(toDateKey(day))) count += 1;
    else if (day !== today) break;
  }
  return count;
}

/** Même principe, par semaine : celle en cours compte dès que l'objectif est atteint. */
function countWeeks(doneDates: Set<string>, target: number, today: Date): number {
  const currentMonday = getMonday(today);
  let count = hasReachedTarget(doneDates, target, currentMonday) ? 1 : 0;
  let monday = addDays(currentMonday, -DAYS_PER_WEEK);
  while (hasReachedTarget(doneDates, target, monday)) {
    count += 1;
    monday = addDays(monday, -DAYS_PER_WEEK);
  }
  return count;
}

function hasReachedTarget(doneDates: Set<string>, target: number, monday: Date): boolean {
  let done = 0;
  for (let offset = 0; offset < DAYS_PER_WEEK; offset += 1) {
    if (doneDates.has(toDateKey(addDays(monday, offset)))) done += 1;
  }
  return done >= target;
}

function getMonday(date: Date): Date {
  // `getDay()` donne 0 pour dimanche, qui est ici le dernier jour de la semaine.
  return addDays(date, -((date.getDay() + 6) % DAYS_PER_WEEK));
}

function toDays({ count, unit }: Streak): number {
  return unit === 'week' ? count * DAYS_PER_WEEK : count;
}
