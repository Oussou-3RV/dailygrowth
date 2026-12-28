import { Clock } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { CheckMark } from '@/components/check-mark';
import { CheckableRow } from '@/components/checkable-row';
import { HabitIcon } from '@/components/habit-icon';
import type { Habit } from '@/models';
import { colors, spacing, typography } from '@/theme';

type HabitRowProps = {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
};

export function HabitRow({ habit, completed, onToggle }: HabitRowProps) {
  return (
    <CheckableRow
      label={`${habit.name}, ${habit.durationMinutes} minutes`}
      checked={completed}
      onToggle={onToggle}>
      <HabitIcon name={habit.icon} active={completed} />
      <View style={styles.content}>
        <Text style={typography.bodyStrong}>{habit.name}</Text>
        <View style={styles.duration}>
          <Clock size={13} color={colors.textMuted} />
          <Text style={typography.detail}>{habit.durationMinutes} min</Text>
        </View>
      </View>
      <CheckMark checked={completed} />
    </CheckableRow>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
