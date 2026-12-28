import { Trash2 } from 'lucide-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

type DeleteButtonProps = {
  label: string;
  onPress: () => void;
};

/** Suppression : discrète, pour ne pas concurrencer l'action principale. */
export function DeleteButton({ label, onPress }: DeleteButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Trash2 size={18} color={colors.error} />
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
    borderRadius: radius.md,
  },
  pressed: {
    backgroundColor: colors.neutralSoft,
  },
  label: {
    color: colors.error,
  },
});
