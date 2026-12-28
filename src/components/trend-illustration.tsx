import Svg, { Path, Rect } from 'react-native-svg';

import { colors } from '@/theme';

type TrendIllustrationProps = {
  width: number;
};

/** Colline et barres montantes décoratives. */
export function TrendIllustration({ width }: TrendIllustrationProps) {
  return (
    <Svg width={width} height={width / 2} viewBox="0 0 130 65">
      <Path d="M0 65 C28 58 36 34 62 30 C86 26 88 6 130 8 V65 Z" fill={colors.primarySoft} />
      <Rect x="68" y="36" width="10" height="18" rx="2.5" fill={colors.chart[2]} />
      <Rect x="84" y="27" width="10" height="27" rx="2.5" fill={colors.chart[1]} />
      <Rect x="100" y="18" width="10" height="36" rx="2.5" fill={colors.primary} />
    </Svg>
  );
}
