import { StyleSheet, Text } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type EmptyMessageProps = {
  message: string;
};

/** Affiché à la place d'une liste vide. */
export function EmptyMessage({ message }: EmptyMessageProps) {
  const { typography } = useLayout();
  return <Text style={[typography.body, styles.message]}>{message}</Text>;
}

const styles = StyleSheet.create({
  message: {
    paddingVertical: spacing.lg,
    textAlign: 'center',
    color: colors.textMuted,
  },
});
