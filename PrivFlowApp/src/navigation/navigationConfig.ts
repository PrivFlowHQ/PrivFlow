/**
 * Navigation Configuration
 * Deep linking and navigation state persistence setup
 */

import { LinkingOptions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootStackParamList } from './types';

const NAVIGATION_STATE_KEY = '@privflow_navigation_state';

/**
 * Deep linking configuration
 * Supports navigation from notifications and external sources
 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['privflow://', 'https://privflow.app'],
  config: {
    screens: {
      Auth: {
        screens: {
          Onboarding: 'onboarding',
          BiometricAuth: 'auth/biometric',
          PinSetup: 'auth/pin',
        },
      },
      Main: {
        screens: {
          HomeTab: {
            screens: {
              Home: 'home',
            },
          },
          CalendarTab: {
            screens: {
              CalendarList: 'calendar',
              CalendarEventDetail: 'calendar/event/:eventId',
            },
          },
          TasksTab: {
            screens: {
              TaskList: 'tasks',
              TaskDetail: 'tasks/:taskId',
              AddTask: 'tasks/add',
            },
          },
          EmailTab: {
            screens: {
              EmailList: 'email',
              EmailDetail: 'email/:emailId',
            },
          },
          SettingsTab: {
            screens: {
              SettingsList: 'settings',
              SecuritySettings: 'settings/security',
              PrivacySettings: 'settings/privacy',
              NotificationSettings: 'settings/notifications',
              AccountSettings: 'settings/account',
            },
          },
        },
      },
    },
  },
};

/**
 * Persist navigation state to AsyncStorage
 */
export async function saveNavigationState(state: unknown): Promise<void> {
  try {
    const serializedState = JSON.stringify(state);
    await AsyncStorage.setItem(NAVIGATION_STATE_KEY, serializedState);
  } catch (error) {
    // Handle errors silently - navigation state persistence is not critical
    console.warn('Failed to save navigation state:', error);
  }
}

/**
 * Restore navigation state from AsyncStorage
 */
export async function restoreNavigationState(): Promise<unknown | undefined> {
  try {
    const serializedState = await AsyncStorage.getItem(NAVIGATION_STATE_KEY);
    return serializedState ? JSON.parse(serializedState) : undefined;
  } catch (error) {
    // Handle errors silently - we'll just start fresh
    console.warn('Failed to restore navigation state:', error);
    return undefined;
  }
}

/**
 * Clear navigation state from AsyncStorage
 */
export async function clearNavigationState(): Promise<void> {
  try {
    await AsyncStorage.removeItem(NAVIGATION_STATE_KEY);
  } catch (error) {
    console.warn('Failed to clear navigation state:', error);
  }
}
