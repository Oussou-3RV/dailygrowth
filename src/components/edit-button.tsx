import { Pencil } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

/** Agrandit la zone tactile quand la ligne est basse. */
const HIT_SLOP = { top: 4, bottom: 4 };

type EditButtonProps = {
  /** Nom de l'élément, lu par VoiceOver et TalkBack. */
  itemName: string;
  onPress: () => void;
};

/** Crayon placé à droite d'une ligne. */
export function EditButton({ itemName, onPress }: EditButtonProps) {
  const { size } = useLayout();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Modifier : ${itemName}`}
      hitSlop={HIT_SLOP}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Pencil size={size(17)} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.5,
  },
});
