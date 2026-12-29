import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/** Petit espace blanc entre deux parts. */
const GAP = 2;

type TimeDonutProps = {
  segments: { id: string; ratio: number; color: string }[];
  /** Texte affiché au centre, par exemple « 12 h ». */
  total: string;
};

/** Anneau de répartition. Les valeurs exactes sont données par la légende à côté. */
export function TimeDonut({ segments, total }: TimeDonutProps) {
  const { size, typography } = useLayout();
  const diameter = size(104);
  const stroke = size(16);
  const radius = (diameter - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <View
      style={[styles.container, { width: diameter, height: diameter }]}
      accessible
      accessibilityLabel={`${total} au total`}>
      <Svg width={diameter} height={diameter} style={styles.svg}>
        {segments.length === 0 && (
          <Circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={radius}
            stroke={colors.track}
            strokeWidth={stroke}
            fill="none"
          />
        )}
        {segments.map(({ id, ratio, color }, index) => {
          // Une part commence là où finissent les précédentes.
          const start = segments.slice(0, index).reduce((sum, segment) => sum + segment.ratio, 0);
          const gap = segments.length > 1 ? GAP : 0;
          const length = Math.max(ratio * circumference - gap, 0);
          return (
            <Circle
              key={id}
              cx={diameter / 2}
              cy={diameter / 2}
              r={radius}
              stroke={color}
              strokeWidth={stroke}
              strokeDasharray={[length, circumference - length]}
              strokeDashoffset={-start * circumference}
              fill="none"
            />
          );
        })}
      </Svg>
      <Text style={typography.section} maxFontSizeMultiplier={1.2}>
        {total}
      </Text>
      <Text style={typography.detail} maxFontSizeMultiplier={1.2}>
        au total
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
    // Un cercle SVG commence à droite : on le fait démarrer en haut.
    transform: [{ rotate: '-90deg' }],
  },
});
