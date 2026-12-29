import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type ScreenProps = {
  children: ReactNode;
  /** Écarte les blocs, pour un écran qui défile de toute façon. */
  spacious?: boolean;
};

/** Cadre commun d'un écran : zone sûre, défilement et marges. */
export function Screen({ children, spacious = false }: ScreenProps) {
  const { gutter, gap } = useLayout();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* "handled" : un toucher agit tout de suite, même si le clavier est ouvert. */}
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { gap: spacious ? gap + 6 : gap, paddingHorizontal: gutter },
          spacious && styles.spacious,
        ]}
        keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingBottom: spacing.xs,
  },
  // En fin de défilement, le dernier bloc ne colle pas à la barre d'onglets.
  spacious: {
    paddingBottom: spacing.lg,
  },
});
