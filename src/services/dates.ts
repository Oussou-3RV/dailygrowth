const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Date locale au format « AAAA-MM-JJ », celui utilisé pour stocker les dates. */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Inverse de `toDateKey` : minuit, heure locale. */
export function fromDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Nombre de jours de `from` à `to`. Négatif si `to` est déjà passé. */
export function daysBetween(from: Date, to: Date): number {
  // L'arrondi absorbe l'heure gagnée ou perdue aux changements d'heure.
  return Math.round((addDays(to, 0).getTime() - addDays(from, 0).getTime()) / MS_PER_DAY);
}

/** Exemple : « Dimanche 27 décembre ». */
export function formatLongDate(date: Date): string {
  return capitalize(
    date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
  );
}

/** Exemple : « Déc. 2027 ». */
export function formatMonthYear(date: Date): string {
  return capitalize(date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' }));
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
