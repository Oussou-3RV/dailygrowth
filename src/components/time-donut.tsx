import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors, typography } from '@/theme';

const SIZE = 104;
const STROKE = 16;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
/** Petit espace blanc entre deux parts. */
const GAP = 2;

type TimeDonutProps = {
  segments: { id: string; ratio: number; color: string }[];
  /** Texte affiché au centre, par exemple « 12 h ». */
  total: string;
};

/** Anneau de répartition. Les valeurs exactes sont données par la légende à côté. */
export function TimeDonut({ segments, total }: TimeDonutProps) {
  return (
    <View style={styles.container} accessible accessibilityLabel={`${total} au total`}>
      <Svg width={SIZE} height={SIZE} style={styles.svg}>
        {segments.length === 0 && (
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={colors.track}
            strokeWidth={STROKE}
            fill="none"
          />
        )}
        {segments.map(({ id, ratio, color }, index) => {
          // Une part commence là où finissent les précédentes.
          const start = segments.slice(0, index).reduce((sum, segment) => sum + segment.ratio, 0);
          const gap = segments.length > 1 ? GAP : 0;
          const length = Math.max(ratio * CIRCUMFERENCE - gap, 0);
          return (
            <Circle
              key={id}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              stroke={color}
              strokeWidth={STROKE}
              strokeDasharray={[length, CIRCUMFERENCE - length]}
              strokeDashoffset={-start * CIRCUMFERENCE}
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
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
    // Un cercle SVG commence à droite : on le fait démarrer en haut.
    transform: [{ rotate: '-90deg' }],
  },
});
