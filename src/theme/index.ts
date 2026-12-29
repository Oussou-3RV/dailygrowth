/** Couleurs, espacements et arrondis partagés par toute l'application. */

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
  launch: '#F1F9F1',
  /** Butte de terre d'où sort la plante. */
  launchGround: '#CBE6C9',
  /** Fleur de l'écran de lancement. */
  petalBack: '#8FCB86',
  petalFront: '#B9E0B2',
  petalHeart: '#FFD36B',
  /** Illustrations. */
  accent: '#5EB44F',
  text: '#101512',
  textMuted: '#59635D',
  border: '#E3E8E4',
  checkboxBorder: '#7C8580',
  neutralSoft: '#EBEDEC',
  track: '#C9D8D0',
  /** Partie vide d'un cercle de progression. */
  ringTrack: '#DCE8DF',
  /** Graphiques, du plus foncé au plus clair. La valeur est toujours écrite à côté. */
  chart: ['#1B6B1D', '#4BA53E', '#93D18B', '#DCF2DA'],
  /** Échéance dépassée. Toujours accompagné du texte « En retard ». */
  late: '#9A4B0B',
  /** Champ de formulaire mal rempli. Toujours accompagné d'un message. */
  error: '#B3261E',
} as const;

/** Teintes douces des accès rapides : le fond et l'icône, assez foncée pour être bien visible. */
export const tints = {
  green: { background: '#DDF1DC', icon: '#1B6B1D' },
  peach: { background: '#FCE8DD', icon: '#9A4B0B' },
  sky: { background: '#DFEFF6', icon: '#1F5F7A' },
  sun: { background: '#FFF1CC', icon: '#7D5500' },
} as const;

export type Tint = keyof typeof tints;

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
