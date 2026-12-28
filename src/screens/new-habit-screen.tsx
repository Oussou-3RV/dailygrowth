import { router } from 'expo-router';

import { FormScreen } from '@/components/form-screen';
import { HabitForm } from '@/components/habit-form';
import type { HabitDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

export function NewHabitScreen() {
  const addHabit = useGrowthStore((state) => state.addHabit);

  const save = async (draft: HabitDraft) => {
    const isSaved = await addHabit(draft);
    if (isSaved) router.back();
    return isSaved;
  };

  return (
    <FormScreen title="Nouvelle habitude" onCancel={() => router.back()}>
      <HabitForm submitLabel="Ajouter l’habitude" onSubmit={save} />
    </FormScreen>
  );
}
