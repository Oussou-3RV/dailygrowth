import { Sprout } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Landscape } from '@/components/landscape';
import { colors, spacing, typography } from '@/theme';

type BrandHeaderProps = {
  title: string;
  tagline: string;
  /** Contenu facultatif entre le titre et l'accroche, comme la date. */
  children?: ReactNode;
  /** Bouton facultatif à droite du titre. */
  titleAction?: ReactNode;
};

/** En-tête commun aux cinq écrans : logo, paysage, titre et accroche. */
export function BrandHeader({ title, tagline, children, titleAction }: BrandHeaderProps) {
  return (
    <View>
      <View style={styles.landscape} pointerEvents="none">
        <Landscape width={190} />
      </View>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Sprout size={22} color={colors.primary} />
        </View>
        <Text style={typography.section}>DailyGrowth</Text>
      </View>
      <View style={styles.titleRow}>
        <Text style={[typography.title, styles.title]} accessibilityRole="header">
          {title}
        </Text>
        {titleAction}
      </View>
      {children}
      <Text style={[typography.body, styles.tagline]}>{tagline}</Text>
      <View style={styles.underline} />
    </View>
  );
}

const styles = StyleSheet.create({
  landscape: {
    position: 'absolute',
    right: -spacing.md,
    bottom: -62,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  logo: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
  },
  titleRow: {
    flexDirection: 'row',
  },
  title: {
    flexShrink: 1,
  },
  tagline: {
    marginTop: spacing.xs,
    fontStyle: 'italic',
    color: colors.textMuted,
  },
  underline: {
    width: 44,
    height: 3,
    marginTop: 3,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
});
