import type { Goal, Habit, Task } from '@/models';

/**
 * DONNÉES D'EXEMPLE pour construire les écrans (phase 3).
 * Elles seront remplacées par les vraies données en phases 4 et 5.
 */

export const sampleUserName = 'Ousmane';

export const sampleHabits: Habit[] = [
  { id: 'habit-1', name: 'Lecture', icon: 'book', durationMinutes: 20, frequency: { type: 'daily' } },
  { id: 'habit-2', name: 'Anglais', icon: 'languages', durationMinutes: 15, frequency: { type: 'daily' } },
  {
    id: 'habit-3',
    name: 'Programmation',
    icon: 'code',
    durationMinutes: 30,
    frequency: { type: 'weekDays', days: [1, 3, 5] },
  },
  {
    id: 'habit-4',
    name: 'Sport',
    icon: 'dumbbell',
    durationMinutes: 30,
    frequency: { type: 'timesPerWeek', times: 4 },
  },
  {
    id: 'habit-5',
    name: 'Méditation',
    icon: 'flower',
    durationMinutes: 10,
    frequency: { type: 'daily' },
  },
];

export const sampleCompletedHabitIds: string[] = ['habit-1', 'habit-2', 'habit-4'];

/** Jours consécutifs par habitude. Seront calculés depuis l'historique en phase 6. */
export const sampleStreaks: Record<string, number> = { 'habit-1': 7 };

export const sampleTasks: Task[] = [
  { id: 'task-1', title: 'Terminer le chapitre 3 d’anglais', isDone: false },
  { id: 'task-2', title: 'Faire 30 min de Flutter', isDone: false },
];

export const sampleFocusGoal: Goal = { id: 'goal-1', title: 'Améliorer mon anglais' };

/** Entre 0 et 1. Sera calculé à partir des données réelles en phase 6. */
export const sampleFocusGoalProgress = 0.6;
