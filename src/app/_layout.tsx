import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

/** Racine de la navigation. Les futurs formulaires s'empileront au-dessus des onglets. */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
