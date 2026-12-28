import { StyleSheet } from 'react-native';

/** Couleurs, espacements, arrondis et textes partagés par toute l'application. */

export const colors = {
  background: '#F9F9F9',
  surface: '#FFFFFF',
  /** Boutons, cases cochées, barres de progression. */
  primary: '#2B7D28',
  /** Petits textes et icônes verts : plus foncé pour rester lisible. */
  primaryDark: '#1B6B1D',
  /** Onglet actif, fond des icônes. */
  primarySoft: '#D5EDD5',
  /** Carte d'un élément terminé, cartes de résumé. */
  primaryFaint: '#E8F6E9',
  /** Écran de lancement : même valeur que dans app.json. */
  launch: '#1F7A1F',
  /** La terre, sous le sol de l'écran de lancement. */
  launchSoil: '#165A17',
  /** Illustrations. */
  accent: '#5EB44F',
  text: '#101512',
  textMuted: '#59635D',
  border: '#E3E8E4',
  checkboxBorder: '#7C8580',
  neutralSoft: '#EBEDEC',
  track: '#C9D8D0',
  /** Graphiques, du plus foncé au plus clair. La valeur est toujours écrite à côté. */
  chart: ['#1B6B1D', '#4BA53E', '#93D18B', '#DCF2DA'],
  /** Échéance dépassée. Toujours accompagné du texte « En retard ». */
  late: '#9A4B0B',
  /** Champ de formulaire mal rempli. Toujours accompagné d'un message. */
  error: '#B3261E',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
} as const;

export const typography = StyleSheet.create({
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', color: colors.text },
  section: { fontSize: 17, lineHeight: 22, fontWeight: '700', color: colors.text },
  bodyStrong: { fontSize: 15, lineHeight: 20, fontWeight: '600', color: colors.text },
  body: { fontSize: 15, lineHeight: 20, color: colors.text },
  detail: { fontSize: 13, lineHeight: 18, color: colors.textMuted },
});
