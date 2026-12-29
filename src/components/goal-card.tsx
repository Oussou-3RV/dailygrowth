import { Calendar, Sprout, Square, Tag } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { EditButton } from '@/components/edit-button';
import { GoalLinkRow } from '@/components/goal-link-row';
import { ItemIcon } from '@/components/item-icon';
import { ProgressBar } from '@/components/progress-bar';
import { TargetIllustration } from '@/components/target-illustration';
import type { Goal, Habit, Task } from '@/models';
import { formatMonthYear, fromDateKey } from '@/services/dates';
import { formatGoalProgress, NO_PROGRESS_HINT } from '@/services/goal-progress';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type GoalCardProps = {
  goal: Goal;
  /** Entre 0 et 1, ou `null` si aucune habitude ni tâche n'est associée. */
  progress: number | null;
  /** Habitudes et tâches associées à cet objectif. */
  habits: Habit[];
  tasks: Task[];
  onEdit: () => void;
};

export function GoalCard({ goal, progress, habits, tasks, onEdit }: GoalCardProps) {
  const { size, typography } = useLayout();
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <ItemIcon name={goal.icon} active />
        <View style={styles.heading}>
          <Text style={typography.bodyStrong} numberOfLines={1}>
            {goal.title}
          </Text>
          <View style={styles.details}>
            <Tag size={size(13)} color={colors.textMuted} />
            <Text style={[typography.detail, styles.category]} numberOfLines={1}>
              {goal.category}
            </Text>
            <View style={styles.separator} />
            <Calendar size={size(13)} color={colors.textMuted} />
            <Text style={typography.detail}>{formatMonthYear(fromDateKey(goal.targetDate))}</Text>
          </View>
        </View>
        <TargetIllustration size={size(36)} />
        <View style={styles.edit}>
          <EditButton itemName={goal.title} onPress={onEdit} />
        </View>
      </View>

      {progress === null ? (
        <Text style={typography.detail}>{NO_PROGRESS_HINT}</Text>
      ) : (
        <View style={styles.progress}>
          <ProgressBar ratio={progress} label={`Progression : ${goal.title}`} />
          <Text style={[typography.detail, styles.percent]}>{formatGoalProgress(progress)}</Text>
        </View>
      )}

      <View style={styles.links}>
        <GoalLinkRow
          icon={Sprout}
          kind="Habitude"
          names={habits.map((habit) => `${habit.name}, ${habit.durationMinutes} min`)}
          href="/habits"
        />
        <GoalLinkRow
          icon={Square}
          kind="Tâche"
          names={tasks.map((task) => task.title)}
          href="/tasks"
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 4,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heading: {
    flex: 1,
  },
  // Compense les marges de la carte pour aligner le crayon sur ceux des autres écrans.
  edit: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    marginHorizontal: -12,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  // Si la place manque, la catégorie est abrégée et la date reste entière.
  category: {
    flexShrink: 1,
  },
  separator: {
    width: 1,
    height: 12,
    marginHorizontal: spacing.xs,
    backgroundColor: colors.track,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  percent: {
    fontWeight: '700',
    color: colors.primaryDark,
  },
  links: {
    gap: 3,
  },
});
