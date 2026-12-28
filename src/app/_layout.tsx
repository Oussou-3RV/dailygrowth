import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { DatabaseErrorScreen } from '@/screens/database-error-screen';
import { useGrowthStore } from '@/store/growth-store';

type DataStatus = 'loading' | 'ready' | 'failed';

// L'écran de démarrage reste visible jusqu'à la lecture des données.
SplashScreen.preventAutoHideAsync();

/** Racine de la navigation. Les formulaires s'empilent au-dessus des onglets. */
export default function RootLayout() {
  const load = useGrowthStore((state) => state.load);
  const [status, setStatus] = useState<DataStatus>('loading');

  useEffect(() => {
    if (status !== 'loading') {
      SplashScreen.hide();
      return;
    }
    load()
      .then(() => setStatus('ready'))
      .catch((error: unknown) => {
        console.error('Lecture des données impossible', error);
        setStatus('failed');
      });
  }, [status, load]);

  useEffect(() => {
    // De retour dans l'application, le jour a pu changer : les habitudes repartent à zéro.
    const subscription = AppState.addEventListener('change', (appState) => {
      if (appState !== 'active') return;
      load().catch((error: unknown) => console.error('Actualisation impossible', error));
    });
    return () => subscription.remove();
  }, [load]);

  if (status === 'loading') return null;
  if (status === 'failed') return <DatabaseErrorScreen onRetry={() => setStatus('loading')} />;

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="new-goal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-goal/[goalId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="new-habit" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-habit/[habitId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="past-day" options={{ presentation: 'modal' }} />
        <Stack.Screen name="new-task" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit-task/[taskId]" options={{ presentation: 'modal' }} />
      </Stack>
    </>
  );
}
