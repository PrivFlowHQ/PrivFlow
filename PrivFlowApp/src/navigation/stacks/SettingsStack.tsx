/**
 * Settings Stack Navigator
 *
 * Stack navigator for settings screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { SettingsStackParamList } from '../types';
import { SettingsScreen } from '../../screens/settings/SettingsScreen';
import { PlaceholderScreen } from '../../screens/PlaceholderScreen';
import { useTheme } from '../../theme';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

// Placeholder components for sub-settings screens
const SettingsPrivacyScreen = () => (
  <PlaceholderScreen title="Privacy Settings" description="Privacy options" />
);
const SettingsAppearanceScreen = () => (
  <PlaceholderScreen title="Appearance" description="Theme and display" />
);
const SettingsNotificationsScreen = () => (
  <PlaceholderScreen
    title="Notifications"
    description="Notification settings"
  />
);
const SettingsAccountScreen = () => (
  <PlaceholderScreen title="Account" description="Account settings" />
);
const SettingsAboutScreen = () => (
  <PlaceholderScreen title="About" description="App information" />
);

export const SettingsStackNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <Stack.Screen
        name="SettingsPrivacy"
        component={SettingsPrivacyScreen}
        options={{ title: 'Privacy' }}
      />
      <Stack.Screen
        name="SettingsAppearance"
        component={SettingsAppearanceScreen}
        options={{ title: 'Appearance' }}
      />
      <Stack.Screen
        name="SettingsNotifications"
        component={SettingsNotificationsScreen}
        options={{ title: 'Notifications' }}
      />
      <Stack.Screen
        name="SettingsAccount"
        component={SettingsAccountScreen}
        options={{ title: 'Account' }}
      />
      <Stack.Screen
        name="SettingsAbout"
        component={SettingsAboutScreen}
        options={{ title: 'About' }}
      />
    </Stack.Navigator>
  );
};
