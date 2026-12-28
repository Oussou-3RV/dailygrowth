import { ClipboardCheck, Sprout, Target } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { Card } from '@/components/card';
import { EmptyMessage } from '@/components/empty-message';
import { HabitRow } from '@/components/habit-row';
import { ProgressBar } from '@/components/progress-bar';
import { ProgressRing } from '@/components/progress-ring';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { TaskRow } from '@/components/task-row';
import {
  sampleCompletedHabitIds,
  sampleFocusGoal,
  sampleGoalProgress,
  sampleHabits,
  sampleTasks,
  sampleUserName,
} from '@/data/sample-data';
import { computeDailyProgress, formatPercent } from '@/services/daily-progress';
import { formatLongDate } from '@/services/dates';
import { isDueOn } from '@/services/habits';
import { isForToday } from '@/services/tasks';
import { colors, spacing, typography } from '@/theme';

export function HomeScreen() {
  // État provisoire, propre à cet écran. Il sera partagé entre les écrans en phase 4.
  const [completedHabitIds, setCompletedHabitIds] = useState(sampleCompletedHabitIds);
  const [tasks, setTasks] = useState(sampleTasks);

  const today = new Date();
  const todayHabits = sampleHabits.filter((habit) => isDueOn(habit, today));
  const todayTasks = tasks.filter((task) => isForToday(task, today));
  const focusProgress = sampleGoalProgress[sampleFocusGoal.id] ?? 0;

  const progress = computeDailyProgress(
    todayHabits.filter((habit) => completedHabitIds.includes(habit.id)).length,
    todayHabits.length,
    todayTasks.filter((task) => task.isDone).length,
    todayTasks.length,
  );

  const toggleHabit = (habitId: string) => {
    setCompletedHabitIds((ids) =>
      ids.includes(habitId) ? ids.filter((id) => id !== habitId) : [...ids, habitId],
    );
  };

  const toggleTask = (taskId: string) => {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, isDone: !task.isDone } : task)),
    );
  };

  return (
    <Screen>
      <BrandHeader title={`Bonjour ${sampleUserName} 👋`} tagline="Chaque petit effort compte.">
        <Text style={[typography.body, styles.muted]}>{formatLongDate(today)}</Text>
      </BrandHeader>

      <Card style={styles.summary}>
        <ProgressRing ratio={progress.ratio} label={`${progress.done}/${progress.total}`} />
        <View style={styles.divider} />
        <View style={styles.summaryText}>
          <Text style={typography.section}>{formatPercent(progress.ratio)} accompli</Text>
          <Text style={[typography.body, styles.muted]}>aujourd’hui</Text>
        </View>
      </Card>

      <View style={styles.section}>
        <SectionHeader title="Habitudes du jour" icon={Sprout} href="/habits" />
        {todayHabits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            completed={completedHabitIds.includes(habit.id)}
            onToggle={() => toggleHabit(habit.id)}
          />
        ))}
        {todayHabits.length === 0 && <EmptyMessage message="Aucune habitude prévue aujourd’hui." />}
      </View>

      <View style={styles.section}>
        <SectionHeader title="Tâches du jour" icon={ClipboardCheck} href="/tasks" />
        {todayTasks.map((task) => (
          <TaskRow key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
        ))}
        {todayTasks.length === 0 && <EmptyMessage message="Aucune tâche pour aujourd’hui." />}
      </View>

      <Card style={styles.focus}>
        <View style={styles.inline}>
          <Target size={18} color={colors.primaryDark} />
          <Text style={[typography.bodyStrong, styles.green]}>Objectif en focus</Text>
        </View>
        <Text style={typography.section}>{sampleFocusGoal.title}</Text>
        <View style={styles.inline}>
          <ProgressBar
            ratio={focusProgress}
            label={`Progression : ${sampleFocusGoal.title}`}
          />
          <Text style={[typography.bodyStrong, styles.green]}>
            {formatPercent(focusProgress)}
          </Text>
        </View>
      </Card>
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
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
