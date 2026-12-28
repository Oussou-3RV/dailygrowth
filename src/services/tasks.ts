import type { Task } from '@/models';
import { formatRelativeDay, fromDateKey, toDateKey } from '@/services/dates';

export type TaskFilter = 'all' | 'today' | 'completed';

/** La date limite est passée et la tâche n'est pas terminée. */
export function isLate(task: Task, today: Date): boolean {
  // Au format AAAA-MM-JJ, l'ordre alphabétique est aussi l'ordre des dates.
  return !task.isDone && task.dueDate !== null && task.dueDate < toDateKey(today);
}

/** Tâches prévues aujourd'hui, plus celles en retard. */
export function isForToday(task: Task, today: Date): boolean {
  return task.dueDate === toDateKey(today) || isLate(task, today);
}

export function filterTasks(tasks: Task[], filter: TaskFilter, today: Date): Task[] {
  switch (filter) {
    case 'all':
      return tasks;
    case 'today':
      return tasks.filter((task) => isForToday(task, today));
    case 'completed':
      return tasks.filter((task) => task.isDone);
  }
}

/**
 * Copie triée : tâches à faire d'abord, puis de la date la plus proche à la plus lointaine.
 * Une tâche sans date passe après celles qui en ont une.
 */
export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.isDone !== b.isDone) return a.isDone ? 1 : -1;
    if (a.dueDate === b.dueDate) return 0;
    if (a.dueDate === null) return 1;
    if (b.dueDate === null) return -1;
    return a.dueDate < b.dueDate ? -1 : 1;
  });
}

/** Exemples : « Demain », « En retard · Hier », « Sans date ». */
export function formatDueDate(task: Task, today: Date): string {
  if (task.dueDate === null) return 'Sans date';
  const day = formatRelativeDay(fromDateKey(task.dueDate), today);
  return isLate(task, today) ? `En retard · ${day}` : day;
}
