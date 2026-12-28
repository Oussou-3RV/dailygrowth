import { router } from 'expo-router';

import { FormScreen } from '@/components/form-screen';
import { GoalForm } from '@/components/goal-form';
import type { GoalDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

export function NewGoalScreen() {
  const addGoal = useGrowthStore((state) => state.addGoal);

  const save = async (draft: GoalDraft) => {
    const isSaved = await addGoal(draft);
    if (isSaved) router.back();
    return isSaved;
  };

  return (
    <FormScreen title="Nouvel objectif" onCancel={() => router.back()}>
      <GoalForm submitLabel="Ajouter l’objectif" onSubmit={save} />
    </FormScreen>
  );
}
