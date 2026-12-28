import Svg, { Path } from 'react-native-svg';

import { colors } from '@/theme';

type SummitIllustrationProps = {
  width: number;
};

/** Sommet décoratif avec un drapeau : l'objectif atteint. */
export function SummitIllustration({ width }: SummitIllustrationProps) {
  return (
    <Svg width={width} height={width / 2} viewBox="0 0 130 65">
      <Path d="M0 65 L28 42 Q34 38 40 42 L70 65 Z" fill="#BFE3C2" />
      <Path d="M88 65 L110 44 Q116 40 122 44 L130 50 V65 Z" fill="#BFE3C2" />
      <Path d="M36 65 L76 24 Q82 19 88 24 L126 65 Z" fill="#7FC385" />
      <Path d="M82 22 V3" stroke={colors.primaryDark} strokeWidth="2" strokeLinecap="round" />
      <Path d="M83 4 H98 L95 8.5 L98 13 H83 Z" fill={colors.primary} />
      <Path
        d="M48 8 L52 15 M36 16 L43 21 M32 28 H40"
        stroke="#8CCB82"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}
