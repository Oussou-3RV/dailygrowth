import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CalendarPicker } from '@/components/calendar-picker';
import { FilterChips } from '@/components/filter-chips';
import { addDays, addMonths, formatRelativeDay, fromDateKey, toDateKey } from '@/services/dates';
import { spacing } from '@/theme';

type DayChoice = 'yesterday' | 'dayBefore' | 'other';

type PastDayFieldProps = {
  /** Date au format AAAA-MM-JJ, toujours avant aujourd'hui. */
  value: string;
  today: Date;
  onChange: (value: string) => void;
};

/** Raccourcis pour les deux derniers jours, et calendrier du téléphone pour les autres. */
export function PastDayField({ value, today, onChange }: PastDayFieldProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const yesterday = addDays(today, -1);
  const dayBefore = addDays(today, -2);
  const isOtherDay = value !== toDateKey(yesterday) && value !== toDateKey(dayBefore);

  const getSelected = (): DayChoice => {
    if (isPickerOpen || isOtherDay) return 'other';
    return value === toDateKey(yesterday) ? 'yesterday' : 'dayBefore';
  };

  const selectChoice = (choice: DayChoice) => {
    if (choice === 'other') {
      setIsPickerOpen((isOpen) => !isOpen);
      return;
    }
    setIsPickerOpen(false);
    onChange(toDateKey(choice === 'yesterday' ? yesterday : dayBefore));
  };

  return (
    <View style={styles.field}>
      <FilterChips
        wrap
        options={[
          { value: 'yesterday', label: 'Hier' },
          { value: 'dayBefore', label: formatRelativeDay(dayBefore, today) },
          {
            value: 'other',
            label: isOtherDay ? formatRelativeDay(fromDateKey(value), today) : 'Autre…',
          },
        ]}
        selected={getSelected()}
        onSelect={selectChoice}
      />
      {isPickerOpen && (
        <CalendarPicker
          value={fromDateKey(value)}
          // Un an au plus : les dates sont affichées sans leur année.
          minimumDate={addDays(addMonths(today, -12), 1)}
          maximumDate={yesterday}
          onSelect={(date) => {
            setIsPickerOpen(false);
            onChange(toDateKey(date));
          }}
          onDismiss={() => setIsPickerOpen(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
});
