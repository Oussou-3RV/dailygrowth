import { ClipboardCheck, Sprout, Target, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader } from '@/components/brand-header';
import { Card } from '@/components/card';
import { NameForm } from '@/components/name-form';
import { Screen } from '@/components/screen';
import { useGrowthStore } from '@/store/growth-store';
import { colors, radius, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

const FEATURES: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Sprout, title: 'Des habitudes', detail: 'Coche-les jour après jour.' },
  { icon: Target, title: 'Des objectifs', detail: 'Suis ta progression jusqu’à l’échéance.' },
  { icon: ClipboardCheck, title: 'Des tâches', detail: 'Note ce qu’il te reste à faire.' },
];

/** Premier lancement. La racine passe à l'Accueil dès que la réponse est enregistrée. */
export function WelcomeScreen() {
  const { size, typography } = useLayout();
  const setUserName = useGrowthStore((state) => state.setUserName);

  return (
    <Screen>
      <BrandHeader title="Bienvenue 👋" tagline="Chaque petit effort compte." />

      {/* En haut : le clavier ne doit jamais cacher le champ, même sur un petit écran. */}
      <View style={styles.form}>
        <NameForm onSubmit={setUserName} />
        <Text style={[typography.detail, styles.privacy]}>
          Tes données restent sur ton téléphone.
        </Text>
      </View>

      <Card style={styles.features}>
        {FEATURES.map(({ icon: Icon, title, detail }) => (
          <View key={title} style={styles.feature} accessible>
            <View style={[styles.icon, { width: size(40), height: size(40) }]}>
              <Icon size={size(22)} color={colors.primaryDark} />
            </View>
            <View style={styles.text}>
              <Text style={typography.bodyStrong}>{title}</Text>
              <Text style={typography.detail}>{detail}</Text>
            </View>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  features: {
    gap: spacing.md,
    // Aucune barre d'onglets ici : on s'écarte du bas de l'écran.
    marginBottom: spacing.xl,
    paddingVertical: spacing.md,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  text: {
    flex: 1,
  },
  form: {
    gap: spacing.md,
    marginVertical: spacing.sm,
  },
  privacy: {
    textAlign: 'center',
  },
});
