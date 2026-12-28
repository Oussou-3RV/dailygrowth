import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { colors, spacing, typography } from '@/theme';

type SummaryCardProps = {
  icon: LucideIcon;
  title: string;
  detail: string;
};

/** Résumé en haut d'une liste : une icône, un chiffre clé et une précision. */
export function SummaryCard({ icon: Icon, title, detail }: SummaryCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.icon}>
        <Icon size={30} color={colors.primaryDark} />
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
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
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
