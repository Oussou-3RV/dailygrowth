import { Calendar, ClockAlert, Target } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/badge';
import { CheckMark } from '@/components/check-mark';
import { CheckableRow } from '@/components/checkable-row';
import { EditButton } from '@/components/edit-button';
import type { Task } from '@/models';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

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
  /** Sans deuxième ligne, un retard est signalé par une icône. */
  late?: boolean;
  /** Affiche un crayon à droite de la ligne. */
  onEdit?: () => void;
};

export function TaskRow({ task, onToggle, details, late = false, onEdit }: TaskRowProps) {
  const { size, typography } = useLayout();
  const dueColor = details?.isLate ? colors.late : colors.textMuted;

  return (
    <CheckableRow
      label={[task.title, late && 'en retard', details?.dueLabel, details?.goalTitle].filter(Boolean).join(', ')}
      checked={task.isDone}
      onToggle={onToggle}
      spacious={details !== undefined}
      action={onEdit && <EditButton itemName={task.title} onPress={onEdit} />}>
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
            <Calendar size={size(13)} color={dueColor} />
            <Text style={[typography.detail, { color: dueColor }, details.isLate && styles.late]}>
              {details.dueLabel}
            </Text>
            {details.goalTitle && <Badge icon={Target} label={details.goalTitle} />}
          </View>
        )}
      </View>
      {late && <ClockAlert size={size(20)} color={colors.late} />}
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
  late: {
    fontWeight: '600',
  },
});
