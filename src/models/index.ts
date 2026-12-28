/** Icônes proposées pour une habitude. Le dessin est choisi par `HabitIcon`. */
export type HabitIconName = 'book' | 'languages' | 'code' | 'dumbbell' | 'flower';

/** Jour de la semaine, comme `Date.getDay()` : 0 = dimanche, 1 = lundi… */
export type WeekDay = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Le champ `type` indique quelles autres informations sont disponibles. */
export type Frequency =
  | { type: 'daily' }
  | { type: 'weekDays'; days: WeekDay[] }
  | { type: 'timesPerWeek'; times: number };

export type Habit = {
  id: string;
  name: string;
  icon: HabitIconName;
  durationMinutes: number;
  frequency: Frequency;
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
