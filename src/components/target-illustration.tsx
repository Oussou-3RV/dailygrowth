import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '@/theme';

type TargetIllustrationProps = {
  size: number;
};

/** Cible décorative avec sa flèche. */
export function TargetIllustration({ size }: TargetIllustrationProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle cx="21" cy="27" r="20" fill={colors.accent} />
      <Circle cx="21" cy="27" r="15" fill={colors.surface} />
      <Circle cx="21" cy="27" r="10.5" fill={colors.accent} />
      <Circle cx="21" cy="27" r="6" fill={colors.surface} />
      <Circle cx="21" cy="27" r="2.5" fill={colors.primaryDark} />
      <Path d="M21 27 L39 9" stroke={colors.primaryDark} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M37 11 L37 5 L42 1 L43 5 L47 6 L43 11 Z" fill={colors.primary} />
    </Svg>
  );
}
