import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { useRef, useState } from 'react';

import { DueDateField } from '@/components/due-date-field';
import { FilterChips } from '@/components/filter-chips';
import { FormField } from '@/components/form-field';
import { FormScreen } from '@/components/form-screen';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import { filterGoals } from '@/services/goals';
import { useGrowthStore } from '@/store/growth-store';

const TITLE_MAX_LENGTH = 80;
/** Les filtres manipulent du texte : cette valeur représente l'absence d'objectif. */
const NO_GOAL = 'none';

export function NewTaskScreen() {
  const goals = useGrowthStore((state) => state.goals);
  const addTask = useGrowthStore((state) => state.addTask);

  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState<string | null>(null);
  const [goalId, setGoalId] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  // Empêche un double appui d'ajouter deux fois la même tâche.
  const isSaved = useRef(false);

  const isTitleMissing = title.trim() === '';
  const titleError = showErrors && isTitleMissing ? 'Donne un titre à ta tâche.' : undefined;

  const goalOptions = [
    { value: NO_GOAL, label: 'Aucun' },
    ...filterGoals(goals, 'active').map((goal) => ({ value: goal.id, label: goal.title })),
  ];

  const save = () => {
    if (isTitleMissing) {
      setShowErrors(true);
      return;
    }
    if (isSaved.current) return;
    isSaved.current = true;
    addTask({ title: title.trim(), dueDate, goalId });
    router.back();
  };

  return (
    <FormScreen title="Nouvelle tâche" onCancel={() => router.back()}>
      <FormField label="Titre" error={titleError}>
        <TextField
          autoFocus
          accessibilityLabel="Titre"
          placeholder="Par exemple : réviser le chapitre 4"
          returnKeyType="done"
          maxLength={TITLE_MAX_LENGTH}
          value={title}
          onChangeText={setTitle}
          invalid={titleError !== undefined}
        />
      </FormField>

      <FormField label="Échéance">
        <DueDateField value={dueDate} onChange={setDueDate} />
      </FormField>

      <FormField label="Objectif associé">
        <FilterChips
          wrap
          options={goalOptions}
          selected={goalId ?? NO_GOAL}
          onSelect={(value) => setGoalId(value === NO_GOAL ? null : value)}
        />
      </FormField>

      <PrimaryButton label="Ajouter la tâche" icon={Check} onPress={save} />
    </FormScreen>
  );
}
