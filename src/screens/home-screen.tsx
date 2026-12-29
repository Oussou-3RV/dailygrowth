import { router } from 'expo-router';
import { ClipboardCheck, Sprout } from 'lucide-react-native';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { AddButton } from '@/components/add-button';
import { DayProgressCard } from '@/components/day-progress-card';
import { EmptyMessage } from '@/components/empty-message';
import { FocusGoalCard } from '@/components/focus-goal-card';
import { HabitTile } from '@/components/habit-tile';
import { HomeHeader } from '@/components/home-header';
import { QuickAccess } from '@/components/quick-access';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { StarterGuide } from '@/components/starter-guide';
import { TaskRow } from '@/components/task-row';
import { getCompletedHabitIds } from '@/services/completions';
import { computeDailyProgress } from '@/services/daily-progress';
import { formatLongDate, fromDateKey } from '@/services/dates';
import { computeGoalProgress } from '@/services/goal-progress';
import { isDueOn } from '@/services/habits';
import { isForToday, isLate } from '@/services/tasks';
import { splitIntoRows } from '@/services/tile-rows';
import { useGrowthStore } from '@/store/growth-store';
import { spacing } from '@/theme';

/** Au-delà, les noms d'habitudes ne tiennent plus dans trois tuiles côte à côte. */
const TWO_TILES_FONT_SCALE = 1.2;

export function HomeScreen() {
  const userName = useGrowthStore((state) => state.userName);
  const habits = useGrowthStore((state) => state.habits);
  const goals = useGrowthStore((state) => state.goals);
  const tasks = useGrowthStore((state) => state.tasks);
  const completions = useGrowthStore((state) => state.completions);
  const todayKey = useGrowthStore((state) => state.today);
  const toggleHabit = useGrowthStore((state) => state.toggleHabit);
  const toggleTask = useGrowthStore((state) => state.toggleTask);
  const { fontScale } = useWindowDimensions();

  const today = fromDateKey(todayKey);
  const completedHabitIds = getCompletedHabitIds(completions, todayKey);
  const todayHabits = habits.filter((habit) => isDueOn(habit, today));
  const todayTasks = tasks.filter((task) => isForToday(task, today));
  // Le premier objectif en cours. Il n'y en a pas forcément.
  const focusGoal = goals.find((goal) => !goal.isCompleted);

  const doneHabits = todayHabits.filter((habit) => completedHabitIds.includes(habit.id)).length;
  const doneTasks = todayTasks.filter((task) => task.isDone).length;
  const overall = computeDailyProgress(
    doneHabits,
    todayHabits.length,
    doneTasks,
    todayTasks.length,
  );

  const hasHabits = habits.length > 0;
  const tilesPerRow = fontScale > TWO_TILES_FONT_SCALE ? 2 : 3;

  return (
    <Screen spacious>
      <HomeHeader userName={userName} date={formatLongDate(today)} />

      {(hasHabits || overall.total > 0) && (
        <DayProgressCard
          overall={overall}
          habits={computeDailyProgress(doneHabits, todayHabits.length, 0, 0)}
          tasks={computeDailyProgress(0, 0, doneTasks, todayTasks.length)}
        />
      )}

      <QuickAccess />

      {hasHabits ? (
        <View style={styles.section}>
          <SectionHeader title="Habitudes du jour" icon={Sprout} href="/habits" />
          {splitIntoRows(todayHabits, tilesPerRow).map((row) => (
            <View key={row[0].id} style={styles.tiles}>
              {row.map((habit) => (
                <HabitTile
                  key={habit.id}
                  habit={habit}
                  completed={completedHabitIds.includes(habit.id)}
                  onToggle={() => toggleHabit(habit.id, todayKey)}
                />
              ))}
            </View>
          ))}
          {todayHabits.length === 0 && <EmptyMessage message="Rien de prévu aujourd’hui." />}
        </View>
      ) : (
        <StarterGuide hasGoals={goals.length > 0} hasTasks={tasks.length > 0} />
      )}

      {(hasHabits || tasks.length > 0) && (
        <View style={styles.section}>
          <SectionHeader
            title="Tâches du jour"
            icon={ClipboardCheck}
            href="/tasks"
            action={<AddButton label="Nouvelle tâche" onPress={() => router.push('/new-task')} />}
          />
          {todayTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              late={isLate(task, today)}
              onToggle={() => toggleTask(task.id)}
            />
          ))}
          {todayTasks.length === 0 && <EmptyMessage message="Rien à faire aujourd’hui." />}
        </View>
      )}

      {focusGoal && (
        <FocusGoalCard
          goal={focusGoal}
          progress={computeGoalProgress(focusGoal, habits, tasks, completions, today)}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 6,
  },
  tiles: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
