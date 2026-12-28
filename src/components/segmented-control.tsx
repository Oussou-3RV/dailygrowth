import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

type SegmentedControlProps<T extends string> = {
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

/** Choix unique entre quelques vues de même largeur. */
export function SegmentedControl<T extends string>({
  options,
  selected,
  onSelect,
}: SegmentedControlProps<T>) {
  return (
    <View style={styles.track}>
      {options.map(({ value, label }) => {
        const isSelected = value === selected;
        return (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={{ top: 7, bottom: 7 }}
            onPress={() => onSelect(value)}
            style={({ pressed }) => [
              styles.segment,
              isSelected && styles.selected,
              pressed && !isSelected && styles.pressed,
            ]}>
            <Text style={[typography.body, styles.label, isSelected && styles.selectedLabel]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 30,
    borderRadius: 15,
  },
  selected: {
    backgroundColor: colors.primary,
  },
  pressed: {
    backgroundColor: colors.neutralSoft,
  },
  label: {
    color: colors.textMuted,
  },
  selectedLabel: {
    fontWeight: '600',
    color: colors.surface,
  },
});
