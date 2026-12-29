import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { colors } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type ProgressRingProps = {
  /** Entre 0 et 1. */
  ratio: number;
  diameter: number;
  stroke: number;
  /** Contenu placé au centre : un pourcentage ou une icône. */
  children: ReactNode;
};

export function ProgressRing({ ratio, diameter, stroke, children }: ProgressRingProps) {
  const progress = useSharedValue(ratio);
  const center = diameter / 2;
  const radius = (diameter - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    progress.set(
      withTiming(ratio, {
        duration: 450,
        easing: Easing.bezier(0.23, 1, 0.32, 1),
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [progress, ratio]);

  // Le cercle est un trait pointillé dont on décale le début pour en cacher une partie.
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.get()),
  }));

  return (
    <View style={[styles.container, { width: diameter, height: diameter }]}>
      <Svg width={diameter} height={diameter} style={styles.svg}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={colors.ringTrack}
          strokeWidth={stroke}
          fill="none"
        />
        {/* À zéro, l'extrémité arrondie laisserait un point vert. */}
        {ratio > 0 && (
          <AnimatedCircle
            animatedProps={animatedProps}
            cx={center}
            cy={center}
            r={radius}
            stroke={colors.primary}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            fill="none"
          />
        )}
      </Svg>
      {children}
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
