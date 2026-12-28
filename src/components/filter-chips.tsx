import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';

type FilterChipsProps<T extends string> = {
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

/** Filtres dont un seul est actif à la fois. */
export function FilterChips<T extends string>({
  options,
  selected,
  onSelect,
}: FilterChipsProps<T>) {
  return (
    <View style={styles.row}>
      {options.map(({ value, label }) => {
        const isSelected = value === selected;
        return (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={{ top: 5, bottom: 5 }}
            onPress={() => onSelect(value)}
            style={[styles.chip, isSelected && styles.selected]}>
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
    gap: spacing.sm,
  },
  chip: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 34,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 17,
    backgroundColor: colors.surface,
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
