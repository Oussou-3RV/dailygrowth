import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radius } from '@/theme';

/** Agrandit la zone tactile jusqu'à la moitié de l'espace entre deux lignes. */
const ROW_HIT_SLOP = { top: 3, bottom: 3 };

type CheckableRowProps = {
  /** Texte lu par VoiceOver et TalkBack. */
  label: string;
  checked: boolean;
  onToggle: () => void;
  /** Ligne plus haute, pour les écrans qui affichent plus de détails. */
  spacious?: boolean;
  children: ReactNode;
};

/** Ligne entièrement tactile qui se comporte comme une case à cocher. */
export function CheckableRow({
  label,
  checked,
  onToggle,
  spacious = false,
  children,
}: CheckableRowProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      onPress={onToggle}
      hitSlop={ROW_HIT_SLOP}
      style={({ pressed }) => [
        styles.row,
        spacious && styles.spacious,
        checked && styles.checked,
        pressed && styles.pressed,
      ]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 40,
    paddingVertical: 3,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  spacious: {
    paddingVertical: 8,
  },
  checked: {
    borderColor: colors.primaryFaint,
    backgroundColor: colors.primaryFaint,
  },
  pressed: {
    opacity: 0.7,
  },
});
