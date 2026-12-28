/** Exemple : « Dimanche 27 décembre ». */
export function formatLongDate(date: Date): string {
  const text = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
}
