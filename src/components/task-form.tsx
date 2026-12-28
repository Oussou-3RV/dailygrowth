import { Check } from 'lucide-react-native';
import { useRef, useState } from 'react';

import { DueDateField } from '@/components/due-date-field';
import { FilterChips } from '@/components/filter-chips';
import { FormField } from '@/components/form-field';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import type { TaskDraft } from '@/models';
import { useGrowthStore } from '@/store/growth-store';

const TITLE_MAX_LENGTH = 80;
/** Les choix manipulent du texte : cette valeur représente l'absence d'objectif. */
const NO_GOAL = 'none';

const EMPTY_DRAFT: TaskDraft = { title: '', dueDate: null, goalId: null };

type TaskFormProps = {
  /** Valeurs de départ. Vide pour une création. */
  initialDraft?: TaskDraft;
  submitLabel: string;
  onSubmit: (draft: TaskDraft) => void;
};

/** Champs d'une tâche, communs à la création et à la modification. */
export function TaskForm({ initialDraft = EMPTY_DRAFT, submitLabel, onSubmit }: TaskFormProps) {
  const goals = useGrowthStore((state) => state.goals);

  const [title, setTitle] = useState(initialDraft.title);
  const [dueDate, setDueDate] = useState(initialDraft.dueDate);
  const [goalId, setGoalId] = useState(initialDraft.goalId);
  const [showErrors, setShowErrors] = useState(false);
  // Empêche un double appui d'enregistrer deux fois.
  const isSubmitted = useRef(false);

  const isTitleMissing = title.trim() === '';
  const titleError = showErrors && isTitleMissing ? 'Donne un titre à ta tâche.' : undefined;

  // Un objectif terminé n'est plus proposé, sauf si la tâche y est déjà associée.
  const goalOptions = [
    { value: NO_GOAL, label: 'Aucun' },
    ...goals
      .filter((goal) => !goal.isCompleted || goal.id === initialDraft.goalId)
      .map((goal) => ({ value: goal.id, label: goal.title })),
  ];

  const submit = () => {
    if (isTitleMissing) {
      setShowErrors(true);
      return;
    }
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    onSubmit({ title: title.trim(), dueDate, goalId });
  };

  return (
    <>
      <FormField label="Titre" error={titleError}>
        <TextField
          // À la création on écrit tout de suite ; à la modification on relit d'abord.
          autoFocus={initialDraft.title === ''}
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

      <PrimaryButton label={submitLabel} icon={Check} onPress={submit} />
    </>
  );
}
