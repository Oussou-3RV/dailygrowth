import { RotateCw } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type DatabaseErrorScreenProps = {
  onRetry: () => void;
};

/** Affiché à la place de l'application quand la base ne s'ouvre pas. */
export function DatabaseErrorScreen({ onRetry }: DatabaseErrorScreenProps) {
  const { typography } = useLayout();
  return (
    <View style={styles.screen}>
      <Text style={[typography.title, styles.text]}>Impossible d’ouvrir tes données</Text>
      <Text style={[typography.body, styles.text]}>
        Vérifie qu’il reste de la place sur ton téléphone, puis réessaie.
      </Text>
      <PrimaryButton label="Réessayer" icon={RotateCw} onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  text: {
    textAlign: 'center',
  },
});
