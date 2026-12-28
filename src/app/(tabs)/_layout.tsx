import { Tabs } from 'expo-router';
import {
  Calendar,
  ChartNoAxesColumn,
  House,
  SquareCheck,
  Target,
  type LucideIcon,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing } from '@/theme';

type TabConfig = {
  /** Nom du fichier de route dans ce dossier, sans l'extension. */
  name: string;
  title: string;
  icon: LucideIcon;
};

const TAB_BAR_HEIGHT = 64;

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

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarActiveBackgroundColor: colors.primarySoft,
        tabBarStyle: {
          height: TAB_BAR_HEIGHT + bottom,
          paddingTop: spacing.xs,
          paddingBottom: bottom + spacing.xs,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarItemStyle: {
          marginHorizontal: spacing.xs,
          borderRadius: radius.md,
          overflow: 'hidden',
        },
        tabBarLabelStyle: { fontSize: 11, lineHeight: 16, fontWeight: '600' },
      }}>
      {TABS.map(({ name, title, icon: Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size }) => <Icon color={color} size={size} />,
          }}
        />
      ))}
    </Tabs>
  );
}
