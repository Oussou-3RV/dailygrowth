import { StyleSheet, Text } from 'react-native';

import { CheckMark } from '@/components/check-mark';
import { CheckableRow } from '@/components/checkable-row';
import type { Task } from '@/models';
import { colors, typography } from '@/theme';

type TaskRowProps = {
  task: Task;
  onToggle: () => void;
};

export function TaskRow({ task, onToggle }: TaskRowProps) {
  return (
    <CheckableRow label={task.title} checked={task.isDone} onToggle={onToggle}>
      <CheckMark checked={task.isDone} />
      <Text style={[typography.body, styles.title, task.isDone && styles.done]}>{task.title}</Text>
    </CheckableRow>
  );
}

const styles = StyleSheet.create({
  title: {
    flex: 1,
  },
  done: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
});
