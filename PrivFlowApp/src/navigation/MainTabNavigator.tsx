/**
 * Main Tab Navigator
 *
 * Bottom tab navigation with Home, Calendar, Tasks, Email, and Settings
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from './types';
import { HomeStackNavigator } from './stacks/HomeStack';
import { CalendarStackNavigator } from './stacks/CalendarStack';
import { TaskStackNavigator } from './stacks/TaskStack';
import { EmailStackNavigator } from './stacks/EmailStack';
import { SettingsStackNavigator } from './stacks/SettingsStack';
import { useTheme } from '../theme';
import { Platform, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Tab icon render functions defined as module-level constants
const renderHomeIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <Icon name={focused ? 'home' : 'home-outline'} size={24} color={color} />;

const renderCalendarIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => (
  <Icon
    name={focused ? 'calendar-month' : 'calendar-month-outline'}
    size={24}
    color={color}
  />
);

const renderTasksIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => (
  <Icon
    name={focused ? 'check-circle' : 'check-circle-outline'}
    size={24}
    color={color}
  />
);

const renderEmailIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => (
  <Icon name={focused ? 'email' : 'email-outline'} size={24} color={color} />
);

const renderSettingsIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <Icon name={focused ? 'cog' : 'cog-outline'} size={24} color={color} />;

export const MainTabNavigator: React.FC = () => {
  const { theme } = useTheme();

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

// styles object placeholder removed (unused)
