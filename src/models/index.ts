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
  /** Date de création au format AAAA-MM-JJ, donnée par la base. */
  createdOn: string;
};

/** Ce que l'utilisateur saisit pour créer ou modifier une habitude. */
export type HabitDraft = Omit<Habit, 'id' | 'createdOn'>;

export type Task = {
  id: string;
  title: string;
  isDone: boolean;
  /** Date limite au format AAAA-MM-JJ, ou `null` s'il n'y en a pas. */
  dueDate: string | null;
  /** Objectif associé, ou `null` si la tâche est indépendante. */
  goalId: string | null;
};

/** Ce que l'utilisateur saisit pour créer ou modifier une tâche. Le reste est géré par le store. */
export type TaskDraft = Omit<Task, 'id' | 'isDone'>;

/** Une habitude réalisée un jour donné. */
export type HabitCompletion = {
  habitId: string;
  /** Date au format AAAA-MM-JJ. */
  date: string;
  /** Durée de l'habitude au moment où elle a été cochée. */
  minutes: number;
};

export type GoalCategory =
  | 'Personnel'
  | 'Santé'
  | 'Études'
  | 'Langues'
  | 'Développement'
  | 'Travail'
  | 'Finances';

export type Goal = {
  id: string;
  title: string;
  category: GoalCategory;
  icon: IconName;
  /** Échéance au format AAAA-MM-JJ. */
  targetDate: string;
  isCompleted: boolean;
  /** Date de création au format AAAA-MM-JJ, donnée par la base. */
  createdOn: string;
};

/** Ce que l'utilisateur saisit pour créer ou modifier un objectif. */
export type GoalDraft = Omit<Goal, 'id' | 'createdOn'>;

/** Les 7 derniers jours, les 30 derniers jours ou les 3 derniers mois. */
export type StatsPeriod = 'week' | 'month' | 'quarter';

/** Une barre du graphique : un jour, six jours ou un mois selon la période. */
export type CompletionPoint = {
  id: string;
  /** Texte court sous la barre, par exemple « L ». */
  label: string;
  /** Texte complet lu par VoiceOver et TalkBack, par exemple « Lundi 21 décembre ». */
  name: string;
  /** Part des habitudes prévues qui ont été complétées, entre 0 et 1. `null` si rien n'était prévu. */
  ratio: number | null;
};

export type TimeEntry = {
  habitId: string;
  minutes: number;
};

export type PeriodStats = {
  completion: CompletionPoint[];
  /** Réussite de toute la période, entre 0 et 1. `null` si rien n'était prévu. */
  success: number | null;
  /** Réussite de la période d'avant, pour la tendance. */
  previousSuccess: number | null;
  time: TimeEntry[];
};
