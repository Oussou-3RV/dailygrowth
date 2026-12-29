import { useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { colors, radius } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type TextFieldProps = Omit<TextInputProps, 'style' | 'onFocus' | 'onBlur'> & {
  invalid?: boolean;
};

/** Zone de saisie. Accepte toutes les propriétés de `TextInput`. */
export function TextField({ invalid = false, ...inputProps }: TextFieldProps) {
  const { size, typography } = useLayout();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <TextInput
      placeholderTextColor={colors.textMuted}
      {...inputProps}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={[
        styles.input,
        { minHeight: size(46), fontSize: typography.body.fontSize },
        isFocused && styles.focused,
        invalid && styles.invalid,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    paddingVertical: 0,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  focused: {
    borderColor: colors.primary,
  },
  invalid: {
    borderColor: colors.error,
  },
});
