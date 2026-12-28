import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

/** Racine de la navigation. Les formulaires s'empilent au-dessus des onglets. */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="new-goal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-goal/[goalId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="new-habit" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-habit/[habitId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="new-task" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-task/[taskId]" options={{ presentation: 'modal' }} />
      </Stack>
    </>
  );
}
