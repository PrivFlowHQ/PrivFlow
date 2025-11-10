/**
 * Task Stack Navigator
 *
 * Stack navigator for task screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { TaskStackParamList } from '../types';
import { TaskListScreen } from '../../screens/tasks/TaskListScreen';
import { TaskDetailScreen } from '../../screens/tasks/TaskDetailScreen';
import { useTheme } from '../../theme';

const Stack = createNativeStackNavigator<TaskStackParamList>();

export const TaskStackNavigator: React.FC = () => {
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
        name="TaskList"
        component={TaskListScreen}
        options={{ title: 'Tasks' }}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{ title: 'Task Details' }}
      />
    </Stack.Navigator>
  );
};
