import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import ToastManager from 'toastify-react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { toastConfig } from '@/components/toast-config';
import { Colors } from '@/constants/theme';
import { BalanceVisibilityProvider } from '@/contexts/balance-visibility-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded, fontError] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const baseTheme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;
  const palette = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: palette.primary,
      background: palette.primary,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <BalanceVisibilityProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="rewards" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="verify-number" />
          <Stack.Screen name="set-pin" />
          <Stack.Screen name="change-login-passcode" />
          <Stack.Screen name="security" />
          <Stack.Screen name="notification-settings" />
          <Stack.Screen name="login" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="airtime/index" />
          <Stack.Screen name="airtime/success" />
          <Stack.Screen name="airtime2cash/index" />
          <Stack.Screen name="airtime2cash/success" />
          <Stack.Screen name="data/index" />
          <Stack.Screen name="data/success" />
          <Stack.Screen name="electricity/index" />
          <Stack.Screen name="electricity/success" />
          <Stack.Screen name="cable/index" />
          <Stack.Screen name="cable/success" />
          <Stack.Screen name="reward-guide" />
        </Stack>
        <AnimatedSplashOverlay />
        <ToastManager config={toastConfig} />
      </BalanceVisibilityProvider>
    </ThemeProvider>
  );
}
