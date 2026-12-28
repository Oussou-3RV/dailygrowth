import type { Task } from '@/models';
import { toDateKey } from '@/services/dates';

/** Tâches prévues aujourd'hui, plus celles en retard qui ne sont pas terminées. */
export function isForToday(task: Task, today: Date): boolean {
  if (task.dueDate === null) return false;
  // Au format AAAA-MM-JJ, l'ordre alphabétique est aussi l'ordre des dates.
  const todayKey = toDateKey(today);
  return task.dueDate === todayKey || (task.dueDate < todayKey && !task.isDone);
}
