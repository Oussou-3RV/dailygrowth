import { router } from 'expo-router';
import { Sprout } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { EditButton } from '@/components/edit-button';
import { Landscape } from '@/components/landscape';
import { colors } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type HomeHeaderProps = {
  userName: string | null;
  /** Date du jour, déjà mise en forme. */
  date: string;
};

/** En-tête de l'Accueil : le logo, le prénom et la date, sans phrase en plus. Le paysage respire dessous. */
export function HomeHeader({ userName, date }: HomeHeaderProps) {
  const { size, typography, gutter } = useLayout();

  return (
    <View style={[styles.header, { paddingTop: size(12), paddingBottom: size(44) }]}>
      <View style={[styles.landscape, { right: -gutter, bottom: size(-76) }]} pointerEvents="none">
        <Landscape width={size(215)} />
      </View>
      <View style={[styles.logo, { width: size(48), height: size(48) }]}>
        <Sprout size={size(28)} color={colors.primary} />
      </View>
      <View style={styles.text}>
        <View style={styles.titleRow}>
          <Text style={[typography.title, styles.title]} accessibilityRole="header">
            {userName ? `Bonjour ${userName} 👋` : 'Bonjour 👋'}
          </Text>
          <EditButton itemName="mon prénom" onPress={() => router.push('/edit-name')} />
        </View>
        <Text style={typography.detail}>{date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  landscape: {
    position: 'absolute',
  },
  logo: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
  },
  text: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
  },
  title: {
    flexShrink: 1,
  },
});
