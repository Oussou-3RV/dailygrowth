import { useWindowDimensions } from 'react-native';

import { getScreenSize, LAYOUTS, type Layout } from '@/theme/layout';

/** Textes, marges et dimensions adaptés à l'écran. Recalculé si la fenêtre change de taille. */
export function useLayout(): Layout {
  const { width, height } = useWindowDimensions();
  return LAYOUTS[getScreenSize(width, height)];
}
