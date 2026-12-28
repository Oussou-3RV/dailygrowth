import { router } from 'expo-router';
import { useState } from 'react';

import { DeleteButton } from '@/components/delete-button';
import { EmptyMessage } from '@/components/empty-message';
import { FormScreen } from '@/components/form-screen';
import { GoalForm } from '@/components/goal-form';
import type { GoalDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

type EditGoalScreenProps = {
  goalId: string;
};

export function EditGoalScreen({ goalId }: EditGoalScreenProps) {
  const updateGoal = useGrowthStore((state) => state.updateGoal);
  const deleteGoal = useGrowthStore((state) => state.deleteGoal);
  // Lu une seule fois, à l'ouverture : après une suppression, le formulaire
  // reste ainsi affiché pendant l'animation de fermeture.
  const [goal] = useState(() =>
    useGrowthStore.getState().goals.find((item) => item.id === goalId),
  );

  const save = async (draft: GoalDraft) => {
    const isSaved = await updateGoal(goalId, draft);
    if (isSaved) router.back();
    return isSaved;
  };

  const remove = async () => {
    if (await deleteGoal(goalId)) router.back();
  };

  return (
    <FormScreen title="Modifier l’objectif" onCancel={() => router.back()}>
      {goal ? (
        <>
          <GoalForm initialDraft={goal} submitLabel="Enregistrer" onSubmit={save} />
          <DeleteButton
            label="Supprimer l’objectif"
            question="Supprimer cet objectif ?"
            consequence="Les habitudes et les tâches associées seront conservées."
            onConfirm={remove}
          />
        </>
      ) : (
        <EmptyMessage message="Cet objectif n’existe plus." />
      )}
    </FormScreen>
  );
}
