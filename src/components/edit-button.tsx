import { Pencil } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/theme';

type EditButtonProps = {
  /** Nom de l'élément, lu par VoiceOver et TalkBack. */
  itemName: string;
  onPress: () => void;
};

/** Crayon placé à droite d'une ligne. */
export function EditButton({ itemName, onPress }: EditButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Modifier : ${itemName}`}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Pencil size={17} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.5,
  },
});
