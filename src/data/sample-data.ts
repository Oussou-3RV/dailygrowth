import type { Goal, Habit, Task } from '@/models';
import { addDays, toDateKey } from '@/services/dates';

/**
 * DONNÉES D'EXEMPLE pour construire les écrans (phase 3).
 * Elles seront remplacées par les vraies données en phases 4 et 5.
 */

export const sampleUserName = 'Ousmane';

export const sampleHabits: Habit[] = [
  { id: 'habit-1', name: 'Lecture', icon: 'book', durationMinutes: 20, frequency: { type: 'daily' }, goalId: null },
  { id: 'habit-2', name: 'Anglais', icon: 'languages', durationMinutes: 15, frequency: { type: 'daily' }, goalId: 'goal-1' },
  {
    id: 'habit-3',
    name: 'Programmation',
    icon: 'code',
    durationMinutes: 30,
    frequency: { type: 'weekDays', days: [1, 3, 5] },
    goalId: 'goal-2',
  },
  {
    id: 'habit-4',
    name: 'Sport',
    icon: 'dumbbell',
    durationMinutes: 30,
    frequency: { type: 'timesPerWeek', times: 4 },
    goalId: 'goal-3',
  },
  {
    id: 'habit-5',
    name: 'Méditation',
    icon: 'flower',
    durationMinutes: 10,
    frequency: { type: 'daily' },
    goalId: null,
  },
];

export const sampleCompletedHabitIds: string[] = ['habit-1', 'habit-2', 'habit-4'];

/** Jours consécutifs par habitude. Seront calculés depuis l'historique en phase 6. */
export const sampleStreaks: Record<string, number> = { 'habit-1': 7 };

const today = new Date();

export const sampleTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Terminer le chapitre 3 d’anglais',
    isDone: false,
    dueDate: toDateKey(today),
    goalId: 'goal-1',
  },
  {
    id: 'task-2',
    title: 'Faire 30 min de Flutter',
    isDone: false,
    dueDate: toDateKey(today),
    goalId: null,
  },
  {
    id: 'task-3',
    title: 'Finir module 2 Flutter',
    isDone: false,
    dueDate: toDateKey(addDays(today, 5)),
    goalId: 'goal-2',
  },
  {
    id: 'task-4',
    title: 'Planifier mes repas de la semaine',
    isDone: false,
    dueDate: toDateKey(addDays(today, 2)),
    goalId: 'goal-3',
  },
  {
    id: 'task-5',
    title: 'Trier mes notes de cours',
    isDone: false,
    dueDate: null,
    goalId: null,
  },
  {
    id: 'task-6',
    title: 'Acheter un carnet',
    isDone: true,
    dueDate: toDateKey(addDays(today, -1)),
    goalId: null,
  },
];

export const sampleGoals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Améliorer mon anglais',
    category: 'Langues',
    icon: 'languages',
    targetDate: '2027-12-31',
    isCompleted: false,
  },
  {
    id: 'goal-2',
    title: 'Apprendre Flutter',
    category: 'Développement',
    icon: 'code',
    targetDate: '2027-03-15',
    isCompleted: false,
  },
  {
    id: 'goal-3',
    title: 'Atteindre 75 kg',
    category: 'Santé',
    icon: 'dumbbell',
    targetDate: '2027-08-31',
    isCompleted: false,
  },
];

export const sampleFocusGoal = sampleGoals[0];

/** Entre 0 et 1, par objectif. Sera calculé à partir des données réelles en phase 6. */
export const sampleGoalProgress: Record<string, number> = {
  'goal-1': 0.6,
  'goal-2': 0.35,
  'goal-3': 0.2,
};
