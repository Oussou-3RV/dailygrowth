import { router } from 'expo-router';
import { Calendar, Plus, Trophy } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { Card } from '@/components/card';
import { EmptyMessage } from '@/components/empty-message';
import { FilterChips } from '@/components/filter-chips';
import { GoalCard } from '@/components/goal-card';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { SummitIllustration } from '@/components/summit-illustration';
import { fromDateKey } from '@/services/dates';
import { computeGoalProgress } from '@/services/goal-progress';
import { countCloseDeadlines, filterGoals, type GoalFilter } from '@/services/goals';
import { useGrowthStore } from '@/store/growth-store';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

const FILTERS: { value: GoalFilter; label: string }[] = [
  { value: 'active', label: 'En cours' },
  { value: 'completed', label: 'Terminés' },
  { value: 'all', label: 'Tous' },
];

const EMPTY_MESSAGES: Record<GoalFilter, string> = {
  active: 'Aucun objectif en cours. Et si tu en créais un ?',
  completed: 'Tes objectifs atteints apparaîtront ici.',
  all: 'Ajoute ton premier objectif pour commencer.',
};

export function GoalsScreen() {
  const { size, typography } = useLayout();
  const goals = useGrowthStore((state) => state.goals);
  const habits = useGrowthStore((state) => state.habits);
  const tasks = useGrowthStore((state) => state.tasks);
  const completions = useGrowthStore((state) => state.completions);
  const today = fromDateKey(useGrowthStore((state) => state.today));
  const [filter, setFilter] = useState<GoalFilter>('active');

  const visibleGoals = filterGoals(goals, filter);
  const activeCount = filterGoals(goals, 'active').length;
  const closeDeadlines = countCloseDeadlines(goals, today);

  const filterOptions = FILTERS.map(({ value, label }) => ({
    value,
    label: `${label} (${filterGoals(goals, value).length})`,
  }));

  const openNewGoal = () => {
    // Au retour, le nouvel objectif doit être visible.
    setFilter('active');
    router.push('/new-goal');
  };

  return (
    <Screen>
      <BrandHeader title="Mes objectifs" tagline="Visualise ce que tu veux accomplir." />

      <PrimaryButton label="Nouvel objectif" icon={Plus} onPress={openNewGoal} />

      <View style={styles.filters}>
        <FilterChips options={filterOptions} selected={filter} onSelect={setFilter} />
      </View>

      <View style={styles.list}>
        {visibleGoals.map((goal) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            progress={computeGoalProgress(goal, habits, tasks, completions, today)}
            habits={habits.filter((habit) => habit.goalId === goal.id)}
            tasks={tasks.filter((task) => task.goalId === goal.id && !task.isDone)}
            onEdit={() =>
              router.push({ pathname: '/edit-goal/[goalId]', params: { goalId: goal.id } })
            }
          />
        ))}
        {visibleGoals.length === 0 && <EmptyMessage message={EMPTY_MESSAGES[filter]} />}
      </View>

      <Card style={styles.summary}>
        <View style={styles.summit}>
          <SummitIllustration width={size(106)} />
        </View>
        <View style={[styles.trophy, { width: size(44), height: size(44) }]}>
          <Trophy size={size(24)} color={colors.primaryDark} />
        </View>
        <View style={styles.divider} />
        <View>
          <Text style={typography.bodyStrong}>
            {activeCount} {activeCount > 1 ? 'objectifs actifs' : 'objectif actif'}
          </Text>
          <View style={styles.deadline}>
            <Calendar size={size(14)} color={colors.primaryDark} />
            <Text style={[typography.detail, styles.deadlineText]}>
              {closeDeadlines} {closeDeadlines > 1 ? 'échéances proches' : 'échéance proche'}
            </Text>
          </View>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
  },
  list: {
    gap: spacing.sm,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  summit: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
  },
  trophy: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: colors.track,
  },
  deadline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  deadlineText: {
    fontWeight: '600',
    color: colors.primaryDark,
  },
});
