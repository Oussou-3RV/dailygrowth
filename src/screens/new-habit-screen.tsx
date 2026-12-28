import { router } from 'expo-router';

import { FormScreen } from '@/components/form-screen';
import { HabitForm } from '@/components/habit-form';
import type { HabitDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

export function NewHabitScreen() {
  const addHabit = useGrowthStore((state) => state.addHabit);

  const save = (draft: HabitDraft) => {
    addHabit(draft);
    router.back();
  };

  return (
    <FormScreen title="Nouvelle habitude" onCancel={() => router.back()}>
      <HabitForm submitLabel="Ajouter l’habitude" onSubmit={save} />
    </FormScreen>
  );
}
