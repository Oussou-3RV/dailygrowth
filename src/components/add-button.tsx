import { Plus } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type AddButtonProps = {
  /** Texte lu par VoiceOver et TalkBack. */
  label: string;
  onPress: () => void;
};

/** Bouton rond « + », à côté du titre d'une section. */
export function AddButton({ label, onPress }: AddButtonProps) {
  const { size } = useLayout();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      // La zone tactile atteint 44 points sans agrandir le dessin.
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { width: size(34), height: size(34) },
        pressed && styles.pressed,
      ]}>
      <Plus size={size(22)} strokeWidth={2.5} color={colors.surface} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: colors.primary,
  },
  pressed: {
    backgroundColor: colors.primaryDark,
  },
});
