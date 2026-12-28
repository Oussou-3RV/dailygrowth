import { router } from 'expo-router';
import { ClipboardCheck, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { EmptyMessage } from '@/components/empty-message';
import { FilterChips } from '@/components/filter-chips';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { SummaryCard } from '@/components/summary-card';
import { TaskRow } from '@/components/task-row';
import { fromDateKey } from '@/services/dates';
import {
  filterTasks,
  formatDueDate,
  isLate,
  sortTasks,
  type TaskFilter,
} from '@/services/tasks';
import { useGrowthStore } from '@/store/growth-store';
import { spacing } from '@/theme';

const FILTERS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'today', label: 'Aujourd’hui' },
  { value: 'completed', label: 'Terminées' },
];

const EMPTY_MESSAGES: Record<TaskFilter, string> = {
  all: 'Ajoute ta première tâche pour commencer.',
  today: 'Aucune tâche pour aujourd’hui.',
  completed: 'Tes tâches terminées apparaîtront ici.',
};

export function TasksScreen() {
  const tasks = useGrowthStore((state) => state.tasks);
  const goals = useGrowthStore((state) => state.goals);
  const today = fromDateKey(useGrowthStore((state) => state.today));
  const toggleTask = useGrowthStore((state) => state.toggleTask);
  const [filter, setFilter] = useState<TaskFilter>('all');

  const visibleTasks = sortTasks(filterTasks(tasks, filter, today));
  const remainingTasks = tasks.filter((task) => !task.isDone);
  const lateCount = remainingTasks.filter((task) => isLate(task, today)).length;
  // Le filtre « Aujourd’hui » inclut les retards : on les retire pour ne pas les compter deux fois.
  const todayCount = filterTasks(remainingTasks, 'today', today).length - lateCount;

  const filterOptions = FILTERS.map(({ value, label }) => ({
    value,
    label: `${label} (${filterTasks(tasks, value, today).length})`,
  }));

  const openNewTask = () => {
    // Au retour, la nouvelle tâche doit être visible, quel que soit le filtre d'avant.
    setFilter('all');
    router.push('/new-task');
  };

  return (
    <Screen>
      <BrandHeader title="Mes tâches" tagline="Avance une action à la fois." />

      <SummaryCard
        icon={ClipboardCheck}
        title={`${remainingTasks.length} ${remainingTasks.length > 1 ? 'tâches' : 'tâche'} à faire`}
        detail={`${todayCount} aujourd’hui${lateCount > 0 ? ` · ${lateCount} en retard` : ''}`}
      />

      <View style={styles.filters}>
        <FilterChips options={filterOptions} selected={filter} onSelect={setFilter} />
      </View>

      <PrimaryButton
        label="Nouvelle tâche"
        icon={Plus}
        onPress={openNewTask}
      />

      <View style={styles.list}>
        {visibleTasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggle={() => toggleTask(task.id)}
            onEdit={() =>
              router.push({ pathname: '/edit-task/[taskId]', params: { taskId: task.id } })
            }
            details={{
              dueLabel: formatDueDate(task, today),
              isLate: isLate(task, today),
              goalTitle: goals.find((goal) => goal.id === task.goalId)?.title,
            }}
          />
        ))}
        {visibleTasks.length === 0 && <EmptyMessage message={EMPTY_MESSAGES[filter]} />}
      </View>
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
});
