import { router, type Href } from 'expo-router';
import {
  CalendarCheck,
  ChartNoAxesColumn,
  SquareCheck,
  Target,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { splitIntoRows } from '@/services/tile-rows';
import { radius, spacing, tints, type Tint } from '@/theme';
import { useLayout } from '@/theme/use-layout';

const SHORTCUTS: { href: Href; label: string; icon: LucideIcon; tint: Tint }[] = [
  { href: '/habits', label: 'Habitudes', icon: CalendarCheck, tint: 'green' },
  { href: '/goals', label: 'Objectifs', icon: Target, tint: 'peach' },
  { href: '/tasks', label: 'Tâches', icon: SquareCheck, tint: 'sky' },
  { href: '/stats', label: 'Statistiques', icon: ChartNoAxesColumn, tint: 'sun' },
];

/** Au-delà, quatre titres ne tiennent plus côte à côte : on passe à deux par rangée. */
const TWO_ROWS_FONT_SCALE = 1.2;

/** Quatre grandes icônes vers les autres sections. */
export function QuickAccess() {
  const { size, typography } = useLayout();
  const { fontScale } = useWindowDimensions();

  return (
    <View style={styles.rows}>
      {splitIntoRows(SHORTCUTS, fontScale > TWO_ROWS_FONT_SCALE ? 2 : 4).map((row) => (
        <View key={row[0].label} style={styles.row}>
          {row.map(({ href, label, icon: Icon, tint }) => (
            <Pressable
              key={label}
              accessibilityRole="link"
              accessibilityLabel={label}
              onPress={() => router.navigate(href)}
              style={({ pressed }) => [
                styles.card,
                { paddingVertical: size(8), backgroundColor: tints[tint].background },
                pressed && styles.pressed,
              ]}>
              <Icon size={size(30)} color={tints[tint].icon} />
              <Text style={[typography.detail, styles.label, { color: tints[tint].icon }]}
                numberOfLines={1}
                // Sur un écran très étroit, « Statistiques » se réduit au lieu d'être coupé.
                adjustsFontSizeToFit
                minimumFontScale={0.8}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  rows: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radius.lg,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontWeight: '600',
  },
});
