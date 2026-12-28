import type { Frequency, Habit, WeekDay } from '@/models';

export type HabitFilter = 'all' | 'today' | 'completed';

/** La semaine commence le lundi, mais `Date.getDay()` numérote à partir du dimanche. */
export const WEEK_DAYS: { day: WeekDay; name: string }[] = [
  { day: 1, name: 'Lundi' },
  { day: 2, name: 'Mardi' },
  { day: 3, name: 'Mercredi' },
  { day: 4, name: 'Jeudi' },
  { day: 5, name: 'Vendredi' },
  { day: 6, name: 'Samedi' },
  { day: 0, name: 'Dimanche' },
];

/** Les sept jours cochés reviennent à une habitude quotidienne. */
export function createWeekDaysFrequency(days: WeekDay[]): Frequency {
  return days.length === WEEK_DAYS.length ? { type: 'daily' } : { type: 'weekDays', days };
}

/** L'habitude est-elle prévue à cette date ? */
export function isDueOn(habit: Habit, date: Date): boolean {
  switch (habit.frequency.type) {
    case 'daily':
    case 'timesPerWeek': // Les jours sont libres : elle est proposée chaque jour.
      return true;
    case 'weekDays':
      return habit.frequency.days.includes(date.getDay() as WeekDay);
  }
}

export function formatFrequency(frequency: Frequency): string {
  switch (frequency.type) {
    case 'daily':
      return 'Quotidien';
    case 'timesPerWeek':
      return `${frequency.times} fois / semaine`;
    case 'weekDays':
      // On parcourt la semaine, et non les jours cochés, pour garder l'ordre du calendrier.
      return WEEK_DAYS.filter(({ day }) => frequency.days.includes(day))
        .map(({ name }) => name.slice(0, 3))
        .join(', ');
  }
}

/** Applique le filtre choisi puis la recherche par nom. */
export function filterHabits(
  habits: Habit[],
  completedIds: string[],
  filter: HabitFilter,
  search: string,
  today: Date,
): Habit[] {
  const query = normalize(search);
  return habits.filter((habit) => {
    if (filter === 'today' && !isDueOn(habit, today)) return false;
    if (filter === 'completed' && !completedIds.includes(habit.id)) return false;
    return normalize(habit.name).includes(query);
  });
}

/** Ignore majuscules et accents : « meditation » trouve « Méditation ». */
function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
