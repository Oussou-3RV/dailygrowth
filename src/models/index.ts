/** Icônes proposées pour une habitude ou un objectif. Le dessin est choisi par `ItemIcon`. */
export type IconName = 'book' | 'languages' | 'code' | 'dumbbell' | 'flower';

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
  icon: IconName;
  durationMinutes: number;
  frequency: Frequency;
  /** Objectif associé, ou `null` si l'habitude est indépendante. */
  goalId: string | null;
};

export type Task = {
  id: string;
  title: string;
  isDone: boolean;
  /** Date limite au format AAAA-MM-JJ, ou `null` s'il n'y en a pas. */
  dueDate: string | null;
  /** Objectif associé, ou `null` si la tâche est indépendante. */
  goalId: string | null;
};

export type Goal = {
  id: string;
  title: string;
  category: string;
  icon: IconName;
  /** Échéance au format AAAA-MM-JJ. */
  targetDate: string;
  isCompleted: boolean;
};
