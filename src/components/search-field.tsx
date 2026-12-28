import { Search, X } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';

type SearchFieldProps = {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  onClose: () => void;
};

export function SearchField({ value, placeholder, onChangeText, onClose }: SearchFieldProps) {
  return (
    <View style={styles.field}>
      <Search size={18} color={colors.textMuted} />
      <TextInput
        autoFocus
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel={placeholder}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fermer la recherche"
        hitSlop={12}
        onPress={onClose}>
        <X size={20} color={colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 34,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 17,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    fontSize: typography.body.fontSize,
    color: colors.text,
  },
});
