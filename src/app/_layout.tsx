import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { getDatabase } from '@/database/database';
import { DatabaseErrorScreen } from '@/screens/database-error-screen';

type DatabaseStatus = 'opening' | 'ready' | 'failed';

// L'écran de démarrage reste visible jusqu'à l'ouverture de la base.
SplashScreen.preventAutoHideAsync();

/** Racine de la navigation. Les formulaires s'empilent au-dessus des onglets. */
export default function RootLayout() {
  const [status, setStatus] = useState<DatabaseStatus>('opening');

  useEffect(() => {
    if (status !== 'opening') {
      SplashScreen.hide();
      return;
    }
    getDatabase()
      .then(() => setStatus('ready'))
      .catch((error: unknown) => {
        console.error('Ouverture de la base impossible', error);
        setStatus('failed');
      });
  }, [status]);

  if (status === 'opening') return null;
  if (status === 'failed') return <DatabaseErrorScreen onRetry={() => setStatus('opening')} />;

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
