import { Link, type Href } from 'expo-router';
import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type GoalLinkRowProps = {
  icon: LucideIcon;
  /** « Habitude » ou « Tâche ». */
  kind: string;
  /** Éléments associés à l'objectif : le premier est affiché, les autres sont comptés. */
  names: string[];
  href: Href;
};

export function GoalLinkRow({ icon: Icon, kind, names, href }: GoalLinkRowProps) {
  const { size, typography } = useLayout();
  if (names.length === 0) return null;
  const others = names.length > 1 ? ` (+${names.length - 1})` : '';

  return (
    <Link href={href} asChild>
      <Pressable style={styles.row}>
        <Icon size={size(15)} color={colors.primary} />
        <Text style={[typography.detail, styles.text]} numberOfLines={1}>
          <Text style={styles.kind}>{kind} : </Text>
          {names[0]}
          {others}
        </Text>
        <ChevronRight size={size(15)} color={colors.textMuted} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 25,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  text: {
    flex: 1,
    color: colors.text,
  },
  kind: {
    fontWeight: '600',
  },
});
