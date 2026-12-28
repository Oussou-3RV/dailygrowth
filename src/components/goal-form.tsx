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

type GoalFormProps = {
  submitLabel: string;
  onSubmit: (draft: GoalDraft) => void;
};

export function GoalForm({ submitLabel, onSubmit }: GoalFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GoalCategory>('Personnel');
  const [icon, setIcon] = useState<IconName>('book');
  const [targetDate, setTargetDate] = useState(() =>
    toDateKey(addMonths(new Date(), DEFAULT_MONTHS)),
  );
  const [showErrors, setShowErrors] = useState(false);
  // Empêche un double appui d'enregistrer deux fois.
  const isSubmitted = useRef(false);

  const isTitleMissing = title.trim() === '';
  const titleError = showErrors && isTitleMissing ? 'Donne un titre à ton objectif.' : undefined;

  const selectCategory = (selected: GoalCategory) => {
    Keyboard.dismiss();
    setCategory(selected);
  };

  const submit = () => {
    if (isTitleMissing) {
      setShowErrors(true);
      return;
    }
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    onSubmit({ title: title.trim(), category, icon, targetDate });
  };

  return (
    <>
      <FormField label="Titre" error={titleError}>
        <TextField
          autoFocus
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

      <PrimaryButton label={submitLabel} icon={Check} onPress={submit} />
    </>
  );
}
