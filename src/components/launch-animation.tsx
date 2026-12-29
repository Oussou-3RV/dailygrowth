import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Ellipse, Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/**
 * Côté du dessin, même taille que `imageWidth` dans app.json. L'image de lancement montre la
 * graine sur sa butte, exactement comme la première image de l'animation : le relais est invisible.
 */
const CANVAS = 220;
const CENTER = CANVAS / 2;

const STEM = 'M110 186C110 164 104 150 107 130C110 112 110 96 110 78';
/** Hauteur à révéler, du haut de la tige jusqu'à la butte. */
const STEM_TOP = 74;
const STEM_HEIGHT = 112;
/** Haut de la tige, d'où partent les pétales. */
const FLOWER_Y = 76;

const PETAL_WIDTH = 26;
const PETAL_LENGTH = 46;
/** Angle final de chaque pétale, ceux de derrière en premier. Fermés, ils pointent tous vers le haut. */
const BACK_PETALS = [-180, -108, -36, 36, 108];
const FRONT_PETALS = [-144, 144, -72, 72, 0];

/** Début et durée de chaque scène, en millisecondes. */
const TIMELINE = {
  seed: { delay: 150, duration: 300 },
  stem: { delay: 300, duration: 850 },
  bud: { delay: 1100, duration: 350 },
  bloom: { delay: 1250, duration: 800 },
  name: { delay: 1750, duration: 400 },
} as const;
/** Temps laissé pour voir le logo terminé. */
const HOLD = 250;
/** Avec « Réduire les animations », le logo est fixe : il faut le temps de le lire. */
const REDUCED_MOTION_HOLD = 900;

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Ouverture d'une feuille, de 0 à 1, pendant que la tige passe de `from` à `to`. */
function openBetween(growth: number, from: number, to: number): number {
  'worklet';
  return Math.min(1, Math.max(0, (growth - from) / (to - from)));
}

type LaunchAnimationProps = {
  /** Les données sont lues et l'écran d'accueil est en place derrière l'animation. */
  isAppReady: boolean;
  onFinish: () => void;
};

/** À l'ouverture, une graine germe et devient une fleur, puis l'application apparaît. */
export function LaunchAnimation({ isAppReady, onFinish }: LaunchAnimationProps) {
  const { typography } = useLayout();
  const isMotionReduced = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isGrown, setIsGrown] = useState(false);

  // Chaque valeur va de 0 (pas commencé) à 1 (terminé).
  const seed = useSharedValue(0);
  const stem = useSharedValue(0);
  // Les feuilles suivent la tige : elles ne peuvent pas apparaître avant qu'elle les ait atteintes.
  const leftLeaf = useDerivedValue(() => openBetween(stem.get(), 0.3, 0.85));
  const rightLeaf = useDerivedValue(() => openBetween(stem.get(), 0.45, 1));
  const bud = useSharedValue(0);
  const bloom = useSharedValue(0);
  const name = useSharedValue(0);
  const exit = useSharedValue(0);

  useEffect(() => {
    // L'écran d'accueil se prépare d'abord : construit en même temps, il ferait saccader la pousse.
    if (!isVisible || !isAppReady) return;
    // Avec « Réduire les animations », chaque valeur va directement à la fin : la fleur est ouverte.
    const play = (value: SharedValue<number>, scene: keyof typeof TIMELINE, easing = EASE_OUT) => {
      const { delay, duration } = TIMELINE[scene];
      value.set(withDelay(delay, withTiming(1, { duration, easing })));
    };
    play(seed, 'seed', EASE_IN_OUT);
    play(stem, 'stem', EASE_IN_OUT);
    play(bud, 'bud');
    play(bloom, 'bloom', EASE_IN_OUT);
    name.set(
      withDelay(
        TIMELINE.name.delay,
        withTiming(1, { duration: TIMELINE.name.duration, easing: EASE_OUT }, (isFinished) => {
          if (isFinished) scheduleOnRN(setIsGrown, true);
        }),
      ),
    );
  }, [isVisible, isAppReady, seed, stem, bud, bloom, name]);

  useEffect(() => {
    if (!isGrown) return;
    // Le fondu reste, même avec « Réduire les animations » : il évite un changement brusque.
    exit.set(
      withDelay(
        isMotionReduced ? REDUCED_MOTION_HOLD : HOLD,
        withTiming(
          1,
          { duration: 350, easing: EASE_OUT, reduceMotion: ReduceMotion.Never },
          (isFinished) => {
            if (isFinished) scheduleOnRN(onFinish);
          },
        ),
        ReduceMotion.Never,
      ),
    );
  }, [isGrown, isMotionReduced, exit, onFinish]);

  const screenStyle = useAnimatedStyle(() => ({ opacity: 1 - exit.get() }));
  const plantStyle = useAnimatedStyle(() => ({
    transform: [{ scale: isMotionReduced ? 1 : 1 + 0.06 * exit.get() }],
  }));
  // La graine s'enfonce derrière la butte et s'y cache entièrement.
  const seedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: 13 * seed.get() }, { scale: 1 - 0.6 * seed.get() }],
  }));
  // Une fenêtre monte et découvre la tige, qui reste immobile grâce au déplacement inverse.
  const stemWindowStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: STEM_HEIGHT * (1 - stem.get()) }],
  }));
  const stemStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -STEM_HEIGHT * (1 - stem.get()) }],
  }));
  const leftLeafStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, leftLeaf.get() * 4),
    transform: [{ rotate: `${35 * (1 - leftLeaf.get())}deg` }, { scale: leftLeaf.get() }],
  }));
  const rightLeafStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, rightLeaf.get() * 4),
    transform: [{ rotate: `${-35 * (1 - rightLeaf.get())}deg` }, { scale: rightLeaf.get() }],
  }));
  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: bloom.get() }] }));
  const nameStyle = useAnimatedStyle(() => ({
    opacity: name.get(),
    transform: [{ translateY: 10 * (1 - name.get()) }],
  }));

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
      <Animated.View style={[styles.canvas, plantStyle]}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.seed, seedStyle]}>
          <Svg width={CANVAS} height={CANVAS}>
            <Ellipse cx={CENTER} cy={172} rx={7} ry={9.5} fill={colors.primaryDark} />
          </Svg>
        </Animated.View>
        <Animated.View style={[styles.stemWindow, stemWindowStyle]}>
          <Animated.View style={[styles.stem, stemStyle]}>
            <Svg width={CANVAS} height={CANVAS}>
              <Path
                d={STEM}
                stroke={colors.primary}
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
              />
            </Svg>
          </Animated.View>
        </Animated.View>
        <Svg width={CANVAS} height={CANVAS} style={StyleSheet.absoluteFill}>
          <Path
            d="M52 190C74 174 146 174 168 190C148 197 72 197 52 190Z"
            fill={colors.launchGround}
          />
        </Svg>

        <Animated.View style={[styles.leaf, styles.leftLeaf, leftLeafStyle]}>
          <Leaf />
        </Animated.View>
        <Animated.View style={[styles.leaf, styles.rightLeaf, rightLeafStyle]}>
          <View style={styles.mirrored}>
            <Leaf />
          </View>
        </Animated.View>

        {BACK_PETALS.map((angle) => (
          <Petal key={angle} angle={angle} color={colors.petalBack} bud={bud} bloom={bloom} />
        ))}
        {FRONT_PETALS.map((angle) => (
          <Petal key={angle} angle={angle} color={colors.petalFront} bud={bud} bloom={bloom} />
        ))}
        <Animated.View style={[styles.heart, heartStyle]} />

        <Animated.Text
          allowFontScaling={false}
          style={[typography.title, styles.name, nameStyle]}>
          DailyGrowth
        </Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

