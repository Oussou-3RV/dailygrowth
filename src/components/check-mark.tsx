import { Check } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Animated, { cubicBezier, useReducedMotion } from 'react-native-reanimated';

import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/** Dépasse légèrement la taille finale avant de se stabiliser. */
const SOFT_BOUNCE = cubicBezier(0.34, 1.56, 0.64, 1);

type CheckMarkProps = {
  checked: boolean;
};

/** Dessin d'une case à cocher. Le toucher est géré par la ligne qui la contient. */
export function CheckMark({ checked }: CheckMarkProps) {
  const { size } = useLayout();
  const reduceMotion = useReducedMotion();

  return (
    <View style={[styles.box, { width: size(22), height: size(22) }]}>
      <Animated.View
        style={[
          styles.fill,
          {
            opacity: checked ? 1 : 0,
            transform: [{ scale: checked || reduceMotion ? 1 : 0.8 }],
            transitionProperty: ['opacity', 'transform'],
            transitionDuration: 150,
            transitionTimingFunction: SOFT_BOUNCE,
          },
        ]}>
        <Check size={size(15)} strokeWidth={3} color={colors.surface} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 2,
    borderColor: colors.checkboxBorder,
    borderRadius: 7,
  },
  fill: {
    position: 'absolute',
    // Recouvre aussi la bordure grise de la case.
    top: -2,
    right: -2,
    bottom: -2,
    left: -2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
    backgroundColor: colors.primary,
  },
});
