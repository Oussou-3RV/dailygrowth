import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type ScreenProps = {
  children: ReactNode;
};

/** Cadre commun d'un écran : zone sûre, défilement et marges. */
export function Screen({ children }: ScreenProps) {
  const { gutter, gap } = useLayout();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* "handled" : un toucher agit tout de suite, même si le clavier est ouvert. */}
      <ScrollView
        contentContainerStyle={[styles.content, { gap, paddingHorizontal: gutter }]}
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
});
