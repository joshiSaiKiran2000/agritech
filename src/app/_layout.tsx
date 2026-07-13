import { Stack } from 'expo-router';
import { AppProvider } from '@/context/AppContext';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="otp" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="farmer-registration" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen 
          name="new-crop-plan" 
          options={{ 
            presentation: 'modal', 
            headerShown: false
          }} 
        />
      </Stack>
    </AppProvider>
  );
}
