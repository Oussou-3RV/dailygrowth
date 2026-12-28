import { Check } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { Keyboard } from 'react-native';

import { FilterChips } from '@/components/filter-chips';
import { FormField } from '@/components/form-field';
import { GoalField } from '@/components/goal-field';
import { IconPicker } from '@/components/icon-picker';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import { WeekDaysPicker } from '@/components/week-days-picker';
import type { Frequency, HabitDraft, IconName, WeekDay } from '@/models';
import { createWeekDaysFrequency } from '@/services/habits';

const NAME_MAX_LENGTH = 40;

const DURATIONS = [5, 10, 15, 20, 30, 45, 60].map((minutes) => ({
  value: String(minutes),
  label: `${minutes} min`,
}));

const FREQUENCIES: { value: Frequency['type']; label: string }[] = [
  { value: 'daily', label: 'Tous les jours' },
  { value: 'weekDays', label: 'Jours précis' },
  { value: 'timesPerWeek', label: 'Par semaine' },
];

/** Sept fois par semaine revient à « Tous les jours ». */
const TIMES_PER_WEEK = [1, 2, 3, 4, 5, 6].map((times) => ({
  value: String(times),
  label: `${times} fois`,
}));

const EMPTY_DRAFT: HabitDraft = {
  name: '',
  icon: 'book',
  durationMinutes: 15,
  frequency: { type: 'daily' },
  goalId: null,
};

type HabitFormProps = {
  /** Valeurs de départ. Vide pour une création. */
  initialDraft?: HabitDraft;
  submitLabel: string;
  /** Indique si l'enregistrement a réussi. Sinon, le formulaire reste utilisable. */
  onSubmit: (draft: HabitDraft) => Promise<boolean>;
};

/** Champs d'une habitude, communs à la création et à la modification. */
export function HabitForm({ initialDraft = EMPTY_DRAFT, submitLabel, onSubmit }: HabitFormProps) {
  const { frequency } = initialDraft;
  const [name, setName] = useState(initialDraft.name);
  const [icon, setIcon] = useState<IconName>(initialDraft.icon);
  const [durationMinutes, setDurationMinutes] = useState(initialDraft.durationMinutes);
  const [frequencyType, setFrequencyType] = useState<Frequency['type']>(frequency.type);
  // Gardés même si l'on change de type : on les retrouve en revenant en arrière.
  const [days, setDays] = useState<WeekDay[]>(
    frequency.type === 'weekDays' ? frequency.days : [],
  );
  const [times, setTimes] = useState(frequency.type === 'timesPerWeek' ? frequency.times : 3);
  const [goalId, setGoalId] = useState(initialDraft.goalId);
  const [showErrors, setShowErrors] = useState(false);
  // Empêche un double appui d'enregistrer deux fois.
  const isSubmitted = useRef(false);

  const isNameMissing = name.trim() === '';
  const areDaysMissing = frequencyType === 'weekDays' && days.length === 0;
  const nameError = showErrors && isNameMissing ? 'Donne un nom à ton habitude.' : undefined;
  const daysError = showErrors && areDaysMissing ? 'Choisis au moins un jour.' : undefined;

  const getFrequency = (): Frequency => {
    switch (frequencyType) {
      case 'daily':
        return { type: 'daily' };
      case 'weekDays':
        return createWeekDaysFrequency(days);
      case 'timesPerWeek':
        return { type: 'timesPerWeek', times };
    }
  };

  const selectFrequencyType = (type: Frequency['type']) => {
    Keyboard.dismiss();
    setFrequencyType(type);
  };

  const submit = async () => {
    if (isNameMissing || areDaysMissing) {
      setShowErrors(true);
      return;
    }
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    isSubmitted.current = await onSubmit({ name: name.trim(), icon, durationMinutes, frequency: getFrequency(), goalId });
  };

  return (
    <>
      <FormField label="Nom" error={nameError}>
        <TextField
          // À la création on écrit tout de suite ; à la modification on relit d'abord.
          autoFocus={initialDraft.name === ''}
          accessibilityLabel="Nom"
          placeholder="Par exemple : écrire mon journal"
          returnKeyType="done"
          maxLength={NAME_MAX_LENGTH}
          value={name}
          onChangeText={setName}
          invalid={nameError !== undefined}
        />
      </FormField>

      <FormField label="Icône">
        <IconPicker value={icon} onChange={setIcon} />
      </FormField>

      <FormField label="Durée">
        <FilterChips
          wrap
          options={DURATIONS}
          selected={String(durationMinutes)}
          onSelect={(minutes) => setDurationMinutes(Number(minutes))}
        />
      </FormField>

      <FormField label="Fréquence" error={daysError}>
        <FilterChips
          wrap
          options={FREQUENCIES}
          selected={frequencyType}
          onSelect={selectFrequencyType}
        />
        {frequencyType === 'weekDays' && <WeekDaysPicker value={days} onChange={setDays} />}
        {frequencyType === 'timesPerWeek' && (
          <FilterChips
            wrap
            options={TIMES_PER_WEEK}
            selected={String(times)}
            onSelect={(value) => setTimes(Number(value))}
          />
        )}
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
