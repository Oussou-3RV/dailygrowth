import { create } from 'zustand';

import { sampleCompletedHabitIds, sampleGoals, sampleHabits, sampleTasks } from '@/data/sample-data';
import type { Goal, Habit, HabitDraft, Task, TaskDraft } from '@/models';

type GrowthState = {
  habits: Habit[];
  goals: Goal[];
  tasks: Task[];
  /** Habitudes complétées aujourd'hui. L'historique par date arrive en phase 5. */
  completedHabitIds: string[];
  toggleHabit: (habitId: string) => void;
  addHabit: (draft: HabitDraft) => void;
  toggleTask: (taskId: string) => void;
  addTask: (draft: TaskDraft) => void;
  updateTask: (taskId: string, draft: TaskDraft) => void;
  deleteTask: (taskId: string) => void;
};

/**
 * Données partagées par tous les écrans. Elles vivent en mémoire et reviennent
 * aux exemples à chaque redémarrage, jusqu'à l'arrivée de SQLite en phase 5.
 */
export const useGrowthStore = create<GrowthState>()((set) => ({
  habits: sampleHabits,
  goals: sampleGoals,
  tasks: sampleTasks,
  completedHabitIds: sampleCompletedHabitIds,

  toggleHabit: (habitId) =>
    set(({ completedHabitIds }) => ({
      completedHabitIds: completedHabitIds.includes(habitId)
        ? completedHabitIds.filter((id) => id !== habitId)
        : [...completedHabitIds, habitId],
    })),

  addHabit: (draft) =>
    set(({ habits }) => ({
      // Identifiant provisoire : SQLite le fournira en phase 5.
      habits: [...habits, { ...draft, id: `habit-${Date.now()}` }],
    })),

  toggleTask: (taskId) =>
    set(({ tasks }) => ({
      tasks: tasks.map((task) => (task.id === taskId ? { ...task, isDone: !task.isDone } : task)),
    })),

  addTask: (draft) =>
    set(({ tasks }) => ({
      // Identifiant provisoire : SQLite le fournira en phase 5.
      tasks: [...tasks, { ...draft, id: `task-${Date.now()}`, isDone: false }],
    })),

  updateTask: (taskId, { title, dueDate, goalId }) =>
    set(({ tasks }) => ({
      tasks: tasks.map((task) =>
        task.id === taskId ? { ...task, title, dueDate, goalId } : task,
      ),
    })),

  deleteTask: (taskId) =>
    set(({ tasks }) => ({ tasks: tasks.filter((task) => task.id !== taskId) })),
}));
