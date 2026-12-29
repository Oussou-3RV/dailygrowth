import { Link, router, type Href } from 'expo-router';
import {
  ChevronRight,
  ClipboardCheck,
  Plus,
  Sprout,
  Target,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/card';
import { PrimaryButton } from '@/components/primary-button';
import { colors, radius, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type StarterGuideProps = {
  /** Ce que l'utilisateur a déjà créé n'est plus proposé. */
  hasGoals: boolean;
  hasTasks: boolean;
};

/** Affiché sur l'Accueil tant qu'il n'y a aucune habitude. */
export function StarterGuide({ hasGoals, hasTasks }: StarterGuideProps) {
  const { size, typography } = useLayout();
  return (
    <View style={styles.guide}>
      <Card style={styles.card}>
        <View style={[styles.icon, { width: size(60), height: size(60) }]}>
          <Sprout size={size(30)} color={colors.primaryDark} />
        </View>
        <Text style={[typography.section, styles.centered]}>Plante ta première habitude</Text>
        <Text style={[typography.body, styles.centered, styles.muted]}>
          Choisis une action simple. Cinq minutes par jour suffisent pour commencer.
        </Text>
        <PrimaryButton
          label="Créer une habitude"
          icon={Plus}
          onPress={() => router.push('/new-habit')}
        />
      </Card>

      {!(hasGoals && hasTasks) && (
        <Text style={[typography.bodyStrong, styles.other]}>Tu peux aussi</Text>
      )}
      {!hasGoals && <GuideLink icon={Target} label="Fixer un objectif" href="/new-goal" />}
      {!hasTasks && <GuideLink icon={ClipboardCheck} label="Noter une tâche" href="/new-task" />}
    </View>
  );
}

type GuideLinkProps = {
  icon: LucideIcon;
  label: string;
  href: Href;
};

function GuideLink({ icon: Icon, label, href }: GuideLinkProps) {
  const { size, typography } = useLayout();
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="button" style={styles.link}>
        <Icon size={size(20)} color={colors.primary} />
        <Text style={[typography.body, styles.linkLabel]}>{label}</Text>
        <ChevronRight size={size(18)} color={colors.textMuted} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  guide: {
    gap: spacing.sm,
  },
  card: {
    gap: 12,
    paddingVertical: spacing.lg,
  },
  icon: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 35,
    backgroundColor: colors.primarySoft,
  },
  centered: {
    textAlign: 'center',
  },
  muted: {
    color: colors.textMuted,
  },
  other: {
    marginTop: spacing.sm,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  linkLabel: {
    flex: 1,
  },
});
