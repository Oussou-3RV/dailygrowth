import { Pressable, StyleSheet, View } from 'react-native';

import { ItemIcon } from '@/components/item-icon';
import type { IconName } from '@/models';
import { colors, spacing } from '@/theme';

const ICON_OPTIONS: { name: IconName; label: string }[] = [
  { name: 'book', label: 'Livre' },
  { name: 'languages', label: 'Langues' },
  { name: 'code', label: 'Code' },
  { name: 'dumbbell', label: 'Haltère' },
  { name: 'flower', label: 'Fleur' },
];

type IconPickerProps = {
  value: IconName;
  onChange: (icon: IconName) => void;
};

export function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <View style={styles.row}>
      {ICON_OPTIONS.map(({ name, label }) => {
        const isSelected = name === value;
        return (
          <Pressable
            key={name}
            accessibilityRole="button"
            accessibilityLabel={`Icône ${label}`}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onChange(name)}
            style={[styles.option, isSelected && styles.selected]}>
            <ItemIcon name={name} active={isSelected} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  option: {
    padding: 3,
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 14,
  },
  selected: {
    borderColor: colors.primary,
  },
});
