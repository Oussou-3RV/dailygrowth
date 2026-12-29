import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type FormScreenProps = {
  title: string;
  onCancel: () => void;
  /** « Fermer » quand chaque changement est déjà enregistré. */
  closeLabel?: 'Annuler' | 'Fermer';
  children: ReactNode;
};

/** Cadre commun des écrans présentés par-dessus les onglets. */
export function FormScreen({
  title,
  onCancel,
  closeLabel = 'Annuler',
  children,
}: FormScreenProps) {
  const { typography, gutter } = useLayout();
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={[styles.header, { paddingHorizontal: gutter }]}>
        <Pressable accessibilityRole="button" hitSlop={12} onPress={onCancel} style={styles.side}>
          <Text style={[typography.body, styles.cancel]}>{closeLabel}</Text>
        </Pressable>
        <Text style={[typography.section, styles.title]} accessibilityRole="header">
          {title}
        </Text>
        {/* Même largeur que le bouton de gauche, pour que le titre reste centré. */}
        <View style={styles.side} />
      </View>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: gutter, paddingBottom: bottom + spacing.lg },
        ]}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  side: {
    minWidth: 64,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  cancel: {
    fontWeight: '600',
    color: colors.primaryDark,
  },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    gap: spacing.lg,
    paddingTop: spacing.sm,
  },
});
