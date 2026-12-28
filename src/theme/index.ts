/** Couleurs, espacements et arrondis partagés par toute l'application. */

export const colors = {
  background: '#FAFBFA',
  surface: '#FFFFFF',
  primary: '#1F7A1F',
  primarySoft: '#D8F0D8',
  text: '#101512',
  textMuted: '#59635D',
  border: '#E3E8E4',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  md: 14,
  lg: 20,
} as const;
