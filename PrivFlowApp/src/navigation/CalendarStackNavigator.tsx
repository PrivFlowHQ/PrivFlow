/**
 * Calendar Stack Navigator
 * Handles calendar screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CalendarStackParamList } from './types';
import { CalendarListScreen, CalendarEventDetailScreen } from '../screens/main';

const Stack = createNativeStackNavigator<CalendarStackParamList>();

export function CalendarStackNavigator() {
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
        name="CalendarList"
        component={CalendarListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CalendarEventDetail"
        component={CalendarEventDetailScreen}
        options={{ title: 'Event Details' }}
      />
    </Stack.Navigator>
  );
}
