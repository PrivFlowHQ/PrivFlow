/**
 * Navigation Utilities
 *
 * Helper functions for navigation state persistence and deep linking
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NavigationState } from '@react-navigation/native';

const NAVIGATION_STATE_KEY = '@PrivFlow:navigationState';

/**
 * Saves navigation state to AsyncStorage
 */
export const saveNavigationState = async (
  state: NavigationState | undefined,
): Promise<void> => {
  try {
    if (state) {
      await AsyncStorage.setItem(NAVIGATION_STATE_KEY, JSON.stringify(state));
    }
  } catch (error) {
    console.warn('[Navigation] Failed to save navigation state:', error);
  }
};

/**
 * Restores navigation state from AsyncStorage
 * Validates the state structure before returning to prevent navigation errors
 */
export const restoreNavigationState = async (): Promise<
  NavigationState | undefined
> => {
  try {
    const savedState = await AsyncStorage.getItem(NAVIGATION_STATE_KEY);
    if (!savedState) {
      return undefined;
    }

    const parsedState = JSON.parse(savedState);

    // Validate that the state has the expected structure
    if (
      !parsedState ||
      typeof parsedState !== 'object' ||
      !parsedState.routes ||
      !Array.isArray(parsedState.routes)
    ) {
      console.warn(
        '[Navigation] Invalid navigation state structure, ignoring',
      );
      return undefined;
    }

    return parsedState;
  } catch (error) {
    console.warn('[Navigation] Failed to restore navigation state:', error);
    return undefined;
  }
};

/**
 * Clears saved navigation state
 */
export const clearNavigationState = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(NAVIGATION_STATE_KEY);
  } catch (error) {
    console.warn('[Navigation] Failed to clear navigation state:', error);
  }
};

/**
 * Deep linking configuration
 * Maps URL paths to screen names
 */
export const linking = {
  prefixes: ['privflow://', 'https://privflow.app'],
  config: {
    screens: {
      Auth: {
        screens: {
          BiometricAuth: 'auth/biometric',
          PinSetup: 'auth/pin-setup',
          Onboarding: 'auth/onboarding',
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
              Settings: 'settings',
              SettingsPrivacy: 'settings/privacy',
              SettingsAppearance: 'settings/appearance',
              SettingsNotifications: 'settings/notifications',
              SettingsAccount: 'settings/account',
              SettingsAbout: 'settings/about',
            },
          },
        },
      },
      // Modal screens
      AddTaskModal: 'modal/add-task',
      CalendarEventModal: 'modal/calendar-event',
    },
  },
};
