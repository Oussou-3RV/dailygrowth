import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { colors } from '@/theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Même taille que `imageWidth` dans app.json : l'image de lancement et l'animation coïncident. */
const LOGO_SIZE = 132;
/** Le logo est dessiné sur une grille de 24 ; le sol est à la hauteur 21. */
const UNIT = LOGO_SIZE / 24;
const GROUND_OFFSET = (21 - 12) * UNIT;

/** Tracés du logo, parcourus dans le sens de la pousse. Longueurs arrondies au-dessus. */
const ROOT = { d: 'M12 28V21', length: 7 };
const STEM = {
  d: 'M12 21a5 5 0 0 0 1-3c0-2-1-3-1-5a4 4 0 0 1 4-4 4 4 0 0 0 4-4V3.5a.5.5 0 0 0-.5-.5H18a4 4 0 0 0-4 4v2.536',
  length: 34,
};
const LEAF = { d: 'M12 13a5 5 0 0 1-8-4 5 5 0 0 1 8 4', length: 23 };

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

type GrowingPathProps = {
  d: string;
  length: number;
  /** De 0 (invisible) à 1 (entièrement tracé). */
  progress: SharedValue<number>;
};

/** Trait qui s'allonge depuis son point de départ. */
function GrowingPath({ d, length, progress }: GrowingPathProps) {
  // Un pointillé d'un seul trait, décalé pour le cacher. La marge cache aussi son bout arrondi.
  const hiddenOffset = length + 2;
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: hiddenOffset * (1 - progress.get()),
  }));

  return (
    <AnimatedPath
      animatedProps={animatedProps}
      d={d}
      stroke={colors.surface}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={[length, length + 4]}
      fill="none"
    />
  );
}

type LaunchAnimationProps = {
  /** L'application est prête derrière l'animation. */
  isAppReady: boolean;
  onFinish: () => void;
};

/** À l'ouverture, une graine germe sous terre et devient le logo, puis l'application apparaît. */
export function LaunchAnimation({ isAppReady, onFinish }: LaunchAnimationProps) {
  const isMotionReduced = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isGrown, setIsGrown] = useState(false);

  const soil = useSharedValue(0);
  const root = useSharedValue(0);
  const stem = useSharedValue(0);
  const leaf = useSharedValue(0);
  const exit = useSharedValue(0);

  useEffect(() => {
    if (!isVisible) return;
    // Avec « Réduire les animations », chaque valeur va directement à la fin : le logo est fixe.
    soil.set(withTiming(1, { duration: 250, easing: EASE_OUT }));
    root.set(withDelay(200, withTiming(1, { duration: 350, easing: EASE_OUT })));
    stem.set(withDelay(450, withTiming(1, { duration: 850, easing: EASE_IN_OUT })));
    leaf.set(
      withDelay(
        900,
        withTiming(1, { duration: 500, easing: EASE_OUT }, (isFinished) => {
          if (isFinished) scheduleOnRN(setIsGrown, true);
        }),
      ),
    );
  }, [isVisible, soil, root, stem, leaf]);

  useEffect(() => {
    if (!isGrown || !isAppReady) return;
    // Le fondu reste, même avec « Réduire les animations » : il évite un changement brusque.
    exit.set(
      withDelay(
        200,
        withTiming(
          1,
          { duration: 300, easing: EASE_OUT, reduceMotion: ReduceMotion.Never },
          (isFinished) => {
            if (isFinished) scheduleOnRN(onFinish);
          },
        ),
        ReduceMotion.Never,
      ),
    );
  }, [isGrown, isAppReady, exit, onFinish]);

  const screenStyle = useAnimatedStyle(() => ({ opacity: 1 - exit.get() }));
  const soilStyle = useAnimatedStyle(() => ({ opacity: soil.get() }));
  const plantStyle = useAnimatedStyle(() => ({
    transform: [{ scale: isMotionReduced ? 1 : 1 + 0.12 * exit.get() }],
  }));
  const seedProps = useAnimatedProps(() => ({ opacity: soil.get() }));

  const start = () => {
    // L'image de lancement du téléphone montre déjà ce premier instant : on peut la retirer.
    SplashScreen.hide();
    setIsVisible(true);
  };

  return (
    <Animated.View
      onLayout={start}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.screen, screenStyle]}>
      <Animated.View style={[styles.soil, soilStyle]} />
      <Animated.View style={plantStyle}>
        {/* Deux fois plus haut que le logo, pour dessiner aussi sous le sol. */}
        <Svg width={LOGO_SIZE} height={LOGO_SIZE * 2} viewBox="0 -12 24 48">
          <Path d="M5 21h14" stroke={colors.surface} strokeWidth={2} strokeLinecap="round" />
          <AnimatedCircle animatedProps={seedProps} cx={12} cy={28} r={1.8} fill={colors.surface} />
          <GrowingPath {...ROOT} progress={root} />
          <GrowingPath {...STEM} progress={stem} />
          <GrowingPath {...LEAF} progress={leaf} />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.launch,
  },
  soil: {
    position: 'absolute',
    top: '50%',
    right: 0,
    bottom: 0,
    left: 0,
    marginTop: GROUND_OFFSET,
    backgroundColor: colors.launchSoil,
  },
});
