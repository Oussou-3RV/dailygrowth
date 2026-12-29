import { Trash2 } from 'lucide-react-native';
import { Alert, Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type DeleteButtonProps = {
  label: string;
  /** Question posée avant de supprimer. */
  question: string;
  /** Conséquence à connaître, en plus du caractère définitif. */
  consequence?: string;
  onConfirm: () => void;
};

/**
 * Suppression, toujours confirmée. Le bouton reste discret pour ne pas
 * concurrencer l'action principale.
 */
export function DeleteButton({ label, question, consequence, onConfirm }: DeleteButtonProps) {
  const { size, typography } = useLayout();
  const askConfirmation = () => {
    const message = ['Cette action est définitive.', consequence].filter(Boolean).join(' ');
    Alert.alert(question, message, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: onConfirm },
    ]);
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={askConfirmation}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Trash2 size={size(18)} color={colors.error} />
      <Text style={[typography.bodyStrong, styles.label]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 44,
    borderRadius: radius.md,
  },
  pressed: {
    backgroundColor: colors.neutralSoft,
  },
  label: {
    color: colors.error,
  },
});
