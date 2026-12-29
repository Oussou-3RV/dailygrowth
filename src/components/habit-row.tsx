import { Clock } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Badge, type BadgeProps } from '@/components/badge';
import { CheckMark } from '@/components/check-mark';
import { CheckableRow } from '@/components/checkable-row';
import { EditButton } from '@/components/edit-button';
import { ItemIcon } from '@/components/item-icon';
import type { Habit } from '@/models';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type HabitRowProps = {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
  /** Information en plus : série en cours ou fréquence. */
  badge?: BadgeProps;
  /** Affiche un crayon à droite de la ligne. */
  onEdit?: () => void;
};

export function HabitRow({ habit, completed, onToggle, badge, onEdit }: HabitRowProps) {
  const { size, typography } = useLayout();
  return (
    <CheckableRow
      label={[habit.name, `${habit.durationMinutes} minutes`, badge?.label].filter(Boolean).join(', ')}
      checked={completed}
      onToggle={onToggle}
      spacious={badge !== undefined}
      action={onEdit && <EditButton itemName={habit.name} onPress={onEdit} />}>
      <ItemIcon name={habit.icon} active={completed} />
      <View style={styles.content}>
        <Text style={typography.bodyStrong}>{habit.name}</Text>
        <View style={styles.duration}>
          <Clock size={size(13)} color={colors.textMuted} />
          <Text style={typography.detail}>{habit.durationMinutes} min</Text>
          {badge && <Badge {...badge} />}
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
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
