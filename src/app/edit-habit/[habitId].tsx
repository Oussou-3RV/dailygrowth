import { useLocalSearchParams } from 'expo-router';

import { EditHabitScreen } from '@/screens/edit-habit-screen';

export default function EditHabitRoute() {
  const { habitId } = useLocalSearchParams<{ habitId: string }>();
  return <EditHabitScreen habitId={habitId} />;
}
