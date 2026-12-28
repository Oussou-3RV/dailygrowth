import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { WeekDay } from '@/models';
import { WEEK_DAYS } from '@/services/habits';
import { colors, typography } from '@/theme';

type WeekDaysPickerProps = {
  value: WeekDay[];
  onChange: (days: WeekDay[]) => void;
};

/** Sept cases indépendantes, du lundi au dimanche. */
export function WeekDaysPicker({ value, onChange }: WeekDaysPickerProps) {
  const toggleDay = (day: WeekDay) => {
    onChange(value.includes(day) ? value.filter((item) => item !== day) : [...value, day]);
  };

  return (
    <View style={styles.row}>
      {WEEK_DAYS.map(({ day, name }) => {
        const isSelected = value.includes(day);
        return (
          <Pressable
            key={day}
            accessibilityRole="checkbox"
            accessibilityLabel={name}
            accessibilityState={{ checked: isSelected }}
            hitSlop={3}
            onPress={() => toggleDay(day)}
            style={[styles.day, isSelected && styles.selected]}>
            <Text style={[typography.bodyStrong, styles.label, isSelected && styles.selectedLabel]}>
              {name.charAt(0)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  day: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  label: {
    color: colors.textMuted,
  },
  selectedLabel: {
    color: colors.surface,
  },
});
