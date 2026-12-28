import type { SQLiteDatabase } from 'expo-sqlite';

import type { Frequency, Habit, HabitCompletion, HabitDraft, IconName, WeekDay } from '@/models';
import { toDateKey } from '@/services/dates';

type HabitRow = {
  id: string;
  name: string;
  icon: IconName;
  duration_minutes: number;
  frequency_type: Frequency['type'];
  times_per_week: number | null;
  goal_id: string | null;
  /** Instant en heure universelle, par exemple « 2026-12-27T21:15:00.000Z ». */
  created_at: string;
  /** Jours réunis par `group_concat`, par exemple « 1,3,5 ». */
  week_days: string | null;
};

export async function findHabits(db: SQLiteDatabase): Promise<Habit[]> {
  const rows = await db.getAllAsync<HabitRow>(
    `SELECT habits.*,
       (SELECT group_concat(day) FROM habit_week_days WHERE habit_id = habits.id) AS week_days
     FROM habits ORDER BY created_at, rowid`,
  );
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    icon: row.icon,
    durationMinutes: row.duration_minutes,
    frequency: toFrequency(row),
    goalId: row.goal_id,
    createdOn: toDateKey(new Date(row.created_at)),
  }));
}

/** Écrit dans deux tables : à appeler dans une transaction. */
export async function insertHabit(
  db: SQLiteDatabase,
  habit: Omit<Habit, 'createdOn'>,
): Promise<void> {
  await db.runAsync(
    `INSERT INTO habits (id, name, icon, duration_minutes, frequency_type, times_per_week, goal_id)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      habit.id,
      habit.name,
      habit.icon,
      habit.durationMinutes,
      habit.frequency.type,
      getTimesPerWeek(habit.frequency),
      habit.goalId,
    ],
  );
  await insertWeekDays(db, habit.id, habit.frequency);
}

/** Écrit dans deux tables : à appeler dans une transaction. */
export async function updateHabit(
  db: SQLiteDatabase,
  id: string,
  draft: HabitDraft,
): Promise<void> {
  await db.runAsync(
    `UPDATE habits SET name = ?, icon = ?, duration_minutes = ?, frequency_type = ?,
       times_per_week = ?, goal_id = ?
     WHERE id = ?`,
    [
      draft.name,
      draft.icon,
      draft.durationMinutes,
      draft.frequency.type,
      getTimesPerWeek(draft.frequency),
      draft.goalId,
      id,
    ],
  );
  await db.runAsync('DELETE FROM habit_week_days WHERE habit_id = ?', [id]);
  await insertWeekDays(db, id, draft.frequency);
}

/** Ses jours et son historique partent avec elle, par `ON DELETE CASCADE`. */
export async function deleteHabit(db: SQLiteDatabase, id: string): Promise<void> {
  await db.runAsync('DELETE FROM habits WHERE id = ?', [id]);
}

export async function findCompletions(db: SQLiteDatabase): Promise<HabitCompletion[]> {
  return db.getAllAsync<HabitCompletion>(
    'SELECT habit_id AS habitId, date, minutes FROM habit_completions ORDER BY date',
  );
}

/** Retire la réalisation de ce jour si elle existe, l'ajoute sinon. */
export async function toggleCompletion(
  db: SQLiteDatabase,
  habitId: string,
  date: string,
): Promise<void> {
  const deletion = await db.runAsync(
    'DELETE FROM habit_completions WHERE habit_id = ? AND date = ?',
    [habitId, date],
  );
  if (deletion.changes > 0) return;
  await db.runAsync(
    `INSERT INTO habit_completions (habit_id, date, minutes)
     SELECT id, ?, duration_minutes FROM habits WHERE id = ?`,
    [date, habitId],
  );
}

async function insertWeekDays(
  db: SQLiteDatabase,
  habitId: string,
  frequency: Frequency,
): Promise<void> {
  if (frequency.type !== 'weekDays') return;
  for (const day of frequency.days) {
    await db.runAsync('INSERT INTO habit_week_days (habit_id, day) VALUES (?, ?)', [habitId, day]);
  }
}

function getTimesPerWeek(frequency: Frequency): number | null {
  return frequency.type === 'timesPerWeek' ? frequency.times : null;
}

function toFrequency(row: HabitRow): Frequency {
  switch (row.frequency_type) {
    case 'daily':
      return { type: 'daily' };
    case 'weekDays':
      return {
        type: 'weekDays',
        days: (row.week_days ?? '').split(',').filter(Boolean).map((day) => Number(day) as WeekDay),
      };
    case 'timesPerWeek':
      // La base garantit que ce nombre est rempli pour ce type.
      return { type: 'timesPerWeek', times: row.times_per_week ?? 1 };
  }
}
