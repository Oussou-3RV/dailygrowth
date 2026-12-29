import {
  ChartNoAxesColumn,
  ChartPie,
  Clock,
  Flame,
  Hourglass,
  MoveRight,
  Target,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { Card } from '@/components/card';
import { CompletionChart } from '@/components/completion-chart';
import { EmptyMessage } from '@/components/empty-message';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { SegmentedControl } from '@/components/segmented-control';
import { StatTile } from '@/components/stat-tile';
import { TimeDonut } from '@/components/time-donut';
import { TrendIllustration } from '@/components/trend-illustration';
import type { StatsPeriod } from '@/models';
import { formatPercent } from '@/services/daily-progress';
import { fromDateKey } from '@/services/dates';
import {
  computePeriodStats,
  computeTimeShares,
  describeTrend,
  formatDuration,
  getTrend,
  totalMinutes,
  type TrendDirection,
} from '@/services/stats';
import { computeStreak, findLongestStreak, formatStreak } from '@/services/streaks';
import { useGrowthStore } from '@/store/growth-store';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

const PERIODS: { value: StatsPeriod; label: string }[] = [
  { value: 'week', label: '7 jours' },
  { value: 'month', label: '30 jours' },
  { value: 'quarter', label: '3 mois' },
];

const TREND_ICONS: Record<TrendDirection, LucideIcon> = {
  up: TrendingUp,
  down: TrendingDown,
  stable: MoveRight,
};

/** Au-delà, trois tuiles côte à côte couperaient les mots : elles s'empilent. */
const STACKED_FONT_SCALE = 1.4;

export function StatsScreen() {
  const { size, typography } = useLayout();
  const habits = useGrowthStore((state) => state.habits);
  const completions = useGrowthStore((state) => state.completions);
  const today = fromDateKey(useGrowthStore((state) => state.today));
  const { fontScale } = useWindowDimensions();
  const [period, setPeriod] = useState<StatsPeriod>('week');

  const stats = computePeriodStats(period, habits, completions, today);
  const total = formatDuration(totalMinutes(stats.time));
  const trend = getTrend(stats.success, stats.previousSuccess);
  const TrendIcon = trend ? TREND_ICONS[trend] : Hourglass;
  // La série en cours ne dépend pas de la période choisie.
  const streak = findLongestStreak(
    habits.map((habit) => computeStreak(habit, completions, today)),
  );

  const timeShares = computeTimeShares(stats.time, colors.chart.length).map((share, index) => ({
    ...share,
    id: share.habitId ?? 'others',
    name: habits.find((habit) => habit.id === share.habitId)?.name ?? 'Autres',
    color: colors.chart[index],
  }));

  return (
    <Screen>
      <BrandHeader title="Statistiques" tagline="Observe ta progression." />

      <SegmentedControl options={PERIODS} selected={period} onSelect={setPeriod} />

      <View style={[styles.tiles, fontScale > STACKED_FONT_SCALE && styles.stackedTiles]}>
        <StatTile
          icon={Target}
          value={stats.success === null ? '–' : formatPercent(stats.success)}
          label="réussite"
        />
        <StatTile icon={Clock} value={total} label="investies" />
        <StatTile icon={Flame} value={formatStreak(streak)} label="de série" />
      </View>

      <Card style={styles.panel}>
        <SectionHeader title="Habitudes complétées" icon={ChartNoAxesColumn} />
        <CompletionChart points={stats.completion} />
      </Card>

      <Card style={styles.panel}>
        <SectionHeader title="Répartition du temps" icon={ChartPie} />
        <View style={styles.time}>
          <TimeDonut segments={timeShares} total={total} />
          <View style={styles.legend}>
            {timeShares.map(({ id, name, color, ratio, minutes }) => (
              <View key={id} style={styles.legendRow} accessible>
                <View style={[styles.dot, { backgroundColor: color }]} />
                <Text style={[typography.detail, styles.name]} numberOfLines={1}>
                  {name}
                </Text>
                <Text style={[typography.detail, styles.percent]}>{formatPercent(ratio)}</Text>
                <Text style={[typography.detail, styles.duration]}>{formatDuration(minutes)}</Text>
              </View>
            ))}
            {timeShares.length === 0 && <EmptyMessage message="Aucun temps enregistré." />}
          </View>
        </View>
      </Card>

      <Card style={styles.trend}>
        {/* Des barres qui montent contrediraient un message de baisse. */}
        {trend === 'up' && (
          <View style={styles.trendIllustration}>
            <TrendIllustration width={size(120)} />
          </View>
        )}
        <View style={styles.trendTitle}>
          <TrendIcon size={size(18)} color={colors.primaryDark} />
          <Text style={[typography.bodyStrong, styles.green]}>Tendance</Text>
        </View>
        <Text style={[typography.bodyStrong, styles.trendText]}>
          {describeTrend(trend, period)}
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tiles: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stackedTiles: {
    flexDirection: 'column',
  },
  panel: {
    gap: 2,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  legend: {
    flex: 1,
    gap: 6,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  name: {
    flex: 1,
    color: colors.text,
  },
  percent: {
    minWidth: 44,
    paddingHorizontal: 6,
    borderRadius: 9,
    overflow: 'hidden',
    textAlign: 'center',
    fontWeight: '600',
    color: colors.primaryDark,
    backgroundColor: colors.primaryFaint,
  },
  duration: {
    minWidth: 48,
    textAlign: 'right',
  },
  green: {
    color: colors.primaryDark,
  },
  trend: {
    gap: 2,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  trendIllustration: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
  },
  trendTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  trendText: {
    // Laisse la place aux barres de l'illustration.
    paddingRight: 72,
  },
});
