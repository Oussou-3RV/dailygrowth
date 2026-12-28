export type DailyProgress = {
  done: number;
  total: number;
  /** Entre 0 et 1. */
  ratio: number;
};

/** Additionne les habitudes et les tâches du jour : chacune compte pour une action. */
export function computeDailyProgress(
  completedHabits: number,
  totalHabits: number,
  completedTasks: number,
  totalTasks: number,
): DailyProgress {
  const done = completedHabits + completedTasks;
  const total = totalHabits + totalTasks;
  return { done, total, ratio: total === 0 ? 0 : done / total };
}

export function formatPercent(ratio: number): string {
  return `${Math.round(ratio * 100)} %`;
}
