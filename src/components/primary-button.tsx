import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

type PrimaryButtonProps = {
  label: string;
  icon: LucideIcon;
  onPress: () => void;
};

/** Action principale d'un écran. */
export function PrimaryButton({ label, icon: Icon, onPress }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Icon size={22} color={colors.surface} />
      <Text style={[typography.section, styles.label]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 46,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  pressed: {
    backgroundColor: colors.primaryDark,
  },
  label: {
    color: colors.surface,
  },
});