function Leaf() {
  return (
    <Svg width={52} height={42} viewBox="0 0 52 42">
      <Path d="M52 42C30 44 6 34 2 5C28 3 48 15 52 42Z" fill={colors.accent} />
      <Path
        d="M50 40C40 26 27 17 14 13"
        stroke={colors.primary}
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

type PetalProps = {
  angle: number;
  color: string;
  bud: SharedValue<number>;
  bloom: SharedValue<number>;
};

/** Fermé, le pétale est dressé avec les autres et forme un bouton. Il s'écarte jusqu'à son angle. */
function Petal({ angle, color, bud, bloom }: PetalProps) {
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, bud.get() * 3),
    transform: [
      { rotate: `${angle * (0.08 + 0.92 * bloom.get())}deg` },
      { scale: bud.get() * (0.6 + 0.4 * bloom.get()) },
    ],
  }));

  return (
    <Animated.View style={[styles.petal, style]}>
      <Svg width={PETAL_WIDTH} height={PETAL_LENGTH} viewBox="0 0 26 46">
        <Path
          d="M13 46C4 36 0 25 1 15C2 6 8 1 13 0C18 1 24 6 25 15C26 25 22 36 13 46Z"
          fill={color}
        />
      </Svg>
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
  canvas: {
    width: CANVAS,
    height: CANVAS,
  },
  seed: {
    transformOrigin: [CENTER, 172, 0],
  },
  stemWindow: {
    position: 'absolute',
    top: STEM_TOP,
    width: CANVAS,
    height: STEM_HEIGHT,
    overflow: 'hidden',
  },
  stem: {
    position: 'absolute',
    top: -STEM_TOP,
  },
  leaf: {
    position: 'absolute',
  },
  // Chaque feuille tourne et grandit depuis son point d'attache sur la tige.
  leftLeaf: {
    top: 166 - 42,
    left: 108 - 52,
    transformOrigin: 'right bottom',
  },
  rightLeaf: {
    top: 158 - 42,
    left: 106,
    transformOrigin: 'left bottom',
  },
  mirrored: {
    transform: [{ scaleX: -1 }],
  },
  petal: {
    position: 'absolute',
    top: FLOWER_Y - PETAL_LENGTH,
    left: CENTER - PETAL_WIDTH / 2,
    transformOrigin: 'center bottom',
  },
  heart: {
    position: 'absolute',
    top: FLOWER_Y - 11,
    left: CENTER - 11,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.petalHeart,
  },
  name: {
    position: 'absolute',
    top: CANVAS + 6,
    // Plus large que le dessin, pour que le nom tienne toujours sur une ligne.
    left: -40,
    right: -40,
    textAlign: 'center',
    color: colors.primaryDark,
  },
});
