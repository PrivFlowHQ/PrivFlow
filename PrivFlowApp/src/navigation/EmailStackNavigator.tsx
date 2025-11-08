/**
 * Email Stack Navigator
 * Handles email/inbox screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { EmailStackParamList } from './types';
import { EmailListScreen, EmailDetailScreen } from '../screens/main';

const Stack = createNativeStackNavigator<EmailStackParamList>();

export function EmailStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#007AFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="EmailList"
        component={EmailListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EmailDetail"
        component={EmailDetailScreen}
        options={{ title: 'Email' }}
      />
    </Stack.Navigator>
  );
}
