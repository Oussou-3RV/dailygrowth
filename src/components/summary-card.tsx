import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type SummaryCardProps = {
  icon: LucideIcon;
  title: string;
  detail: string;
};

/** Résumé en haut d'une liste : une icône, un chiffre clé et une précision. */
export function SummaryCard({ icon: Icon, title, detail }: SummaryCardProps) {
  const { size, typography } = useLayout();
  return (
    <Card style={styles.card}>
      <View style={[styles.icon, { width: size(64), height: size(64) }]}>
        <Icon size={size(30)} color={colors.primaryDark} />
      </View>
      <View style={styles.divider} />
      <View style={styles.text}>
        <Text style={typography.section}>{title}</Text>
        <Text style={[typography.body, styles.detail]}>{detail}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 40,
    backgroundColor: colors.primarySoft,
  },
  divider: {
    width: 1,
    height: 44,
    backgroundColor: colors.track,
  },
  text: {
    flex: 1,
  },
  detail: {
    color: colors.textMuted,
  },
});
