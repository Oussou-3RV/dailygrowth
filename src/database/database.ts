import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { MIGRATIONS } from '@/database/migrations';
import { addSamplesOnce } from '@/database/sample-seed';

const DATABASE_NAME = 'daily-growth.db';

let database: Promise<SQLiteDatabase> | null = null;

/** Donne la base de l'application, ouverte et à jour. Elle n'est ouverte qu'une fois. */
export function getDatabase(): Promise<SQLiteDatabase> {
  database ??= openAndMigrate().catch((error: unknown) => {
    // On oublie l'échec, pour qu'un prochain appel puisse réessayer.
    database = null;
    throw error;
  });
  return database;
}

async function openAndMigrate(): Promise<SQLiteDatabase> {
  const db = await openDatabaseAsync(DATABASE_NAME);
  // SQLite ignore les clés étrangères tant qu'on ne les active pas, à chaque ouverture.
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  await migrate(db);
  await addSamplesOnce(db);
  return db;
}

/** Applique les migrations manquantes. `user_version` retient la version de la base. */
async function migrate(db: SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const currentVersion = row?.user_version ?? 0;

  for (let version = currentVersion; version < MIGRATIONS.length; version++) {
    // Tout ou rien : une migration interrompue ne laisse pas de tables à moitié créées.
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[version]);
      await db.execAsync(`PRAGMA user_version = ${version + 1}`);
    });
  }
}

/** Identifiant aléatoire, tiré par SQLite. */
export async function createId(db: SQLiteDatabase): Promise<string> {
  const row = await db.getFirstAsync<{ id: string }>('SELECT lower(hex(randomblob(16))) AS id');
  if (!row) throw new Error('Identifiant non généré');
  return row.id;
}
