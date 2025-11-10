/**
 * Navigation Types
 *
 * Type definitions for React Navigation to ensure type-safe navigation
 * throughout the app.
 */

import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { StackScreenProps } from '@react-navigation/stack';

/**
 * Auth Stack - Authentication flow screens
 */
export type AuthStackParamList = {
  BiometricAuth: undefined;
  PinSetup: undefined;
  Onboarding: undefined;
};

/**
 * Home Stack - Home screen and related views
 */
export type HomeStackParamList = {
  Home: undefined;
  // Future: Add home-related screens
};

/**
 * Calendar Stack - Calendar views and event details
 */
export type CalendarStackParamList = {
  CalendarList: undefined;
  CalendarEventDetail: { eventId: string };
  // Future: Add calendar-related screens
};

/**
 * Task Stack - Task list and detail views
 */
export type TaskStackParamList = {
  TaskList: undefined;
  TaskDetail: { taskId: string };
  // Future: Add task-related screens
};

/**
 * Email Stack - Email list and detail views
 */
export type EmailStackParamList = {
  EmailList: undefined;
  EmailDetail: { emailId: string };
  // Future: Add email-related screens (compose, etc.)
};

/**
 * Settings Stack - Settings and sub-settings
 */
export type SettingsStackParamList = {
  Settings: undefined;
  SettingsPrivacy: undefined;
  SettingsAppearance: undefined;
  SettingsNotifications: undefined;
  SettingsAccount: undefined;
  SettingsAbout: undefined;
  // Future: Add more settings screens
};

/**
 * Main Tab Navigator - Bottom tab navigation
 */
export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  CalendarTab: NavigatorScreenParams<CalendarStackParamList>;
  TasksTab: NavigatorScreenParams<TaskStackParamList>;
  EmailTab: NavigatorScreenParams<EmailStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

/**
 * Root Stack - Top-level navigation with modals
 */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  // Modal screens
  AddTaskModal: { defaultDate?: string };
  CalendarEventModal: { eventId?: string; date?: string };
  // Future: Add more modals (EmailComposeModal, etc.)
};

/**
 * Navigation prop types for each stack
 */
export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  NativeStackScreenProps<HomeStackParamList, T>;

export type CalendarStackScreenProps<T extends keyof CalendarStackParamList> =
  NativeStackScreenProps<CalendarStackParamList, T>;

export type TaskStackScreenProps<T extends keyof TaskStackParamList> =
  NativeStackScreenProps<TaskStackParamList, T>;

export type EmailStackScreenProps<T extends keyof EmailStackParamList> =
  NativeStackScreenProps<EmailStackParamList, T>;

export type SettingsStackScreenProps<T extends keyof SettingsStackParamList> =
  NativeStackScreenProps<SettingsStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  BottomTabScreenProps<MainTabParamList, T>;

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

/**
 * Declaration for TypeScript to enable type checking for navigation
 */
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
