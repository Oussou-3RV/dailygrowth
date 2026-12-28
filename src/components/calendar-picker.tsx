import DateTimePicker from '@react-native-community/datetimepicker';
import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/theme';

type CalendarPickerProps = {
  value: Date;
  minimumDate: Date;
  maximumDate?: Date;
  onSelect: (date: Date) => void;
  /** Fermeture sans choisir de date (Android). */
  onDismiss: () => void;
};

/** Calendrier du téléphone : iOS l'affiche dans la page, Android l'ouvre dans une fenêtre. */
export function CalendarPicker({
  value,
  minimumDate,
  maximumDate,
  onSelect,
  onDismiss,
}: CalendarPickerProps) {
  return (
    <View style={styles.calendar}>
      <DateTimePicker
        mode="date"
        display="inline"
        locale="fr-FR"
        themeVariant="light"
        // iOS seulement. Pour Android, la couleur se règle dans app.json.
        accentColor={colors.primary}
        value={value}
        minimumDate={minimumDate}
        maximumDate={maximumDate}
        style={styles.picker}
        onValueChange={(_event, date) => onSelect(date)}
        onDismiss={onDismiss}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  calendar: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  picker: {
    alignSelf: 'center',
  },
});
