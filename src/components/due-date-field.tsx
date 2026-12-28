import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Keyboard, Platform, StyleSheet, View } from 'react-native';

import { FilterChips } from '@/components/filter-chips';
import { addDays, formatRelativeDay, fromDateKey, toDateKey } from '@/services/dates';
import { colors, radius, spacing } from '@/theme';

type DateChoice = 'none' | 'today' | 'tomorrow' | 'other';

type DueDateFieldProps = {
  /** Date au format AAAA-MM-JJ, ou `null` pour « Sans date ». */
  value: string | null;
  onChange: (value: string | null) => void;
};

/** Raccourcis pour les dates courantes, et calendrier du téléphone pour les autres. */
export function DueDateField({ value, onChange }: DueDateFieldProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const today = new Date();
  const todayKey = toDateKey(today);
  const tomorrowKey = toDateKey(addDays(today, 1));
  // Une tâche en retard a une date que le calendrier n'accepte plus : il s'ouvre sur aujourd'hui.
  const isPickable = value !== null && value >= todayKey;
  const isOtherDate = value !== null && value !== todayKey && value !== tomorrowKey;

  const getSelected = (): DateChoice => {
    if (isPickerOpen || isOtherDate) return 'other';
    if (value === null) return 'none';
    return value === todayKey ? 'today' : 'tomorrow';
  };

  const selectChoice = (choice: DateChoice) => {
    Keyboard.dismiss();
    if (choice === 'other') {
      // Le calendrier d'iOS s'ouvre avec un jour déjà surligné : ce jour devient la valeur.
      // Sur Android, la fenêtre peut être annulée, donc rien ne change avant la validation.
      if (Platform.OS === 'ios' && !isPickerOpen && !isPickable) onChange(todayKey);
      setIsPickerOpen((isOpen) => !isOpen);
      return;
    }
    setIsPickerOpen(false);
    onChange({ none: null, today: todayKey, tomorrow: tomorrowKey }[choice]);
  };

  return (
    <View style={styles.field}>
      <FilterChips
        wrap
        options={[
          { value: 'none', label: 'Sans date' },
          { value: 'today', label: 'Aujourd’hui' },
          { value: 'tomorrow', label: 'Demain' },
          {
            value: 'other',
            label: isOtherDate ? formatRelativeDay(fromDateKey(value), today) : 'Autre…',
          },
        ]}
        selected={getSelected()}
        onSelect={selectChoice}
      />
      {/* iOS affiche le calendrier ici ; Android l'ouvre dans une fenêtre. */}
      {isPickerOpen && (
        <View style={styles.calendar}>
          <DateTimePicker
            mode="date"
            display="inline"
            locale="fr-FR"
            themeVariant="light"
            accentColor={colors.primary}
            value={isPickable ? fromDateKey(value) : today}
            minimumDate={today}
            style={styles.picker}
            onValueChange={(_event, date) => {
              setIsPickerOpen(false);
              onChange(toDateKey(date));
            }}
            onDismiss={() => setIsPickerOpen(false)}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  picker: {
    alignSelf: 'center',
  },
  calendar: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
});
