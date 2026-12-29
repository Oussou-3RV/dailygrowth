import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type TextButtonProps = {
  label: string;
  icon: LucideIcon;
  onPress: () => void;
};

/** Action secondaire d'un écran, plus discrète que `PrimaryButton`. */
export function TextButton({ label, icon: Icon, onPress }: TextButtonProps) {
  const { size, typography } = useLayout();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Icon size={size(18)} color={colors.primaryDark} />
      <Text style={[typography.bodyStrong, styles.label]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 44,
  },
  pressed: {
    opacity: 0.5,
  },
  label: {
    color: colors.primaryDark,
  },
});
