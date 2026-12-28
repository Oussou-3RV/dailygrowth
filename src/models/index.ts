/** Icônes proposées pour une habitude. Le dessin est choisi par `HabitIcon`. */
export type HabitIconName = 'book' | 'languages' | 'code' | 'dumbbell';

export type Habit = {
  id: string;
  name: string;
  icon: HabitIconName;
  durationMinutes: number;
};

export type Task = {
  id: string;
  title: string;
  isDone: boolean;
};

export type Goal = {
  id: string;
  title: string;
};
