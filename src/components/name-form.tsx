import { ArrowRight, Check } from 'lucide-react-native';
import { useRef, useState } from 'react';

import { FormField } from '@/components/form-field';
import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';

/** « Bonjour Marie-Antoinette » tient encore sur une ligne. */
const NAME_MAX_LENGTH = 16;

type NameFormProps = {
  /** Prénom actuel. Absent au premier lancement. */
  initialName?: string;
  /** Indique si l'enregistrement a réussi. Sinon, le formulaire reste utilisable. */
  onSubmit: (name: string) => Promise<boolean>;
};

/** Saisie du prénom, commune au premier lancement et à la modification. */
export function NameForm({ initialName, onSubmit }: NameFormProps) {
  const [name, setName] = useState(initialName ?? '');
  // Empêche un double appui d'enregistrer deux fois.
  const isSubmitted = useRef(false);
  const isFirstTime = initialName === undefined;

  const submit = async () => {
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    isSubmitted.current = await onSubmit(name.trim());
  };

  return (
    <>
      <FormField label="Ton prénom (facultatif)">
        <TextField
          accessibilityLabel="Ton prénom, facultatif"
          placeholder="Par exemple : Camille"
          autoCapitalize="words"
          autoComplete="given-name"
          autoCorrect={false}
          returnKeyType="done"
          maxLength={NAME_MAX_LENGTH}
          value={name}
          onChangeText={setName}
          onSubmitEditing={submit}
        />
      </FormField>
      <PrimaryButton
        label={isFirstTime ? 'Commencer' : 'Enregistrer'}
        icon={isFirstTime ? ArrowRight : Check}
        onPress={submit}
      />
    </>
  );
}
