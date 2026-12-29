import { ClipboardCheck, Sprout, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { ProgressRing } from '@/components/progress-ring';
import { formatPercent, type DailyProgress } from '@/services/daily-progress';
import { colors, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type DayProgressCardProps = {
  /** Habitudes et tâches réunies : c'est le cercle. */
  overall: DailyProgress;
  habits: DailyProgress;
  tasks: DailyProgress;
};

/** L'avancement du jour en un coup d'œil : un grand cercle et deux compteurs. */
export function DayProgressCard({ overall, habits, tasks }: DayProgressCardProps) {
  const { size, typography } = useLayout();

  return (
    <Card style={styles.card}>
      <View accessible accessibilityLabel={`${formatPercent(overall.ratio)} accompli aujourd’hui`}>
        <ProgressRing ratio={overall.ratio} diameter={size(88)} stroke={size(10)}>
          {/* « 100 % » doit tenir dans le cercle. */}
          <Text
            style={[typography.title, { fontSize: size(20) }]}
            maxFontSizeMultiplier={1.1}>
            {formatPercent(overall.ratio)}
          </Text>
        </ProgressRing>
      </View>
      <View style={styles.counters}>
        <Counter icon={Sprout} progress={habits} unit="habitude" />
        <Counter icon={ClipboardCheck} progress={tasks} unit="tâche" />
      </View>
    </Card>
  );
}

type CounterProps = {
  icon: LucideIcon;
  progress: DailyProgress;
  /** Au singulier : le « s » est ajouté selon le total. */
  unit: string;
};

function Counter({ icon: Icon, progress: { done, total }, unit }: CounterProps) {
  const { size, typography } = useLayout();
  const label = total > 1 ? `${unit}s` : unit;

  return (
    <View
      style={styles.counter}
      accessible
      accessibilityLabel={total === 0 ? `0 ${label}` : `${done} ${label} sur ${total}`}>
      <View style={[styles.icon, { width: size(38), height: size(38) }]}>
        <Icon size={size(22)} color={colors.primaryDark} />
      </View>
      <Text style={[typography.detail, styles.label]}>
        <Text style={typography.section}>{total === 0 ? '0' : `${done}/${total}`}</Text> {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: 8,
    paddingHorizontal: spacing.lg,
  },
  counters: {
    flex: 1,
    gap: spacing.sm,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: colors.surface,
  },
  label: {
    flex: 1,
  },
});
