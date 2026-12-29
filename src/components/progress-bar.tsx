import { StyleSheet, View } from 'react-native';
import Animated, { cubicBezier, useReducedMotion } from 'react-native-reanimated';

import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type ProgressBarProps = {
  /** Entre 0 et 1. */
  ratio: number;
  label: string;
};

export function ProgressBar({ ratio, label }: ProgressBarProps) {
  const { size } = useLayout();
  const reduceMotion = useReducedMotion();
  const percent = Math.round(ratio * 100);

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: percent }}
      style={[styles.track, { height: size(8) }]}>
      <Animated.View
        style={[
          styles.fill,
          {
            width: `${percent}%`,
            transitionProperty: 'width',
            transitionDuration: reduceMotion ? 0 : 280,
            transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flex: 1,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: colors.track,
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
});
