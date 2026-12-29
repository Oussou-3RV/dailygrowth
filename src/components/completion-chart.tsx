import { StyleSheet, Text, View } from 'react-native';
import Animated, { cubicBezier, useReducedMotion } from 'react-native-reanimated';

import type { CompletionPoint } from '@/models';
import { formatPercent } from '@/services/daily-progress';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/** Place au-dessus du plus haut trait, pour l'étiquette d'une barre à 100 %. */
const LABEL_SPACE = 16;
const GRID_STEPS = [1, 0.8, 0.6, 0.4, 0.2, 0];

/** Plus la réussite est élevée, plus le vert est foncé. */
function getBarColor(ratio: number): string {
  if (ratio >= 1) return colors.chart[0];
  if (ratio >= 0.75) return colors.chart[1];
  if (ratio >= 0.5) return colors.chart[2];
  return colors.chart[3];
}

type CompletionChartProps = {
  points: CompletionPoint[];
};

export function CompletionChart({ points }: CompletionChartProps) {
  const { size, typography } = useLayout();
  const plotHeight = size(100);
  // Les chiffres du graphique sont déjà petits : ils ne rétrécissent jamais.
  const smallText = { fontSize: Math.max(11, size(11)) };
  const reduceMotion = useReducedMotion();

  return (
    <View style={{ height: LABEL_SPACE + plotHeight + 18 }}>
      {GRID_STEPS.map((step) => (
        <View key={step} style={[styles.gridRow, { top: LABEL_SPACE + plotHeight * (1 - step) }]}>
          <Text style={[styles.gridLabel, smallText]} maxFontSizeMultiplier={1.2}>
            {formatPercent(step)}
          </Text>
          <View style={styles.gridLine} />
        </View>
      ))}

      <View style={styles.bars}>
        {points.map((point) => (
          <View
            key={point.id}
            accessible
            accessibilityLabel={`${point.name} : ${point.ratio === null ? 'aucune habitude prévue' : formatPercent(point.ratio)}`}
            style={styles.column}>
            <Text style={[styles.value, smallText]} maxFontSizeMultiplier={1.2} numberOfLines={1}>
              {point.ratio === null ? '–' : formatPercent(point.ratio)}
            </Text>
            <Animated.View
              style={[
                styles.bar,
                {
                  height: plotHeight * (point.ratio ?? 0),
                  backgroundColor: getBarColor(point.ratio ?? 0),
                  transitionProperty: ['height', 'backgroundColor'],
                  transitionDuration: reduceMotion ? 0 : 280,
                  transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
                },
              ]}
            />
            <Text style={[typography.detail, styles.axisLabel]} maxFontSizeMultiplier={1.2} numberOfLines={1}>
              {point.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gridRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    // Centre le texte sur son trait.
    transform: [{ translateY: -7 }],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 14,
  },
  gridLabel: {
    width: 38,
    lineHeight: 14,
    textAlign: 'right',
    color: colors.textMuted,
  },
  gridLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  bars: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginLeft: 46,
  },
  column: {
    flex: 1,
    alignItems: 'center',
  },
  value: {
    lineHeight: 15,
    fontWeight: '600',
    color: colors.text,
    // Cache le trait de grille qui passerait derrière le texte.
    backgroundColor: colors.surface,
  },
  bar: {
    width: '78%',
    maxWidth: 42,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  axisLabel: {
    fontSize: 12,
  },
});
