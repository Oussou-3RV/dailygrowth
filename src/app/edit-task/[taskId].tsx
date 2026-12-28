import { useLocalSearchParams } from 'expo-router';

import { EditTaskScreen } from '@/screens/edit-task-screen';

export default function EditTaskRoute() {
  const { taskId } = useLocalSearchParams<{ taskId: string }>();
  return <EditTaskScreen taskId={taskId} />;
}
