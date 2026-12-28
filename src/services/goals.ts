import type { Goal, GoalCategory } from '@/models';
import { daysBetween, fromDateKey } from '@/services/dates';

export type GoalFilter = 'active' | 'completed' | 'all';

/** Catégories proposées, dans l'ordre d'affichage. */
export const GOAL_CATEGORIES: GoalCategory[] = [
  'Personnel',
  'Santé',
  'Études',
  'Langues',
  'Développement',
  'Travail',
  'Finances',
];

/** Une échéance est « proche » à partir de trois mois. */
const CLOSE_DEADLINE_DAYS = 90;

export function filterGoals(goals: Goal[], filter: GoalFilter): Goal[] {
  switch (filter) {
    case 'active':
      return goals.filter((goal) => !goal.isCompleted);
    case 'completed':
      return goals.filter((goal) => goal.isCompleted);
    case 'all':
      return goals;
  }
}

export function countCloseDeadlines(goals: Goal[], today: Date): number {
  return goals.filter((goal) => {
    const daysLeft = daysBetween(today, fromDateKey(goal.targetDate));
    return !goal.isCompleted && daysLeft >= 0 && daysLeft <= CLOSE_DEADLINE_DAYS;
  }).length;
}
