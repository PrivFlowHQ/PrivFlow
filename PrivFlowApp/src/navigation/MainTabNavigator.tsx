/**
 * Main Tab Navigator
 * Bottom tab navigation for the main app
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';
import { MainTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { CalendarStackNavigator } from './CalendarStackNavigator';
import { TasksStackNavigator } from './TasksStackNavigator';
import { EmailStackNavigator } from './EmailStackNavigator';
import { SettingsStackNavigator } from './SettingsStackNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Simple icon component using text emojis
 * TODO: Replace with proper icon library (e.g., react-native-vector-icons)
 */
function TabBarIcon({ emoji }: { emoji: string }) {
  return <Text style={styles.icon}>{emoji}</Text>;
}

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) =>
            TabBarIcon({ emoji: focused ? '🏠' : '🏡' }),
        }}
      />
      <Tab.Screen
        name="CalendarTab"
        component={CalendarStackNavigator}
        options={{
          tabBarLabel: 'Calendar',
          tabBarIcon: ({ focused }) =>
            TabBarIcon({ emoji: focused ? '📅' : '📆' }),
        }}
      />
      <Tab.Screen
        name="TasksTab"
        component={TasksStackNavigator}
        options={{
          tabBarLabel: 'Tasks',
          tabBarIcon: ({ focused }) =>
            TabBarIcon({ emoji: focused ? '✅' : '☑️' }),
        }}
      />
      <Tab.Screen
        name="EmailTab"
        component={EmailStackNavigator}
        options={{
          tabBarLabel: 'Email',
          tabBarIcon: ({ focused }) =>
            TabBarIcon({ emoji: focused ? '📧' : '📨' }),
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStackNavigator}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ focused }) =>
            TabBarIcon({ emoji: focused ? '⚙️' : '⚙' }),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontSize: 24,
  },
});
