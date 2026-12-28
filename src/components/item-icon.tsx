import { BookOpen, CodeXml, Dumbbell, Flower2, Languages, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import type { IconName } from '@/models';
import { colors } from '@/theme';

const ICONS: Record<IconName, LucideIcon> = {
  book: BookOpen,
  languages: Languages,
  code: CodeXml,
  dumbbell: Dumbbell,
  flower: Flower2,
};

type ItemIconProps = {
  name: IconName;
  /** Vert si l'habitude est faite, gris sinon. */
  active: boolean;
};

export function ItemIcon({ name, active }: ItemIconProps) {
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
