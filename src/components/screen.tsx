import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

type ScreenProps = {
  children: ReactNode;
  /** Rapproche les blocs, pour un écran bien rempli. */
  compact?: boolean;
};

/** Cadre commun d'un écran : zone sûre, défilement et marges. */
export function Screen({ children, compact = false }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* "handled" : un toucher agit tout de suite, même si le clavier est ouvert. */}
      <ScrollView
        contentContainerStyle={[styles.content, compact && styles.compact]}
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
    gap: 12,
    paddingTop: 0,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
  },
  compact: {
    gap: spacing.sm,
  },
});
