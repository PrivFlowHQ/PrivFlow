/**
 * Email Stack Navigator
 *
 * Stack navigator for email screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { EmailStackParamList } from '../types';
import { EmailListScreen } from '../../screens/email/EmailListScreen';
import { EmailDetailScreen } from '../../screens/email/EmailDetailScreen';
import { useTheme } from '../../theme';

const Stack = createNativeStackNavigator<EmailStackParamList>();

export const EmailStackNavigator: React.FC = () => {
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
        name="EmailList"
        component={EmailListScreen}
        options={{ title: 'Email' }}
      />
      <Stack.Screen
        name="EmailDetail"
        component={EmailDetailScreen}
        options={{ title: 'Email Details' }}
      />
    </Stack.Navigator>
  );
};
