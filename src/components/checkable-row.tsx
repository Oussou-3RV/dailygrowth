import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/** Agrandit la zone tactile jusqu'à la moitié de l'espace entre deux lignes. */
const ROW_HIT_SLOP = { top: 3, bottom: 3 };

type CheckableRowProps = {
  /** Texte lu par VoiceOver et TalkBack. */
  label: string;
  checked: boolean;
  onToggle: () => void;
  /** Ligne plus haute, pour les écrans qui affichent plus de détails. */
  spacious?: boolean;
  /** Bouton à droite, indépendant de la case : VoiceOver et TalkBack l'atteignent à part. */
  action?: ReactNode;
  children: ReactNode;
};

/** Ligne qui se comporte comme une grande case à cocher, avec une action facultative à droite. */
export function CheckableRow({
  label,
  checked,
  onToggle,
  spacious = false,
  action,
  children,
}: CheckableRowProps) {
  const { size } = useLayout();

  return (
    <View style={[styles.row, checked && styles.checked]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        accessibilityLabel={label}
        onPress={onToggle}
        hitSlop={ROW_HIT_SLOP}
        style={({ pressed }) => [
          styles.checkable,
          { minHeight: size(38), paddingVertical: size(spacious ? 8 : 3) },
          pressed && styles.pressed,
        ]}>
        {children}
      </Pressable>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  checkable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  checked: {
    borderColor: colors.primaryFaint,
    backgroundColor: colors.primaryFaint,
  },
  pressed: {
    opacity: 0.7,
  },
});
