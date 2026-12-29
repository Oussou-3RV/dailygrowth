import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type PrimaryButtonProps = {
  label: string;
  icon: LucideIcon;
  onPress: () => void;
};

/** Action principale d'un écran. */
export function PrimaryButton({ label, icon: Icon, onPress }: PrimaryButtonProps) {
  const { size, typography } = useLayout();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { minHeight: Math.max(44, size(44)) },
        pressed && styles.pressed,
      ]}>
      <Icon size={size(22)} color={colors.surface} />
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
