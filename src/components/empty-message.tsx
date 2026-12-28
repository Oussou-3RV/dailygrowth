import { StyleSheet, Text } from 'react-native';

import { colors, spacing, typography } from '@/theme';

type EmptyMessageProps = {
  message: string;
};

/** Affiché à la place d'une liste vide. */
export function EmptyMessage({ message }: EmptyMessageProps) {
  return <Text style={[typography.body, styles.message]}>{message}</Text>;
}

const styles = StyleSheet.create({
  message: {
    paddingVertical: spacing.lg,
    textAlign: 'center',
    color: colors.textMuted,
  },
});
