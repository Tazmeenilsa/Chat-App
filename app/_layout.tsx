import { Slot, useRouter, useSegments } from 'expo-router';
import { AuthProvider, useAuth } from '../context/auth';
import { useEffect, useState } from 'react';
import * as ExpoSplashScreen from 'expo-splash-screen';
import SplashScreen from '../components/SplashScreen';

// Keep the default splash screen visible while we render our custom one
ExpoSplashScreen.preventAutoHideAsync();

const InitialLayout = () => {
  const { userToken, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const [isSplashAnimationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    // Hide the native splash screen ONLY when we are explicitly rendering our custom one
    ExpoSplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (isLoading || !isSplashAnimationComplete) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!userToken && !inAuthGroup) {
      // Redirect to login screen if not authenticated
      router.replace('/(auth)/login');
    } else if (userToken && inAuthGroup) {
      // Redirect to main screens if authenticated
      // Assuming you have an app/(tabs) layout for the main content
      router.replace('/(tabs)');
    }
  }, [userToken, isLoading, isSplashAnimationComplete]);

  if (!isSplashAnimationComplete) {
    return <SplashScreen onAnimationFinish={() => setAnimationComplete(true)} />;
  }

  return <Slot />;
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <InitialLayout />
    </AuthProvider>
  );
}
