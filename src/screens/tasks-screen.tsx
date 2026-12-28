import { SquareCheck } from 'lucide-react-native';

import { ScreenPlaceholder } from '@/components/screen-placeholder';

export function TasksScreen() {
  return <ScreenPlaceholder title="Mes tâches" description="Avance une action à la fois." icon={SquareCheck} />;
}
