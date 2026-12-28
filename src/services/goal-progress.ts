import type { Goal, Habit, HabitCompletion, Task } from '@/models';
import { formatPercent } from '@/services/daily-progress';
import { fromDateKey } from '@/services/dates';
import { getHabitResults } from '@/services/habit-results';

/** Affiché à la place de la barre quand un objectif n'a encore rien à mesurer. */
export const NO_PROGRESS_HINT = 'Associe-lui une habitude ou une tâche.';

/**
 * Part des actions faites, entre 0 et 1, de la création de l'objectif à son échéance. Une séance
 * d'habitude prévue ou une tâche compte pour une action. `null` si rien n'est associé à l'objectif.
 */
export function computeGoalProgress(
  goal: Goal,
  habits: Habit[],
  tasks: Task[],
  completions: HabitCompletion[],
  today: Date,
): number | null {
  if (goal.isCompleted) return 1;

  const goalHabits = habits.filter((habit) => habit.goalId === goal.id);
  const goalTasks = tasks.filter((task) => task.goalId === goal.id);
  if (goalHabits.length === 0 && goalTasks.length === 0) return null;

  const start = fromDateKey(goal.createdOn);
  const deadline = fromDateKey(goal.targetDate);
  const sessions = goalHabits.flatMap((habit) =>
    getHabitResults(habit, completions, start, today, deadline),
  );
  const done =
    sessions.filter(({ status }) => status === 'done').length +
    goalTasks.filter((task) => task.isDone).length;
  const total = sessions.length + goalTasks.length;
  return total === 0 ? 0 : done / total;
}

/** Une première action se voit (« < 1 % »), et 100 % veut dire que tout est fait. */
export function formatGoalProgress(progress: number): string {
  if (progress > 0 && progress < 0.01) return '< 1 %';
  return formatPercent(progress < 1 ? Math.min(progress, 0.99) : 1);
}
