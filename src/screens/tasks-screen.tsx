import { ClipboardCheck, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { EmptyMessage } from '@/components/empty-message';
import { FilterChips } from '@/components/filter-chips';
import { PrimaryButton } from '@/components/primary-button';
import { Screen } from '@/components/screen';
import { SummaryCard } from '@/components/summary-card';
import { TaskRow } from '@/components/task-row';
import { sampleGoals, sampleTasks } from '@/data/sample-data';
import {
  filterTasks,
  formatDueDate,
  isLate,
  sortTasks,
  type TaskFilter,
} from '@/services/tasks';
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
  // État provisoire, propre à cet écran. Il sera partagé avec l'Accueil en phase 4.
  const [tasks, setTasks] = useState(sampleTasks);
  const [filter, setFilter] = useState<TaskFilter>('all');

  const today = new Date();
  const visibleTasks = sortTasks(filterTasks(tasks, filter, today));
  const remainingTasks = tasks.filter((task) => !task.isDone);
  const lateCount = remainingTasks.filter((task) => isLate(task, today)).length;
  // Le filtre « Aujourd’hui » inclut les retards : on les retire pour ne pas les compter deux fois.
  const todayCount = filterTasks(remainingTasks, 'today', today).length - lateCount;

  const filterOptions = FILTERS.map(({ value, label }) => ({
    value,
    label: `${label} (${filterTasks(tasks, value, today).length})`,
  }));

  const toggleTask = (taskId: string) => {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, isDone: !task.isDone } : task)),
    );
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
        onPress={() => Alert.alert('Bientôt disponible', 'La création arrive en phase 4.')}
      />

      <View style={styles.list}>
        {visibleTasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggle={() => toggleTask(task.id)}
            details={{
              dueLabel: formatDueDate(task, today),
              isLate: isLate(task, today),
              goalTitle: sampleGoals.find((goal) => goal.id === task.goalId)?.title,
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
