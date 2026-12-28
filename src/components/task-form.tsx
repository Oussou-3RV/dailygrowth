import { Check } from 'lucide-react-native';
import { useRef, useState } from 'react';

import { DueDateField } from '@/components/due-date-field';
import { FormField } from '@/components/form-field';
import { GoalField } from '@/components/goal-field';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import type { TaskDraft } from '@/models';

const TITLE_MAX_LENGTH = 80;

const EMPTY_DRAFT: TaskDraft = { title: '', dueDate: null, goalId: null };

type TaskFormProps = {
  /** Valeurs de départ. Vide pour une création. */
  initialDraft?: TaskDraft;
  submitLabel: string;
  /** Indique si l'enregistrement a réussi. Sinon, le formulaire reste utilisable. */
  onSubmit: (draft: TaskDraft) => Promise<boolean>;
};

/** Champs d'une tâche, communs à la création et à la modification. */
export function TaskForm({ initialDraft = EMPTY_DRAFT, submitLabel, onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState(initialDraft.title);
  const [dueDate, setDueDate] = useState(initialDraft.dueDate);
  const [goalId, setGoalId] = useState(initialDraft.goalId);
  const [showErrors, setShowErrors] = useState(false);
  // Empêche un double appui d'enregistrer deux fois.
  const isSubmitted = useRef(false);

  const isTitleMissing = title.trim() === '';
  const titleError = showErrors && isTitleMissing ? 'Donne un titre à ta tâche.' : undefined;

  const submit = async () => {
    if (isTitleMissing) {
      setShowErrors(true);
      return;
    }
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    isSubmitted.current = await onSubmit({ title: title.trim(), dueDate, goalId });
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

      <GoalField
        value={goalId}
        onChange={setGoalId}
        initialGoalId={initialDraft.goalId}
      />

      <PrimaryButton label={submitLabel} icon={Check} onPress={submit} />
    </>
  );
}
