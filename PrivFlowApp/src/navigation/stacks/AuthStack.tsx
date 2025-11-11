/**
 * Auth Stack Navigator
 *
 * Stack navigator for authentication screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../types';
import { PlaceholderScreen } from '../../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

/**
 * Temporary placeholder components until actual auth screens are implemented
 */
const BiometricAuthScreen = () => (
  <PlaceholderScreen
    title="Biometric Auth"
    description="Face ID / Touch ID authentication"
  />
);

const PinSetupScreen = () => (
  <PlaceholderScreen title="PIN Setup" description="Setup your PIN code" />
);

const OnboardingScreen = () => (
  <PlaceholderScreen
    title="Onboarding"
    description="Welcome to PrivFlow - Privacy-first AI Chief of Staff"
  />
);

export const AuthStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="BiometricAuth" component={BiometricAuthScreen} />
      <Stack.Screen name="PinSetup" component={PinSetupScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
    </Stack.Navigator>
  );
};
