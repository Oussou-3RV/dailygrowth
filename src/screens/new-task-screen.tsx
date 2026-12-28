import { router } from 'expo-router';

import { FormScreen } from '@/components/form-screen';
import { TaskForm } from '@/components/task-form';
import type { TaskDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

export function NewTaskScreen() {
  const addTask = useGrowthStore((state) => state.addTask);

  const save = (draft: TaskDraft) => {
    addTask(draft);
    router.back();
  };

  return (
    <FormScreen title="Nouvelle tâche" onCancel={() => router.back()}>
      <TaskForm submitLabel="Ajouter la tâche" onSubmit={save} />
    </FormScreen>
  );
}
