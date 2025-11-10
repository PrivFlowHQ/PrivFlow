/**
 * Calendar Stack Navigator
 *
 * Stack navigator for calendar screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { CalendarStackParamList } from '../types';
import { CalendarListScreen } from '../../screens/calendar/CalendarListScreen';
import { CalendarEventDetailScreen } from '../../screens/calendar/CalendarEventDetailScreen';
import { useTheme } from '../../theme';

const Stack = createNativeStackNavigator<CalendarStackParamList>();

export const CalendarStackNavigator: React.FC = () => {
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
        name="CalendarList"
        component={CalendarListScreen}
        options={{ title: 'Calendar' }}
      />
      <Stack.Screen
        name="CalendarEventDetail"
        component={CalendarEventDetailScreen}
        options={{ title: 'Event Details' }}
      />
    </Stack.Navigator>
  );
};
