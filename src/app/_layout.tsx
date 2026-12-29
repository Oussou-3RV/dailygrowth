import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { LaunchAnimation } from '@/components/launch-animation';
import { DatabaseErrorScreen } from '@/screens/database-error-screen';
import { msUntilTomorrow } from '@/services/dates';
import { useGrowthStore } from '@/store/growth-store';

type DataStatus = 'loading' | 'ready' | 'failed';

// L'image de lancement reste visible jusqu'à ce que `LaunchAnimation` prenne sa place.
SplashScreen.preventAutoHideAsync();

/** Racine de la navigation. Les formulaires s'empilent au-dessus des onglets. */
export default function RootLayout() {
  const load = useGrowthStore((state) => state.load);
  const isFirstLaunch = useGrowthStore((state) => state.userName === null);
  const [status, setStatus] = useState<DataStatus>('loading');
  const [isLaunching, setIsLaunching] = useState(true);

  useEffect(() => {
    if (status !== 'loading') return;
    load()
      .then(() => setStatus('ready'))
      .catch((error: unknown) => {
        console.error('Lecture des données impossible', error);
        setStatus('failed');
      });
  }, [status, load]);

  useEffect(() => {
    // Le jour change à minuit, ou pendant une absence : les habitudes repartent à zéro.
    let midnightTimer: ReturnType<typeof setTimeout>;
    const waitForMidnight = () => {
      clearTimeout(midnightTimer);
      midnightTimer = setTimeout(refresh, msUntilTomorrow(new Date()));
    };
    const refresh = () => {
      load().catch((error: unknown) => console.error('Actualisation impossible', error));
      waitForMidnight();
    };

    waitForMidnight();
    const subscription = AppState.addEventListener('change', (appState) => {
      if (appState === 'active') refresh();
    });
    return () => {
      clearTimeout(midnightTimer);
      subscription.remove();
    };
  }, [load]);

  return (
    <>
      <StatusBar style={isLaunching ? 'light' : 'dark'} />
      {status === 'failed' && <DatabaseErrorScreen onRetry={() => setStatus('loading')} />}
      {status === 'ready' && (
        <Stack screenOptions={{ headerShown: false }}>
          {/* Un seul des deux groupes existe : donner sa réponse ouvre l'Accueil. */}
          <Stack.Protected guard={isFirstLaunch}>
            <Stack.Screen name="welcome" />
          </Stack.Protected>
          <Stack.Protected guard={!isFirstLaunch}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="new-goal" options={{ presentation: 'modal' }} />
            <Stack.Screen name="edit-goal/[goalId]" options={{ presentation: 'modal' }} />
            <Stack.Screen name="new-habit" options={{ presentation: 'modal' }} />
            <Stack.Screen name="edit-habit/[habitId]" options={{ presentation: 'modal' }} />
            <Stack.Screen name="past-day" options={{ presentation: 'modal' }} />
            <Stack.Screen name="new-task" options={{ presentation: 'modal' }} />
            <Stack.Screen name="edit-task/[taskId]" options={{ presentation: 'modal' }} />
            <Stack.Screen name="edit-name" options={{ presentation: 'modal' }} />
          </Stack.Protected>
        </Stack>
      )}
      {isLaunching && (
        <LaunchAnimation
          isAppReady={status !== 'loading'}
          onFinish={() => setIsLaunching(false)}
        />
      )}
    </>
  );
}
