import { Calendar, Pencil, Target } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { CheckMark } from '@/components/check-mark';
import { CheckableRow } from '@/components/checkable-row';
import type { Task } from '@/models';
import { colors, spacing, typography } from '@/theme';

export type TaskDetails = {
  /** Date limite déjà mise en forme, par exemple « Demain ». */
  dueLabel: string;
  isLate: boolean;
  goalTitle?: string;
};

type TaskRowProps = {
  task: Task;
  onToggle: () => void;
  /** Deuxième ligne : échéance et objectif associé. */
  details?: TaskDetails;
  /** Affiche un crayon à droite de la ligne. */
  onEdit?: () => void;
};

export function TaskRow({ task, onToggle, details, onEdit }: TaskRowProps) {
  const dueColor = details?.isLate ? colors.late : colors.textMuted;

  return (
    <CheckableRow
      label={[task.title, details?.dueLabel, details?.goalTitle].filter(Boolean).join(', ')}
      checked={task.isDone}
      onToggle={onToggle}
      spacious={details !== undefined}
      action={
        onEdit && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Modifier : ${task.title}`}
            onPress={onEdit}
            style={({ pressed }) => [styles.edit, pressed && styles.pressed]}>
            <Pencil size={17} color={colors.textMuted} />
          </Pressable>
        )
      }>
      <CheckMark checked={task.isDone} />
      <View style={styles.content}>
        <Text
          style={[
            details ? typography.bodyStrong : typography.body,
            task.isDone && styles.done,
          ]}>
          {task.title}
        </Text>
        {details && (
          <View style={styles.details}>
            <Calendar size={13} color={dueColor} />
            <Text style={[typography.detail, { color: dueColor }, details.isLate && styles.late]}>
              {details.dueLabel}
            </Text>
            {details.goalTitle && <Badge icon={Target} label={details.goalTitle} />}
          </View>
        )}
      </View>
    </CheckableRow>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  done: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  details: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs,
  },
  edit: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.5,
  },
  late: {
    fontWeight: '600',
  },
});
