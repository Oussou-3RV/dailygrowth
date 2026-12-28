import { BookOpen, CodeXml, Dumbbell, Flower2, Languages, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import type { HabitIconName } from '@/models';
import { colors } from '@/theme';

const ICONS: Record<HabitIconName, LucideIcon> = {
  book: BookOpen,
  languages: Languages,
  code: CodeXml,
  dumbbell: Dumbbell,
  flower: Flower2,
};

type HabitIconProps = {
  name: HabitIconName;
  /** Vert si l'habitude est faite, gris sinon. */
  active: boolean;
};

export function HabitIcon({ name, active }: HabitIconProps) {
  const Icon = ICONS[name];
  return (
    <View style={[styles.box, active && styles.active]}>
      <Icon size={20} color={active ? colors.primaryDark : colors.text} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.neutralSoft,
  },
  active: {
    backgroundColor: colors.primarySoft,
  },
});
