import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/theme';

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Grande carte verte claire, pour les résumés. */
export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderColor: colors.surface,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryFaint,
    boxShadow: '0 4px 12px rgba(27, 107, 29, 0.10)',
  },
});
