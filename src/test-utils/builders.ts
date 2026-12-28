import type { Frequency, Goal, Habit, HabitCompletion, Task } from '@/models';

/** Fabriques de données pour les tests : chaque test ne précise que ce qui compte pour lui. */

export const DAILY: Frequency = { type: 'daily' };
export const MON_WED_FRI: Frequency = { type: 'weekDays', days: [1, 3, 5] };
export const FOUR_TIMES_PER_WEEK: Frequency = { type: 'timesPerWeek', times: 4 };

export function buildHabit(values: Partial<Habit> = {}): Habit {
  return {
    id: 'habit',
    name: 'Lecture',
    icon: 'book',
    durationMinutes: 10,
    frequency: DAILY,
    goalId: null,
    createdOn: '2026-01-01',
    ...values,
  };
}

export function buildGoal(values: Partial<Goal> = {}): Goal {
  return {
    id: 'goal',
    title: 'Lire plus',
    category: 'Personnel',
    icon: 'book',
    targetDate: '2027-01-05',
    isCompleted: false,
    createdOn: '2026-12-27',
    ...values,
  };
}

export function buildTask(values: Partial<Task> = {}): Task {
  return { id: 'task', title: 'Choisir un livre', isDone: false, dueDate: null, goalId: null, ...values };
}

/** Une réalisation de 10 minutes par date (AAAA-MM-JJ). */
export function completeOn(dates: string[], habitId = 'habit'): HabitCompletion[] {
  return dates.map((date) => ({ habitId, date, minutes: 10 }));
}
