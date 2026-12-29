import { Tabs } from 'expo-router';
import {
  Calendar,
  ChartNoAxesColumn,
  House,
  SquareCheck,
  Target,
  type LucideIcon,
} from 'lucide-react-native';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing } from '@/theme';
import { useLayout } from '@/theme/use-layout';

type TabConfig = {
  /** Nom du fichier de route dans ce dossier, sans l'extension. */
  name: string;
  title: string;
  icon: LucideIcon;
};

const TAB_BAR_HEIGHT = 56;

const TABS: TabConfig[] = [
  { name: 'index', title: 'Accueil', icon: House },
  { name: 'habits', title: 'Habitudes', icon: Calendar },
  { name: 'goals', title: 'Objectifs', icon: Target },
  { name: 'tasks', title: 'Tâches', icon: SquareCheck },
  { name: 'stats', title: 'Stats', icon: ChartNoAxesColumn },
];

export default function TabsLayout() {
  // Espace réservé par le téléphone en bas de l'écran (barre d'accueil de l'iPhone).
  const { bottom } = useSafeAreaInsets();
  const { size, gutter } = useLayout();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryDark,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarActiveBackgroundColor: colors.primarySoft,
        tabBarStyle: {
          height: size(TAB_BAR_HEIGHT) + bottom,
          paddingTop: spacing.xs,
          paddingHorizontal: gutter - spacing.md,
          paddingBottom: bottom + spacing.xs,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarItemStyle: {
          marginHorizontal: spacing.xs,
          borderRadius: radius.md,
          overflow: 'hidden',
        },
        // La largeur d'un onglet est fixe : agrandi, « Habitudes » serait coupé.
        tabBarAllowFontScaling: false,
        tabBarIconStyle: { height: size(24) },
        tabBarLabelStyle: {
          marginBottom: 3,
          // En dessous de 11, le texte deviendrait illisible.
          fontSize: Math.max(11, size(11)),
          lineHeight: Math.max(14, size(14)),
          fontWeight: '600',
        },
      }}>
      {TABS.map(({ name, title, icon: Icon }, index) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            // Sans ce texte, VoiceOver lirait « tab, 1 of 5 » en anglais. TalkBack annonce déjà l'onglet.
            tabBarAccessibilityLabel:
              Platform.OS === 'ios' ? `${title}, onglet ${index + 1} sur ${TABS.length}` : undefined,
            tabBarIcon: ({ color }) => <Icon color={color} size={size(20)} />,
          }}
        />
      ))}
    </Tabs>
  );
}
