import { router } from 'expo-router';
import { useState } from 'react';

import { DeleteButton } from '@/components/delete-button';
import { EmptyMessage } from '@/components/empty-message';
import { FormScreen } from '@/components/form-screen';
import { HabitForm } from '@/components/habit-form';
import type { HabitDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

type EditHabitScreenProps = {
  habitId: string;
};

export function EditHabitScreen({ habitId }: EditHabitScreenProps) {
  const updateHabit = useGrowthStore((state) => state.updateHabit);
  const deleteHabit = useGrowthStore((state) => state.deleteHabit);
  // Lue une seule fois, à l'ouverture : après une suppression, le formulaire
  // reste ainsi affiché pendant l'animation de fermeture.
  const [habit] = useState(() =>
    useGrowthStore.getState().habits.find((item) => item.id === habitId),
  );

  const save = async (draft: HabitDraft) => {
    const isSaved = await updateHabit(habitId, draft);
    if (isSaved) router.back();
    return isSaved;
  };

  const remove = async () => {
    if (await deleteHabit(habitId)) router.back();
  };

  return (
    <FormScreen title="Modifier l’habitude" onCancel={() => router.back()}>
      {habit ? (
        <>
          <HabitForm initialDraft={habit} submitLabel="Enregistrer" onSubmit={save} />
          <DeleteButton
            label="Supprimer l’habitude"
            question="Supprimer cette habitude ?"
            onConfirm={remove}
          />
        </>
      ) : (
        <EmptyMessage message="Cette habitude n’existe plus." />
      )}
    </FormScreen>
  );
}
