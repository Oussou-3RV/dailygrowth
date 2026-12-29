import { Sprout } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Landscape } from '@/components/landscape';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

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
  const { size, typography, gutter } = useLayout();
  return (
    <View>
      <View style={[styles.landscape, { right: -gutter }]} pointerEvents="none">
        <Landscape width={size(190)} />
      </View>
      <View style={styles.brand}>
        <View style={[styles.logo, { width: size(36), height: size(36) }]}>
          <Sprout size={size(22)} color={colors.primary} />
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
    bottom: -62,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  logo: {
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
