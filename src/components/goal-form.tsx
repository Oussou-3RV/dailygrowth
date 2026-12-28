import { Check } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { Keyboard } from 'react-native';

import { FilterChips } from '@/components/filter-chips';
import { FormField } from '@/components/form-field';
import { IconPicker } from '@/components/icon-picker';
import { PrimaryButton } from '@/components/primary-button';
import { TargetDateField } from '@/components/target-date-field';
import { TextField } from '@/components/text-field';
import type { GoalCategory, GoalDraft, IconName } from '@/models';
import { addMonths, toDateKey } from '@/services/dates';
import { GOAL_CATEGORIES } from '@/services/goals';

const TITLE_MAX_LENGTH = 50;
const DEFAULT_MONTHS = 3;

const CATEGORY_OPTIONS = GOAL_CATEGORIES.map((category) => ({ value: category, label: category }));

type GoalStatus = 'active' | 'completed';

const STATUS_OPTIONS: { value: GoalStatus; label: string }[] = [
  { value: 'active', label: 'En cours' },
  { value: 'completed', label: 'Terminé' },
];

type GoalFormProps = {
  /** Objectif à modifier. Absent pour une création. */
  initialDraft?: GoalDraft;
  submitLabel: string;
  /** Indique si l'enregistrement a réussi. Sinon, le formulaire reste utilisable. */
  onSubmit: (draft: GoalDraft) => Promise<boolean>;
};

/** Champs d'un objectif, communs à la création et à la modification. */
export function GoalForm({ initialDraft, submitLabel, onSubmit }: GoalFormProps) {
  const [title, setTitle] = useState(initialDraft?.title ?? '');
  const [category, setCategory] = useState<GoalCategory>(initialDraft?.category ?? 'Personnel');
  const [icon, setIcon] = useState<IconName>(initialDraft?.icon ?? 'book');
  const [targetDate, setTargetDate] = useState(
    () => initialDraft?.targetDate ?? toDateKey(addMonths(new Date(), DEFAULT_MONTHS)),
  );
  const [isCompleted, setIsCompleted] = useState(initialDraft?.isCompleted ?? false);
  const [showErrors, setShowErrors] = useState(false);
  // Empêche un double appui d'enregistrer deux fois.
  const isSubmitted = useRef(false);

  const isTitleMissing = title.trim() === '';
  const titleError = showErrors && isTitleMissing ? 'Donne un titre à ton objectif.' : undefined;

  const selectCategory = (selected: GoalCategory) => {
    Keyboard.dismiss();
    setCategory(selected);
  };

  const submit = async () => {
    if (isTitleMissing) {
      setShowErrors(true);
      return;
    }
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    isSubmitted.current = await onSubmit({ title: title.trim(), category, icon, targetDate, isCompleted });
  };

  return (
    <>
      <FormField label="Titre" error={titleError}>
        <TextField
          // À la création on écrit tout de suite ; à la modification on relit d'abord.
          autoFocus={!initialDraft}
          accessibilityLabel="Titre"
          placeholder="Par exemple : courir un semi-marathon"
          returnKeyType="done"
          maxLength={TITLE_MAX_LENGTH}
          value={title}
          onChangeText={setTitle}
          invalid={titleError !== undefined}
        />
      </FormField>

      <FormField label="Catégorie">
        <FilterChips
          wrap
          options={CATEGORY_OPTIONS}
          selected={category}
          onSelect={selectCategory}
        />
      </FormField>

      <FormField label="Icône">
        <IconPicker value={icon} onChange={setIcon} />
      </FormField>

      <FormField label="Échéance">
        <TargetDateField value={targetDate} onChange={setTargetDate} />
      </FormField>

      {/* Un nouvel objectif est forcément en cours : le statut n'apparaît qu'à la modification. */}
      {initialDraft && (
        <FormField label="Statut">
          <FilterChips
            wrap
            options={STATUS_OPTIONS}
            selected={isCompleted ? 'completed' : 'active'}
            onSelect={(status) => setIsCompleted(status === 'completed')}
          />
        </FormField>
      )}

      <PrimaryButton label={submitLabel} icon={Check} onPress={submit} />
    </>
  );
}
