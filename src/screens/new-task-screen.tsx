import { router } from 'expo-router';

import { FormScreen } from '@/components/form-screen';
import { TaskForm } from '@/components/task-form';
import type { TaskDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

export function NewTaskScreen() {
  const addTask = useGrowthStore((state) => state.addTask);

  const save = async (draft: TaskDraft) => {
    const isSaved = await addTask(draft);
    if (isSaved) router.back();
    return isSaved;
  };

  return (
    <FormScreen title="Nouvelle tâche" onCancel={() => router.back()}>
      <TaskForm submitLabel="Ajouter la tâche" onSubmit={save} />
    </FormScreen>
  );
}
