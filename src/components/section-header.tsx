import { Link, type Href } from 'expo-router';
import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';

type SectionHeaderProps = {
  title: string;
  icon: LucideIcon;
  /** Écran ouvert par « Voir tout ». Sans lui, le lien n'apparaît pas. */
  href?: Href;
};

export function SectionHeader({ title, icon: Icon, href }: SectionHeaderProps) {
  return (
    <View style={styles.header}>
      <Icon size={20} color={colors.primary} />
      <Text style={[typography.section, styles.title]} accessibilityRole="header">
        {title}
      </Text>
      {href && (
        <Link href={href} asChild>
          <Pressable hitSlop={8} style={styles.link} accessibilityLabel={`Voir tout : ${title}`}>
            <Text style={[typography.detail, styles.linkText]}>Voir tout</Text>
            <ChevronRight size={16} color={colors.primaryDark} />
          </Pressable>
        </Link>
      )}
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
