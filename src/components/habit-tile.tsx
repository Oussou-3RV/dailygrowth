import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ITEM_ICONS } from '@/components/item-icon';
import { ProgressRing } from '@/components/progress-ring';
import type { Habit } from '@/models';
import { colors, radius, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type HabitTileProps = {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
};

/** Habitude du jour sous forme de grande icône. Toute la tuile sert de case à cocher. */
export function HabitTile({ habit, completed, onToggle }: HabitTileProps) {
  const { size, typography } = useLayout();
  const Icon = ITEM_ICONS[habit.icon];

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: completed }}
      accessibilityLabel={`${habit.name}, ${habit.durationMinutes} minutes`}
      onPress={onToggle}
      style={({ pressed }) => [
        styles.tile,
        { paddingVertical: size(6) },
        completed && styles.completedTile,
        pressed && styles.pressed,
      ]}>
      <View>
        <ProgressRing ratio={completed ? 1 : 0} diameter={size(58)} stroke={size(4)}>
          <View
            style={[
              styles.icon,
              { width: size(44), height: size(44) },
              completed && styles.completedIcon,
            ]}>
            <Icon size={size(25)} color={completed ? colors.surface : colors.primaryDark} />
          </View>
        </ProgressRing>
        {/* La couleur ne suffit pas à tout le monde : la coche confirme. */}
        {completed && (
          <View style={[styles.badge, { width: size(22), height: size(22) }]}>
            <Check size={size(13)} strokeWidth={3.5} color={colors.surface} />
          </View>
        )}
      </View>
      {/* Au-delà, un nom long comme « Programmation » serait coupé en deux. */}
      <Text
        style={[typography.detail, styles.name]}
        numberOfLines={2}
        maxFontSizeMultiplier={1.6}>
        {habit.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  completedTile: {
    borderColor: colors.primarySoft,
    backgroundColor: colors.primaryFaint,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    backgroundColor: colors.primaryFaint,
  },
  completedIcon: {
    backgroundColor: colors.primary,
  },
  badge: {
    position: 'absolute',
    right: -4,
    bottom: -2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primaryFaint,
    borderRadius: 15,
    backgroundColor: colors.primaryDark,
  },
  name: {
    textAlign: 'center',
    fontWeight: '600',
    color: colors.text,
  },
});
