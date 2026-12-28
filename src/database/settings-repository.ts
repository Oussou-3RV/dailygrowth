import type { SQLiteDatabase } from 'expo-sqlite';

const USER_NAME_KEY = 'user_name';

/** `null` : le prénom n'a jamais été demandé. Vide : l'utilisateur n'en a pas donné. */
export async function findUserName(db: SQLiteDatabase): Promise<string | null> {
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    [USER_NAME_KEY],
  );
  return row?.value ?? null;
}

export async function saveUserName(db: SQLiteDatabase, name: string): Promise<void> {
  await db.runAsync(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT (key) DO UPDATE SET value = excluded.value`,
    [USER_NAME_KEY, name],
  );
}
