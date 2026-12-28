import type { SQLiteDatabase } from 'expo-sqlite';

import type { Goal, GoalCategory, GoalDraft, IconName } from '@/models';
import { toDateKey } from '@/services/dates';

/** Une ligne de la table `goals`. SQLite n'a pas de booléen : il range 0 ou 1. */
type GoalRow = {
  id: string;
  title: string;
  category: GoalCategory;
  icon: IconName;
  target_date: string;
  is_completed: 0 | 1;
  /** Instant en heure universelle, par exemple « 2026-12-27T21:15:00.000Z ». */
  created_at: string;
};

export async function findGoals(db: SQLiteDatabase): Promise<Goal[]> {
  const rows = await db.getAllAsync<GoalRow>('SELECT * FROM goals ORDER BY created_at, rowid');
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    icon: row.icon,
    targetDate: row.target_date,
    isCompleted: row.is_completed === 1,
    createdOn: toDateKey(new Date(row.created_at)),
  }));
}

export async function insertGoal(
  db: SQLiteDatabase,
  goal: Omit<Goal, 'createdOn'>,
): Promise<void> {
  await db.runAsync(
    `INSERT INTO goals (id, title, category, icon, target_date, is_completed)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [goal.id, goal.title, goal.category, goal.icon, goal.targetDate, Number(goal.isCompleted)],
  );
}

export async function updateGoal(db: SQLiteDatabase, id: string, draft: GoalDraft): Promise<void> {
  await db.runAsync(
    `UPDATE goals SET title = ?, category = ?, icon = ?, target_date = ?, is_completed = ?
     WHERE id = ?`,
    [draft.title, draft.category, draft.icon, draft.targetDate, Number(draft.isCompleted), id],
  );
}

/** Ses habitudes et ses tâches restent, détachées par `ON DELETE SET NULL`. */
export async function deleteGoal(db: SQLiteDatabase, id: string): Promise<void> {
  await db.runAsync('DELETE FROM goals WHERE id = ?', [id]);
}
