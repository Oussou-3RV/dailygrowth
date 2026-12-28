/**
 * Versions successives de la base, dans l'ordre. La position dans la liste donne le numéro
 * de version : ne jamais modifier une migration déjà publiée, en ajouter une à la fin.
 */
export const MIGRATIONS: string[] = [
  // Version 1 : objectifs, habitudes, tâches et historique des habitudes.
  `
  CREATE TABLE goals (
    id TEXT PRIMARY KEY NOT NULL,
    title TEXT NOT NULL CHECK (title <> ''),
    category TEXT NOT NULL,
    icon TEXT NOT NULL,
    target_date TEXT NOT NULL CHECK (target_date IS date(target_date)),
    is_completed INTEGER NOT NULL DEFAULT 0 CHECK (is_completed IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  ) STRICT;

  CREATE TABLE habits (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL CHECK (name <> ''),
    icon TEXT NOT NULL,
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
    frequency_type TEXT NOT NULL CHECK (frequency_type IN ('daily', 'weekDays', 'timesPerWeek')),
    -- Rempli seulement pour « x fois par semaine ».
    times_per_week INTEGER CHECK (times_per_week BETWEEN 1 AND 6),
    goal_id TEXT REFERENCES goals (id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    CHECK ((frequency_type = 'timesPerWeek') = (times_per_week IS NOT NULL))
  ) STRICT;

  -- Jours prévus d'une habitude « jours précis » : 0 = dimanche, 1 = lundi…
  CREATE TABLE habit_week_days (
    habit_id TEXT NOT NULL REFERENCES habits (id) ON DELETE CASCADE,
    day INTEGER NOT NULL CHECK (day BETWEEN 0 AND 6),
    PRIMARY KEY (habit_id, day)
  ) STRICT;

  -- La clé primaire interdit deux réalisations de la même habitude le même jour.
  CREATE TABLE habit_completions (
    habit_id TEXT NOT NULL REFERENCES habits (id) ON DELETE CASCADE,
    date TEXT NOT NULL CHECK (date IS date(date)),
    -- Durée au moment de la réalisation : changer l'habitude ne réécrit pas le passé.
    minutes INTEGER NOT NULL CHECK (minutes > 0),
    PRIMARY KEY (habit_id, date)
  ) STRICT;

  CREATE TABLE tasks (
    id TEXT PRIMARY KEY NOT NULL,
    title TEXT NOT NULL CHECK (title <> ''),
    is_done INTEGER NOT NULL DEFAULT 0 CHECK (is_done IN (0, 1)),
    due_date TEXT CHECK (due_date IS date(due_date)),
    goal_id TEXT REFERENCES goals (id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  ) STRICT;
  `,

  // Version 2 : réglages de l'application, sous la forme clé / valeur.
  `
  CREATE TABLE settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  ) STRICT;
  `,
];
