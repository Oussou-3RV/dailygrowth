import { router } from 'expo-router';
import { ClipboardCheck, Sprout, Target } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { Card } from '@/components/card';
import { EditButton } from '@/components/edit-button';
import { EmptyMessage } from '@/components/empty-message';
import { HabitRow } from '@/components/habit-row';
import { ProgressBar } from '@/components/progress-bar';
import { ProgressRing } from '@/components/progress-ring';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { StarterGuide } from '@/components/starter-guide';
import { TaskRow } from '@/components/task-row';
import { getCompletedHabitIds } from '@/services/completions';
import { computeDailyProgress, formatPercent } from '@/services/daily-progress';
import { formatLongDate, fromDateKey } from '@/services/dates';
import {
  computeGoalProgress,
  formatGoalProgress,
  NO_PROGRESS_HINT,
} from '@/services/goal-progress';
import { isDueOn } from '@/services/habits';
import { isForToday } from '@/services/tasks';
import { useGrowthStore } from '@/store/growth-store';
import { colors, spacing, typography } from '@/theme';

export function HomeScreen() {
  const userName = useGrowthStore((state) => state.userName);
  const habits = useGrowthStore((state) => state.habits);
  const goals = useGrowthStore((state) => state.goals);
  const tasks = useGrowthStore((state) => state.tasks);
  const completions = useGrowthStore((state) => state.completions);
  const todayKey = useGrowthStore((state) => state.today);
  const toggleHabit = useGrowthStore((state) => state.toggleHabit);
  const toggleTask = useGrowthStore((state) => state.toggleTask);

  const today = fromDateKey(todayKey);
  const completedHabitIds = getCompletedHabitIds(completions, todayKey);
  const todayHabits = habits.filter((habit) => isDueOn(habit, today));
  const todayTasks = tasks.filter((task) => isForToday(task, today));
  // Le premier objectif en cours. Il n'y en a pas forcément.
  const focusGoal = goals.find((goal) => !goal.isCompleted);
  const focusProgress = focusGoal
    ? computeGoalProgress(focusGoal, habits, tasks, completions, today)
    : null;

  const progress = computeDailyProgress(
    todayHabits.filter((habit) => completedHabitIds.includes(habit.id)).length,
    todayHabits.length,
    todayTasks.filter((task) => task.isDone).length,
    todayTasks.length,
  );

  const hasHabits = habits.length > 0;

  return (
    <Screen compact>
      <BrandHeader
        title={userName ? `Bonjour ${userName} 👋` : 'Bonjour 👋'}
        tagline="Chaque petit effort compte."
        titleAction={
          <EditButton itemName="mon prénom" onPress={() => router.push('/edit-name')} />
        }>
        <Text style={[typography.body, styles.muted]}>{formatLongDate(today)}</Text>
      </BrandHeader>

      {(hasHabits || progress.total > 0) && (
        <Card style={styles.summary}>
          <ProgressRing ratio={progress.ratio} label={`${progress.done}/${progress.total}`} />
          <View style={styles.divider} />
          <View style={styles.summaryText}>
            <Text style={typography.section}>{formatPercent(progress.ratio)} accompli</Text>
            <Text style={[typography.body, styles.muted]}>aujourd’hui</Text>
          </View>
        </Card>
      )}

      {hasHabits ? (
        <View style={styles.section}>
          <SectionHeader title="Habitudes du jour" icon={Sprout} href="/habits" />
          {todayHabits.map((habit) => (
            <HabitRow
              key={habit.id}
              habit={habit}
              completed={completedHabitIds.includes(habit.id)}
              onToggle={() => toggleHabit(habit.id, todayKey)}
            />
          ))}
          {todayHabits.length === 0 && <EmptyMessage message="Aucune habitude prévue aujourd’hui." />}
        </View>
      ) : (
        <StarterGuide hasGoals={goals.length > 0} hasTasks={tasks.length > 0} />
      )}

      {(hasHabits || tasks.length > 0) && (
        <View style={styles.section}>
          <SectionHeader title="Tâches du jour" icon={ClipboardCheck} href="/tasks" />
          {todayTasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
          ))}
          {todayTasks.length === 0 && <EmptyMessage message="Aucune tâche pour aujourd’hui." />}
        </View>
      )}

      {focusGoal && (
        <Card style={styles.focus}>
          {/* Une seule ligne : l'écran doit tenir avec cinq habitudes et deux tâches. */}
          <View style={styles.inline}>
            <Target size={18} color={colors.primaryDark} />
            <Text style={[typography.bodyStrong, styles.focusTitle]} numberOfLines={1}>
              <Text style={styles.green}>En focus : </Text>
              {focusGoal.title}
            </Text>
          </View>
          {focusProgress === null ? (
            <Text style={typography.detail}>{NO_PROGRESS_HINT}</Text>
          ) : (
            <View style={styles.inline}>
              <ProgressBar ratio={focusProgress} label={`Progression : ${focusGoal.title}`} />
              <Text style={[typography.bodyStrong, styles.green]}>
                {formatGoalProgress(focusProgress)}
              </Text>
            </View>
          )}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: colors.textMuted,
  },
  green: {
    color: colors.primaryDark,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: 5,
    paddingHorizontal: spacing.lg,
  },
  divider: {
    width: 1,
    height: 44,
    backgroundColor: colors.track,
  },
  summaryText: {
    flex: 1,
  },
  section: {
    gap: 6,
  },
  focus: {
    gap: spacing.xs,
    paddingVertical: 7,
  },
  focusTitle: {
    flex: 1,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
