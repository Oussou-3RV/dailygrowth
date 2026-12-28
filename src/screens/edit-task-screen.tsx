import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { DeleteButton } from '@/components/delete-button';
import { EmptyMessage } from '@/components/empty-message';
import { FormScreen } from '@/components/form-screen';
import { TaskForm } from '@/components/task-form';
import type { TaskDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

type EditTaskScreenProps = {
  taskId: string;
};

export function EditTaskScreen({ taskId }: EditTaskScreenProps) {
  const updateTask = useGrowthStore((state) => state.updateTask);
  const deleteTask = useGrowthStore((state) => state.deleteTask);
  // Lue une seule fois, à l'ouverture : après une suppression, le formulaire
  // reste ainsi affiché pendant l'animation de fermeture.
  const [task] = useState(() =>
    useGrowthStore.getState().tasks.find((item) => item.id === taskId),
  );

  const save = (draft: TaskDraft) => {
    updateTask(taskId, draft);
    router.back();
  };

  const confirmDelete = () => {
    Alert.alert('Supprimer cette tâche ?', 'Cette action est définitive.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          deleteTask(taskId);
          router.back();
        },
      },
    ]);
  };

  return (
    <FormScreen title="Modifier la tâche" onCancel={() => router.back()}>
      {task ? (
        <>
          <TaskForm initialDraft={task} submitLabel="Enregistrer" onSubmit={save} />
          <DeleteButton label="Supprimer la tâche" onPress={confirmDelete} />
        </>
      ) : (
        <EmptyMessage message="Cette tâche n’existe plus." />
      )}
    </FormScreen>
  );
}
