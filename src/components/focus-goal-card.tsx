import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { ITEM_ICONS } from '@/components/item-icon';
import { ProgressBar } from '@/components/progress-bar';
import type { Goal } from '@/models';
import { formatGoalProgress, NO_PROGRESS_HINT } from '@/services/goal-progress';
import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type FocusGoalCardProps = {
  goal: Goal;
  /** Entre 0 et 1, ou `null` si aucune habitude ni tâche n'est associée. */
  progress: number | null;
};

/** Objectif principal : son icône, son titre et sa progression. */
export function FocusGoalCard({ goal, progress }: FocusGoalCardProps) {
  const { size, typography } = useLayout();
  const Icon = ITEM_ICONS[goal.icon];

  return (
    <Card style={styles.card}>
      <View style={[styles.icon, { width: size(50), height: size(50) }]}>
        <Icon size={size(28)} color={colors.surface} />
      </View>
      <View style={styles.content}>
        <Text style={typography.bodyStrong} numberOfLines={1}>
          {goal.title}
        </Text>
        {progress === null ? (
          <Text style={typography.detail}>{NO_PROGRESS_HINT}</Text>
        ) : (
          <View style={styles.progress}>
            <ProgressBar ratio={progress} label={`Progression : ${goal.title}`} />
            <Text style={[typography.section, styles.percent]}>{formatGoalProgress(progress)}</Text>
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  percent: {
    color: colors.primaryDark,
  },
});
