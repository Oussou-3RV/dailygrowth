import { create } from 'zustand';

import { sampleCompletedHabitIds, sampleGoals, sampleHabits, sampleTasks } from '@/data/sample-data';
import type { Goal, GoalDraft, Habit, HabitDraft, Task, TaskDraft } from '@/models';

type GrowthState = {
  habits: Habit[];
  goals: Goal[];
  tasks: Task[];
  /** Habitudes complétées aujourd'hui. L'historique par date arrive en phase 5. */
  completedHabitIds: string[];
  toggleHabit: (habitId: string) => void;
  addHabit: (draft: HabitDraft) => void;
  updateHabit: (habitId: string, draft: HabitDraft) => void;
  deleteHabit: (habitId: string) => void;
  addGoal: (draft: GoalDraft) => void;
  updateGoal: (goalId: string, draft: GoalDraft) => void;
  deleteGoal: (goalId: string) => void;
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

  updateHabit: (habitId, { name, icon, durationMinutes, frequency, goalId }) =>
    set(({ habits }) => ({
      habits: habits.map((habit) =>
        habit.id === habitId
          ? { ...habit, name, icon, durationMinutes, frequency, goalId }
          : habit,
      ),
    })),

  deleteHabit: (habitId) =>
    set(({ habits, completedHabitIds }) => ({
      habits: habits.filter((habit) => habit.id !== habitId),
      // Sans cela, l'habitude supprimée compterait encore parmi les complétées.
      completedHabitIds: completedHabitIds.filter((id) => id !== habitId),
    })),

  addGoal: (draft) =>
    set(({ goals }) => ({
      // Identifiant provisoire : SQLite le fournira en phase 5.
      goals: [...goals, { ...draft, id: `goal-${Date.now()}` }],
    })),

  updateGoal: (goalId, { title, category, icon, targetDate, isCompleted }) =>
    set(({ goals }) => ({
      goals: goals.map((goal) =>
        goal.id === goalId ? { ...goal, title, category, icon, targetDate, isCompleted } : goal,
      ),
    })),

  deleteGoal: (goalId) =>
    set(({ goals, habits, tasks }) => ({
      goals: goals.filter((goal) => goal.id !== goalId),
      // Les habitudes et les tâches restent, mais deviennent indépendantes.
      habits: habits.map((habit) => (habit.goalId === goalId ? { ...habit, goalId: null } : habit)),
      tasks: tasks.map((task) => (task.goalId === goalId ? { ...task, goalId: null } : task)),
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
