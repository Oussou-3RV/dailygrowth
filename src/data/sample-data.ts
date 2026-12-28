import type { CompletionPoint, Goal, Habit, PeriodStats, StatsPeriod, Task } from '@/models';
import {
  addDays,
  formatDayInitial,
  formatLongDate,
  formatMonth,
  formatShortDate,
  toDateKey,
} from '@/services/dates';

/**
 * DONNÉES D'EXEMPLE. Les objectifs, habitudes et tâches sont copiés dans la base au premier
 * lancement. Les séries, progressions et statistiques seront calculées en phase 6.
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

/** Entre 0 et 1, par objectif. Sera calculé à partir des données réelles en phase 6. */
export const sampleGoalProgress: Record<string, number> = {
  'goal-1': 0.6,
  'goal-2': 0.35,
  'goal-3': 0.2,
};

/** Les 7 derniers jours, aujourd'hui compris. */
const weekCompletion: CompletionPoint[] = [0.4, 0.6, 0.8, 0.6, 1, 0.8, 0.8].map((ratio, index) => {
  const date = addDays(today, index - 6);
  return { id: toDateKey(date), label: formatDayInitial(date), name: formatLongDate(date), ratio };
});

/** Cinq tranches de 6 jours, désignées par leur premier jour. */
const monthCompletion: CompletionPoint[] = [0.55, 0.6, 0.7, 0.65, 0.75].map((ratio, index) => {
  const date = addDays(today, index * 6 - 29);
  const label = formatShortDate(date);
  return { id: toDateKey(date), label, name: `6 jours à partir du ${label}`, ratio };
});

const quarterCompletion: CompletionPoint[] = [0.5, 0.58, 0.66].map((ratio, index) => {
  const date = new Date(today.getFullYear(), today.getMonth() + index - 2, 1);
  return { id: toDateKey(date), label: formatMonth(date), name: formatMonth(date), ratio };
});

/** Seront calculées depuis l'historique en phase 6. */
export const sampleStats: Record<StatsPeriod, PeriodStats> = {
  week: {
    completion: weekCompletion,
    time: [
      { habitId: 'habit-2', minutes: 300 },
      { habitId: 'habit-1', minutes: 180 },
      { habitId: 'habit-4', minutes: 120 },
      { habitId: 'habit-3', minutes: 120 },
    ],
    previousCompletion: 0.6,
  },
  month: {
    completion: monthCompletion,
    time: [
      { habitId: 'habit-2', minutes: 1080 },
      { habitId: 'habit-1', minutes: 690 },
      { habitId: 'habit-4', minutes: 480 },
      { habitId: 'habit-3', minutes: 405 },
    ],
    previousCompletion: 0.65,
  },
  quarter: {
    completion: quarterCompletion,
    time: [
      { habitId: 'habit-2', minutes: 2700 },
      { habitId: 'habit-1', minutes: 1950 },
      { habitId: 'habit-4', minutes: 1290 },
      { habitId: 'habit-3', minutes: 1080 },
    ],
    previousCompletion: 0.63,
  },
};
