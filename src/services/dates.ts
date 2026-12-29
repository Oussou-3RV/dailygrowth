const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const DAYS_PER_WEEK = 7;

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

/** 0 pour lundi, 6 pour dimanche. `Date.getDay()` commence, lui, par dimanche. */
export function daysSinceMonday(date: Date): number {
  return (date.getDay() + 6) % DAYS_PER_WEEK;
}

/** Lundi de la même semaine. */
export function getMonday(date: Date): Date {
  return addDays(date, -daysSinceMonday(date));
}

/** Même jour, `months` mois plus tard. Le 31 janvier plus un mois donne le dernier jour de février. */
export function addMonths(date: Date, months: number): Date {
  // Le jour 0 d'un mois est le dernier jour du mois précédent.
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(
    date.getFullYear(),
    date.getMonth() + months,
    Math.min(date.getDate(), lastDay),
  );
}

/** Nombre de jours de `from` à `to`. Négatif si `to` est déjà passé. */
export function daysBetween(from: Date, to: Date): number {
  // L'arrondi absorbe l'heure gagnée ou perdue aux changements d'heure.
  return Math.round((addDays(to, 0).getTime() - addDays(from, 0).getTime()) / MS_PER_DAY);
}

/** Temps restant avant le prochain minuit, heure locale. */
export function msUntilTomorrow(now: Date): number {
  return addDays(now, 1).getTime() - now.getTime();
}

/** Exemple : « Dimanche 27 décembre ». */
export function formatLongDate(date: Date): string {
  return capitalize(
    date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
  );
}

/** Exemples : « 27 mars 2027 », « 1er avril 2027 ». */
export function formatFullDate(date: Date): string {
  const day = date.getDate() === 1 ? '1er' : String(date.getDate());
  return `${day} ${date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}`;
}

/** Exemple : « Déc. 2027 ». */
export function formatMonthYear(date: Date): string {
  return capitalize(date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' }));
}

/** Première lettre du jour : « L », « M », « M »… */
export function formatDayInitial(date: Date): string {
  return date.toLocaleDateString('fr-FR', { weekday: 'long' }).charAt(0).toUpperCase();
}

/** Exemple : « 21 déc. ». */
export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

/** Exemple : « Décembre ». */
export function formatMonth(date: Date): string {
  return capitalize(date.toLocaleDateString('fr-FR', { month: 'long' }));
}

/** Exemples : « Hier », « Aujourd’hui », « Demain », « Ven. 1 janv. ». */
export function formatRelativeDay(date: Date, today: Date): string {
  switch (daysBetween(today, date)) {
    case -1:
      return 'Hier';
    case 0:
      return 'Aujourd’hui';
    case 1:
      return 'Demain';
    default:
      return capitalize(
        date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }),
      );
  }
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
