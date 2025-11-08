/**
 * Navigation type definitions for the PrivFlow app
 * These types ensure type-safe navigation throughout the application
 */

import { NavigatorScreenParams } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

/**
 * Root Stack Navigator - Top-level navigation
 * Handles auth flow vs main app flow
 */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

/**
 * Auth Stack Navigator - Authentication and onboarding flow
 */
export type AuthStackParamList = {
  BiometricAuth: undefined;
  PinSetup: undefined;
  Onboarding: undefined;
};

/**
 * Main Tab Navigator - Bottom tab navigation after authentication
 */
export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  CalendarTab: NavigatorScreenParams<CalendarStackParamList>;
  TasksTab: NavigatorScreenParams<TasksStackParamList>;
  EmailTab: NavigatorScreenParams<EmailStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

/**
 * Home Stack Navigator - Home/Dashboard screens
 */
export type HomeStackParamList = {
  Home: undefined;
};

/**
 * Calendar Stack Navigator - Calendar screens
 */
export type CalendarStackParamList = {
  CalendarList: undefined;
  CalendarEventDetail: { eventId: string };
};

/**
 * Tasks Stack Navigator - Task management screens
 */
export type TasksStackParamList = {
  TaskList: undefined;
  TaskDetail: { taskId: string };
  AddTask: undefined; // Modal
};

/**
 * Email Stack Navigator - Email/Inbox screens
 */
export type EmailStackParamList = {
  EmailList: undefined;
  EmailDetail: { emailId: string };
  EmailCompose: undefined; // Modal (future)
};

/**
 * Settings Stack Navigator - Settings and sub-settings screens
 */
export type SettingsStackParamList = {
  SettingsList: undefined;
  SecuritySettings: undefined;
  PrivacySettings: undefined;
  NotificationSettings: undefined;
  AccountSettings: undefined;
};

/**
 * Helper types for screen props
 */
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  StackScreenProps<AuthStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  BottomTabScreenProps<MainTabParamList, T>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  NativeStackScreenProps<HomeStackParamList, T>;

export type CalendarStackScreenProps<T extends keyof CalendarStackParamList> =
  NativeStackScreenProps<CalendarStackParamList, T>;

export type TasksStackScreenProps<T extends keyof TasksStackParamList> =
  NativeStackScreenProps<TasksStackParamList, T>;

export type EmailStackScreenProps<T extends keyof EmailStackParamList> =
  NativeStackScreenProps<EmailStackParamList, T>;

export type SettingsStackScreenProps<T extends keyof SettingsStackParamList> =
  NativeStackScreenProps<SettingsStackParamList, T>;

/**
 * Type for navigation prop in any screen
 * This augments the default RootParamList from React Navigation
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RootParamList extends RootStackParamList {}
