import type { Frequency, Habit, WeekDay } from '@/models';

export type HabitFilter = 'all' | 'today' | 'completed';

const DAY_LABELS: Record<WeekDay, string> = {
  0: 'Dim',
  1: 'Lun',
  2: 'Mar',
  3: 'Mer',
  4: 'Jeu',
  5: 'Ven',
  6: 'Sam',
};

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
      return frequency.days.map((day) => DAY_LABELS[day]).join(', ');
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
