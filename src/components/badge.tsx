import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

export type BadgeProps = {
  label: string;
  icon: LucideIcon;
};

/** Petite pastille d'information. */
export function Badge({ label, icon: Icon }: BadgeProps) {
  const { size, typography } = useLayout();
  return (
    <View style={styles.badge}>
      <Icon size={size(13)} color={colors.primaryDark} />
      <Text style={[typography.detail, styles.label]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginLeft: spacing.sm,
    paddingVertical: 1,
    paddingHorizontal: spacing.sm,
    borderRadius: 10,
    backgroundColor: 'rgba(27, 107, 29, 0.08)',
  },
  label: {
    color: colors.text,
  },
});
