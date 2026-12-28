import type { SQLiteDatabase } from 'expo-sqlite';
import { Alert } from 'react-native';
import { create } from 'zustand';

import { createId, getDatabase } from '@/database/database';
import * as goalRepository from '@/database/goal-repository';
import * as habitRepository from '@/database/habit-repository';
import * as settingsRepository from '@/database/settings-repository';
import * as taskRepository from '@/database/task-repository';
import type { Goal, GoalDraft, Habit, HabitCompletion, HabitDraft, Task, TaskDraft } from '@/models';
import { toDateKey } from '@/services/dates';

type GrowthData = {
  /** Jour affiché, au format AAAA-MM-JJ. Il est relu au retour dans l'application. */
  today: string;
  /** `null` : jamais demandé, c'est le premier lancement. Vide : pas donné. */
  userName: string | null;
  habits: Habit[];
  goals: Goal[];
  tasks: Task[];
  /** Tout l'historique : au plus une réalisation par habitude et par jour. */
  completions: HabitCompletion[];
};

/** Indique si l'enregistrement a réussi. En cas d'échec, l'utilisateur est déjà prévenu. */
type SaveResult = Promise<boolean>;

type GrowthState = GrowthData & {
  /** Lit la base. Échoue si elle ne s'ouvre pas. */
  load: () => Promise<void>;
  setUserName: (name: string) => SaveResult;
  /** Coche ou décoche l'habitude à cette date (AAAA-MM-JJ), aujourd'hui ou avant. */
  toggleHabit: (habitId: string, date: string) => SaveResult;
  addHabit: (draft: HabitDraft) => SaveResult;
  updateHabit: (habitId: string, draft: HabitDraft) => SaveResult;
  deleteHabit: (habitId: string) => SaveResult;
  addGoal: (draft: GoalDraft) => SaveResult;
  updateGoal: (goalId: string, draft: GoalDraft) => SaveResult;
  deleteGoal: (goalId: string) => SaveResult;
  toggleTask: (taskId: string) => SaveResult;
  addTask: (draft: TaskDraft) => SaveResult;
  updateTask: (taskId: string, draft: TaskDraft) => SaveResult;
  deleteTask: (taskId: string) => SaveResult;
};

async function readData(db: SQLiteDatabase): Promise<GrowthData> {
  return {
    today: toDateKey(new Date()),
    userName: await settingsRepository.findUserName(db),
    habits: await habitRepository.findHabits(db),
    goals: await goalRepository.findGoals(db),
    tasks: await taskRepository.findTasks(db),
    completions: await habitRepository.findCompletions(db),
  };
}

let lastJob: Promise<unknown> = Promise.resolve();

/** Une opération à la fois : deux appuis rapides ne se mélangent pas dans une transaction. */
function runInOrder<T>(job: () => Promise<T>): Promise<T> {
  const result = lastJob.then(job);
  lastJob = result.catch(() => undefined);
  return result;
}

/**
 * Copie en mémoire de la base, partagée par tous les écrans. Chaque action écrit dans
 * SQLite puis relit : la base reste la seule référence.
 */
export const useGrowthStore = create<GrowthState>()((set) => {
  const save = async (write: (db: SQLiteDatabase) => Promise<void>): SaveResult => {
    try {
      await runInOrder(async () => {
        const db = await getDatabase();
        await db.withTransactionAsync(() => write(db));
        set(await readData(db));
      });
      return true;
    } catch (error) {
      console.error('Enregistrement impossible', error);
      Alert.alert('Enregistrement impossible', 'Ta modification n’a pas été enregistrée. Réessaie.');
      return false;
    }
  };

  return {
    today: toDateKey(new Date()),
    userName: null,
    habits: [],
    goals: [],
    tasks: [],
    completions: [],

    load: () => runInOrder(async () => set(await readData(await getDatabase()))),

    setUserName: (name) => save((db) => settingsRepository.saveUserName(db, name)),

    toggleHabit: (habitId, date) =>
      save((db) => habitRepository.toggleCompletion(db, habitId, date)),
    addHabit: (draft) =>
      save(async (db) => habitRepository.insertHabit(db, { ...draft, id: await createId(db) })),
    updateHabit: (habitId, draft) =>
      save((db) => habitRepository.updateHabit(db, habitId, draft)),
    deleteHabit: (habitId) => save((db) => habitRepository.deleteHabit(db, habitId)),

    addGoal: (draft) =>
      save(async (db) => goalRepository.insertGoal(db, { ...draft, id: await createId(db) })),
    updateGoal: (goalId, draft) => save((db) => goalRepository.updateGoal(db, goalId, draft)),
    deleteGoal: (goalId) => save((db) => goalRepository.deleteGoal(db, goalId)),

    toggleTask: (taskId) => save((db) => taskRepository.toggleTask(db, taskId)),
    addTask: (draft) =>
      save(async (db) =>
        taskRepository.insertTask(db, { ...draft, id: await createId(db), isDone: false }),
      ),
    updateTask: (taskId, draft) => save((db) => taskRepository.updateTask(db, taskId, draft)),
    deleteTask: (taskId) => save((db) => taskRepository.deleteTask(db, taskId)),
  };
});
