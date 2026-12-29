import { Link, type Href } from 'expo-router';
import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type SectionHeaderProps = {
  title: string;
  icon: LucideIcon;
  /** Écran ouvert par « Voir tout ». Sans lui, le lien n'apparaît pas. */
  href?: Href;
  /** Bouton facultatif au bout de la ligne. */
  action?: ReactNode;
};

export function SectionHeader({ title, icon: Icon, href, action }: SectionHeaderProps) {
  const { size, typography } = useLayout();
  return (
    <View style={styles.header}>
      <Icon size={size(20)} color={colors.primary} />
      <Text style={[typography.section, styles.title]} accessibilityRole="header">
        {title}
      </Text>
      {href && (
        <Link href={href} asChild>
          <Pressable hitSlop={8} style={styles.link} accessibilityLabel={`Voir tout : ${title}`}>
            <Text style={[typography.detail, styles.linkText]}>Voir tout</Text>
            <ChevronRight size={size(16)} color={colors.primaryDark} />
          </Pressable>
        </Link>
      )}
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 28,
    paddingLeft: spacing.sm,
  },
  linkText: {
    fontWeight: '600',
    color: colors.primaryDark,
  },
});
