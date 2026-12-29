import { router } from 'expo-router';
import { Calendar, CalendarCheck, Flame, History, Plus, Search } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { BadgeProps } from '@/components/badge';
import { BrandHeader } from '@/components/brand-header';
import { EmptyMessage } from '@/components/empty-message';
import { FilterChips } from '@/components/filter-chips';
import { HabitRow } from '@/components/habit-row';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { SearchField } from '@/components/search-field';
import { SummaryCard } from '@/components/summary-card';
import { TextButton } from '@/components/text-button';
import type { Habit } from '@/models';
import { formatCompletedCount, getCompletedHabitIds } from '@/services/completions';
import { fromDateKey } from '@/services/dates';
import { filterHabits, formatFrequency, type HabitFilter } from '@/services/habits';
import { computeStreak, formatStreak, type Streak } from '@/services/streaks';
import { useGrowthStore } from '@/store/growth-store';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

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
function getBadge(habit: Habit, streak: Streak): BadgeProps {
  return streak.count > 1
    ? { icon: Flame, label: `${formatStreak(streak)} de suite` }
    : { icon: Calendar, label: formatFrequency(habit.frequency) };
}

export function HabitsScreen() {
  const { size } = useLayout();
  const habits = useGrowthStore((state) => state.habits);
  const completions = useGrowthStore((state) => state.completions);
  const todayKey = useGrowthStore((state) => state.today);
  const toggleHabit = useGrowthStore((state) => state.toggleHabit);
  const [filter, setFilter] = useState<HabitFilter>('all');
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const completedHabitIds = getCompletedHabitIds(completions, todayKey);
  const today = fromDateKey(todayKey);
  const visibleHabits = filterHabits(habits, completedHabitIds, filter, search, today);

  const closeSearch = () => {
    setSearch('');
    setIsSearching(false);
  };

  const openNewHabit = () => {
    // Au retour, la nouvelle habitude doit être visible, sans filtre ni recherche.
    setFilter('all');
    closeSearch();
    router.push('/new-habit');
  };

  return (
    <Screen>
      <BrandHeader title="Mes habitudes" tagline="Construis ta régularité au quotidien." />

      <SummaryCard
        icon={CalendarCheck}
        title={`${habits.length} ${habits.length > 1 ? 'habitudes actives' : 'habitude active'}`}
        detail={`${formatCompletedCount(completedHabitIds.length)} aujourd’hui`}
      />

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
              hitSlop={5}
              onPress={() => setIsSearching(true)}
              style={[styles.searchButton, { width: size(34), height: size(34) }]}>
              <Search size={size(20)} color={colors.text} />
            </Pressable>
            <FilterChips options={FILTERS} selected={filter} onSelect={setFilter} />
          </>
        )}
      </View>

      <PrimaryButton
        label="Nouvelle habitude"
        icon={Plus}
        onPress={openNewHabit}
      />

      <View style={styles.list}>
        {visibleHabits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            completed={completedHabitIds.includes(habit.id)}
            onToggle={() => toggleHabit(habit.id, todayKey)}
            badge={getBadge(habit, computeStreak(habit, completions, today))}
            onEdit={() =>
              router.push({ pathname: '/edit-habit/[habitId]', params: { habitId: habit.id } })
            }
          />
        ))}
        {visibleHabits.length === 0 && (
          <EmptyMessage
            message={search ? `Aucun résultat pour « ${search} ».` : EMPTY_MESSAGES[filter]}
          />
        )}
      </View>

      {habits.length > 0 && (
        <TextButton
          label="Corriger un jour passé"
          icon={History}
          onPress={() => router.push('/past-day')}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchButton: {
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
