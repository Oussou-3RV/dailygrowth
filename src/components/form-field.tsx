import { useEffect, type ReactNode } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type FormFieldProps = {
  label: string;
  /** Message affiché sous le champ quand la valeur n'est pas valable. */
  error?: string;
  children: ReactNode;
};

/** Un champ de formulaire : son nom, sa saisie et son erreur éventuelle. */
export function FormField({ label, error, children }: FormFieldProps) {
  const { typography } = useLayout();
  useEffect(() => {
    // Le message peut apparaître loin du bouton touché : VoiceOver et TalkBack le lisent aussitôt.
    if (error) AccessibilityInfo.announceForAccessibility(error);
  }, [error]);

  return (
    <View style={styles.field}>
      <Text style={typography.bodyStrong}>{label}</Text>
      {children}
      {error && (
        <Text style={[typography.detail, styles.error]} accessibilityRole="alert">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  error: {
    fontWeight: '600',
    color: colors.error,
  },
});
