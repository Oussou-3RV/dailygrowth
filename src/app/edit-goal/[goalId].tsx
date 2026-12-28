import { useLocalSearchParams } from 'expo-router';

import { EditGoalScreen } from '@/screens/edit-goal-screen';

export default function EditGoalRoute() {
  const { goalId } = useLocalSearchParams<{ goalId: string }>();
  return <EditGoalScreen goalId={goalId} />;
}
