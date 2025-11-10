/**
 * Main Tab Navigator
 *
 * Bottom tab navigation with Home, Calendar, Tasks, Email, and Settings
 */

import React, { useCallback } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from './types';
import { HomeStackNavigator } from './stacks/HomeStack';
import { CalendarStackNavigator } from './stacks/CalendarStack';
import { TaskStackNavigator } from './stacks/TaskStack';
import { EmailStackNavigator } from './stacks/EmailStack';
import { SettingsStackNavigator } from './stacks/SettingsStack';
import { useTheme } from '../theme';
import { Platform, StyleSheet, View } from 'react-native';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Simple icon placeholder component
 * TODO: Replace with actual icon library (react-native-vector-icons)
 */
const TabIcon: React.FC<{
  color: string;
  focused: boolean;
}> = ({ color, focused }) => {
  const iconStyle = {
    backgroundColor: color,
    opacity: focused ? 1 : 0.5,
  };
  return <View style={[styles.iconPlaceholder, iconStyle]} />;
};

export const MainTabNavigator: React.FC = () => {
  const { theme } = useTheme();

  const renderHomeIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <TabIcon color={color} focused={focused} />
    ),
    [],
  );

  const renderCalendarIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <TabIcon color={color} focused={focused} />
    ),
    [],
  );

  const renderTasksIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <TabIcon color={color} focused={focused} />
    ),
    [],
  );

  const renderEmailIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <TabIcon color={color} focused={focused} />
    ),
    [],
  );

  const renderSettingsIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <TabIcon color={color} focused={focused} />
    ),
    [],
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.OS === 'ios' ? 88 : 60,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
          ...theme.shadows.sm,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="CalendarTab"
        component={CalendarStackNavigator}
        options={{
          title: 'Calendar',
          tabBarIcon: renderCalendarIcon,
        }}
      />
      <Tab.Screen
        name="TasksTab"
        component={TaskStackNavigator}
        options={{
          title: 'Tasks',
          tabBarIcon: renderTasksIcon,
        }}
      />
      <Tab.Screen
        name="EmailTab"
        component={EmailStackNavigator}
        options={{
          title: 'Email',
          tabBarIcon: renderEmailIcon,
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStackNavigator}
        options={{
          title: 'Settings',
          tabBarIcon: renderSettingsIcon,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
});
