import { useState } from 'react';
import { Keyboard, Platform, StyleSheet, Text, View } from 'react-native';

import { CalendarPicker } from '@/components/calendar-picker';
import { FilterChips } from '@/components/filter-chips';
import { addDays, addMonths, formatFullDate, fromDateKey, toDateKey } from '@/services/dates';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

const OTHER_DATE = 'other';

const SHORTCUTS = [
  { months: 1, label: '1 mois' },
  { months: 3, label: '3 mois' },
  { months: 6, label: '6 mois' },
  { months: 12, label: '1 an' },
];

type TargetDateFieldProps = {
  /** Date au format AAAA-MM-JJ. */
  value: string;
  onChange: (value: string) => void;
};

/** Échéance d'un objectif : une durée à partir d'aujourd'hui, ou une date précise. */
export function TargetDateField({ value, onChange }: TargetDateFieldProps) {
  const { typography } = useLayout();
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const today = new Date();
  // La valeur de chaque choix est directement la date obtenue.
  const shortcuts = SHORTCUTS.map(({ months, label }) => ({
    value: toDateKey(addMonths(today, months)),
    label,
  }));
  // Une échéance dépassée n'est plus acceptée par le calendrier : il s'ouvre sur demain.
  const tomorrow = addDays(today, 1);
  const isPickable = value >= toDateKey(tomorrow);
  const isShortcut = shortcuts.some((shortcut) => shortcut.value === value);

  const selectChoice = (choice: string) => {
    Keyboard.dismiss();
    if (choice === OTHER_DATE) {
      // Le calendrier d'iOS s'ouvre avec un jour déjà surligné : ce jour devient la valeur.
      if (Platform.OS === 'ios' && !isPickerOpen && !isPickable) onChange(toDateKey(tomorrow));
      setIsPickerOpen((isOpen) => !isOpen);
      return;
    }
    setIsPickerOpen(false);
    onChange(choice);
  };

  return (
    <View style={styles.field}>
      <FilterChips
        wrap
        options={[...shortcuts, { value: OTHER_DATE, label: 'Autre…' }]}
        selected={isShortcut && !isPickerOpen ? value : OTHER_DATE}
        onSelect={selectChoice}
      />
      <Text style={[typography.detail, styles.date]}>
        Le {formatFullDate(fromDateKey(value))}
      </Text>
      {isPickerOpen && (
        <CalendarPicker
          value={isPickable ? fromDateKey(value) : tomorrow}
          minimumDate={tomorrow}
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
  date: {
    color: colors.textMuted,
  },
});
