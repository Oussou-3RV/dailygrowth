import { Calendar, CalendarCheck, Flame, Plus, Search } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import type { BadgeProps } from '@/components/badge';
import { BrandHeader } from '@/components/brand-header';
import { Card } from '@/components/card';
import { EmptyMessage } from '@/components/empty-message';
import { FilterChips } from '@/components/filter-chips';
import { HabitRow } from '@/components/habit-row';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { SearchField } from '@/components/search-field';
import { sampleCompletedHabitIds, sampleHabits, sampleStreaks } from '@/data/sample-data';
import type { Habit } from '@/models';
import { filterHabits, formatFrequency, type HabitFilter } from '@/services/habits';
import { colors, spacing, typography } from '@/theme';

const FILTERS: { value: HabitFilter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'today', label: 'Aujourd’hui' },
  { value: 'completed', label: 'Complétées' },
];

const EMPTY_MESSAGES: Record<HabitFilter, string> = {
  all: 'Ajoute ta première habitude pour commencer.',
  today: 'Aucune habitude prévue aujourd’hui.',
  completed: 'Aucune habitude complétée pour le moment.',
};

/** Une série en cours est plus motivante que la fréquence : elle passe en premier. */
function getBadge(habit: Habit): BadgeProps {
  const streak = sampleStreaks[habit.id] ?? 0;
  return streak > 1
    ? { icon: Flame, label: `${streak} jours de suite` }
    : { icon: Calendar, label: formatFrequency(habit.frequency) };
}

export function HabitsScreen() {
  // État provisoire, propre à cet écran. Il sera partagé avec l'Accueil en phase 4.
  const [completedIds, setCompletedIds] = useState(sampleCompletedHabitIds);
  const [filter, setFilter] = useState<HabitFilter>('all');
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const visibleHabits = filterHabits(sampleHabits, completedIds, filter, search, new Date());

  const toggleHabit = (habitId: string) => {
    setCompletedIds((ids) =>
      ids.includes(habitId) ? ids.filter((id) => id !== habitId) : [...ids, habitId],
    );
  };

  const closeSearch = () => {
    setSearch('');
    setIsSearching(false);
  };

  return (
    <Screen>
      <BrandHeader title="Mes habitudes" tagline="Construis ta régularité au quotidien." />

      <Card style={styles.summary}>
        <View style={styles.summaryIcon}>
          <CalendarCheck size={30} color={colors.primaryDark} />
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryText}>
          <Text style={typography.section}>{sampleHabits.length} habitudes actives</Text>
          <Text style={[typography.body, styles.muted]}>
            {completedIds.length} {completedIds.length > 1 ? 'complétées' : 'complétée'} aujourd’hui
          </Text>
        </View>
      </Card>

      <View style={styles.filters}>
        {isSearching ? (
          <SearchField
            value={search}
            placeholder="Rechercher une habitude"
            onChangeText={setSearch}
            onClose={closeSearch}
          />
        ) : (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Rechercher une habitude"
              hitSlop={4}
              onPress={() => setIsSearching(true)}
              style={styles.searchButton}>
              <Search size={20} color={colors.text} />
            </Pressable>
            <FilterChips options={FILTERS} selected={filter} onSelect={setFilter} />
          </>
        )}
      </View>

      <PrimaryButton
        label="Nouvelle habitude"
        icon={Plus}
        onPress={() => Alert.alert('Bientôt disponible', 'La création arrive en phase 4.')}
      />

      <View style={styles.list}>
        {visibleHabits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            completed={completedIds.includes(habit.id)}
            onToggle={() => toggleHabit(habit.id)}
            badge={getBadge(habit)}
          />
        ))}
        {visibleHabits.length === 0 && (
          <EmptyMessage
            message={search ? `Aucun résultat pour « ${search} ».` : EMPTY_MESSAGES[filter]}
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: colors.textMuted,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  summaryIcon: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
  },
  divider: {
    width: 1,
    height: 44,
    backgroundColor: colors.track,
  },
  summaryText: {
    flex: 1,
  },
  filters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  list: {
    gap: spacing.sm,
  },
});
