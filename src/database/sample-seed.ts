import type { SQLiteDatabase } from 'expo-sqlite';

import {
  sampleCompletedHabitIds,
  sampleGoals,
  sampleHabits,
  sampleTasks,
} from '@/data/sample-data';
import { insertGoal } from '@/database/goal-repository';
import { insertHabit, toggleCompletion } from '@/database/habit-repository';
import { insertTask } from '@/database/task-repository';
import { toDateKey } from '@/services/dates';

const SEEDED_KEY = 'samples_added';

/**
 * Ajoute les exemples au tout premier lancement. Le réglage enregistré évite de les
 * faire réapparaître si l'utilisateur supprime tout. À retirer après la phase 6.
 */
export async function addSamplesOnce(db: SQLiteDatabase): Promise<void> {
  await db.withTransactionAsync(async () => {
    const isSeeded = await db.getFirstAsync('SELECT 1 FROM settings WHERE key = ?', [SEEDED_KEY]);
    if (isSeeded) return;

    // Les objectifs d'abord : les habitudes et les tâches y font référence.
    for (const goal of sampleGoals) await insertGoal(db, goal);
    for (const habit of sampleHabits) await insertHabit(db, habit);
    for (const task of sampleTasks) await insertTask(db, task);
    const today = toDateKey(new Date());
    for (const habitId of sampleCompletedHabitIds) await toggleCompletion(db, habitId, today);
    await db.runAsync('INSERT INTO settings (key, value) VALUES (?, ?)', [SEEDED_KEY, '1']);
  });
}
