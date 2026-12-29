import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type StatTileProps = {
  icon: LucideIcon;
  value: string;
  label: string;
};

/** Petite carte pour un chiffre clé. */
export function StatTile({ icon: Icon, value, label }: StatTileProps) {
  const { size, typography } = useLayout();
  return (
    <Card style={styles.tile}>
      {/* `accessible` regroupe les deux textes : « 71 % réussite » est lu d'un seul coup. */}
      <View accessible>
        <Icon size={size(22)} color={colors.primary} />
        <Text style={[typography.section, styles.value]}>{value}</Text>
        <Text style={typography.detail}>{label}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  value: {
    marginTop: 3,
  },
});
