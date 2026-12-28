import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { colors, typography } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 64;
const STROKE = 8;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type ProgressRingProps = {
  /** Entre 0 et 1. */
  ratio: number;
  /** Texte affiché au centre, par exemple « 3/6 ». */
  label: string;
};

export function ProgressRing({ ratio, label }: ProgressRingProps) {
  const progress = useSharedValue(ratio);

  useEffect(() => {
    progress.set(
      withTiming(ratio, {
        duration: 280,
        easing: Easing.bezier(0.23, 1, 0.32, 1),
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [progress, ratio]);

  // Le cercle est un trait pointillé dont on décale le début pour en cacher une partie.
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.get()),
  }));

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE} style={styles.svg}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.track}
          strokeWidth={STROKE}
          fill="none"
        />
        {/* À zéro, l'extrémité arrondie laisserait un point vert. */}
        {ratio > 0 && (
          <AnimatedCircle
            animatedProps={animatedProps}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={colors.primary}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            fill="none"
          />
        )}
      </Svg>
      <Text style={typography.section} maxFontSizeMultiplier={1.3}>
        {label}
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
