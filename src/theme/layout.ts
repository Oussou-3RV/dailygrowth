import { StyleSheet } from 'react-native';

import { colors } from '@/theme';

/** Familles d'écrans : petit téléphone, téléphone courant, grand téléphone ou tablette. */
export type ScreenSize = 'compact' | 'regular' | 'large';

/** iPhone 17 Pro : 402 × 874. iPhone 17 Pro Max : 440 × 956. iPhone SE : 375 × 667. */
const LARGE_MIN_WIDTH = 420;
const COMPACT_MAX_WIDTH = 375;
const COMPACT_MAX_HEIGHT = 700;

export function getScreenSize(width: number, height: number): ScreenSize {
  if (width <= COMPACT_MAX_WIDTH || height <= COMPACT_MAX_HEIGHT) return 'compact';
  return width >= LARGE_MIN_WIDTH ? 'large' : 'regular';
}

type TextSizes = Record<'title' | 'section' | 'body' | 'detail', [size: number, line: number]>;

function createTypography({ title, section, body, detail }: TextSizes) {
  const font = ([fontSize, lineHeight]: [number, number]) => ({ fontSize, lineHeight });
  return StyleSheet.create({
    title: { ...font(title), fontWeight: '700', color: colors.text },
    section: { ...font(section), fontWeight: '700', color: colors.text },
    bodyStrong: { ...font(body), fontWeight: '600', color: colors.text },
    body: { ...font(body), color: colors.text },
    detail: { ...font(detail), color: colors.textMuted },
  });
}

type LayoutConfig = {
  text: TextSizes;
  /** Marge entre le contenu et les bords gauche et droit. */
  gutter: number;
  /** Espace entre deux blocs d'un écran. */
  gap: number;
  /** Agrandissement des icônes, boutons et cartes. */
  scale: number;
};

function createLayout(screen: ScreenSize, { text, gutter, gap, scale }: LayoutConfig) {
  return {
    screen,
    typography: createTypography(text),
    gutter,
    gap,
    /** Adapte une dimension pensée pour l'iPhone 17 Pro. */
    size: (value: number) => Math.round(value * scale),
  };
}

export type Layout = ReturnType<typeof createLayout>;

/**
 * Textes, espaces et composants ne grandissent pas du même pourcentage : un simple zoom
 * n'afficherait rien de plus lisible ni de mieux réparti.
 */
export const LAYOUTS: Record<ScreenSize, Layout> = {
  // Le texte courant garde sa taille : sur un petit écran, il doit rester lisible.
  compact: createLayout('compact', {
    text: { title: [22, 28], section: [16, 21], body: [15, 20], detail: [13, 18] },
    gutter: 14,
    gap: 10,
    scale: 0.94,
  }),
  regular: createLayout('regular', {
    text: { title: [24, 30], section: [17, 22], body: [15, 20], detail: [13, 18] },
    gutter: 16,
    gap: 12,
    scale: 1,
  }),
  large: createLayout('large', {
    text: { title: [28, 34], section: [19, 25], body: [16.5, 22], detail: [14.5, 20] },
    gutter: 20,
    gap: 13,
    scale: 1.13,
  }),
};
