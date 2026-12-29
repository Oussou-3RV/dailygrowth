import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type FilterChipsProps<T extends string> = {
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
  /** Garde les choix à leur largeur, au lieu de les étirer sur toute la ligne. */
  wrap?: boolean;
};

/** Choix dont un seul est actif à la fois : filtres et formulaires. */
export function FilterChips<T extends string>({
  options,
  selected,
  onSelect,
  wrap = false,
}: FilterChipsProps<T>) {
  const { size, typography } = useLayout();
  return (
    <View style={[styles.row, wrap && styles.wrappingRow]}>
      {options.map(({ value, label }) => {
        const isSelected = value === selected;
        return (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={{ top: 5, bottom: 5 }}
            onPress={() => onSelect(value)}
            style={[
              styles.chip,
              { minHeight: size(34) },
              wrap && styles.wrappingChip,
              isSelected && styles.selected,
            ]}>
            <Text
              numberOfLines={1}
              style={[typography.body, styles.label, isSelected && styles.selectedLabel]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    // Avec un texte agrandi, les choix ne tiennent pas toujours sur une ligne.
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  wrappingRow: {
    flex: 0,
  },
  chip: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  wrappingChip: {
    flexGrow: 0,
    paddingHorizontal: 10,
  },
  selected: {
    borderColor: colors.primarySoft,
    backgroundColor: colors.primarySoft,
  },
  label: {
    color: colors.textMuted,
  },
  selectedLabel: {
    fontWeight: '600',
    color: colors.primaryDark,
  },
});
