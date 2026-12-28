import { FilterChips } from '@/components/filter-chips';
import { FormField } from '@/components/form-field';
import { useGrowthStore } from '@/store/growth-store';

/** Les choix manipulent du texte : cette valeur représente l'absence d'objectif. */
const NO_GOAL = 'none';

type GoalFieldProps = {
  value: string | null;
  onChange: (goalId: string | null) => void;
  /** Objectif déjà associé avant la modification : il reste proposé même s'il est terminé. */
  initialGoalId?: string | null;
};

/** Choix de l'objectif associé à une habitude ou à une tâche. */
export function GoalField({ value, onChange, initialGoalId = null }: GoalFieldProps) {
  const goals = useGrowthStore((state) => state.goals);

  const options = [
    { value: NO_GOAL, label: 'Aucun' },
    ...goals
      .filter((goal) => !goal.isCompleted || goal.id === initialGoalId)
      .map((goal) => ({ value: goal.id, label: goal.title })),
  ];

  return (
    <FormField label="Objectif associé">
      <FilterChips
        wrap
        options={options}
        selected={value ?? NO_GOAL}
        onSelect={(selected) => onChange(selected === NO_GOAL ? null : selected)}
      />
    </FormField>
  );
}
