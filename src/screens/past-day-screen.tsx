import { router } from 'expo-router';
import { Calendar } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyMessage } from '@/components/empty-message';
import { FormScreen } from '@/components/form-screen';
import { HabitRow } from '@/components/habit-row';
import { PastDayField } from '@/components/past-day-field';
import { formatCompletedCount, getCompletedHabitIds } from '@/services/completions';
import { addDays, formatLongDate, fromDateKey, toDateKey } from '@/services/dates';
import { formatFrequency } from '@/services/habits';
import { useGrowthStore } from '@/store/growth-store';
import { spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/** Coche ou décoche les habitudes d'un jour passé. Chaque appui est enregistré aussitôt. */
export function PastDayScreen() {
  const { typography } = useLayout();
  const habits = useGrowthStore((state) => state.habits);
  const completions = useGrowthStore((state) => state.completions);
  const toggleHabit = useGrowthStore((state) => state.toggleHabit);
  const today = fromDateKey(useGrowthStore((state) => state.today));
  const [day, setDay] = useState(() => toDateKey(addDays(today, -1)));

  const completedHabitIds = getCompletedHabitIds(completions, day);

  return (
    <FormScreen title="Corriger un jour passé" closeLabel="Fermer" onCancel={() => router.back()}>
      <PastDayField value={day} today={today} onChange={setDay} />

      <View style={styles.list}>
        <View style={styles.heading}>
          <Text style={[typography.section, styles.day]} accessibilityRole="header">
            {formatLongDate(fromDateKey(day))}
          </Text>
          <Text style={typography.detail}>{formatCompletedCount(completedHabitIds.length)}</Text>
        </View>
        {habits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            completed={completedHabitIds.includes(habit.id)}
            onToggle={() => toggleHabit(habit.id, day)}
            badge={{ icon: Calendar, label: formatFrequency(habit.frequency) }}
          />
        ))}
        {habits.length === 0 && <EmptyMessage message="Aucune habitude à corriger." />}
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  day: {
    flex: 1,
  },
});
