/**
 * Navigation Tests
 *
 * Tests for navigation utilities and structure
 */

import { linking } from '../../navigation/navigationUtils';
import type { NavigationState } from '@react-navigation/native';
import {
  saveNavigationState,
  restoreNavigationState,
  clearNavigationState,
} from '../../navigation/navigationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage');

describe('Navigation Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Deep Linking Configuration', () => {
    it('should have correct prefixes', () => {
      expect(linking.prefixes).toContain('privflow://');
      expect(linking.prefixes).toContain('https://privflow.app');
    });

    it('should define auth screens', () => {
      expect(linking.config.screens.Auth).toBeDefined();
      expect(linking.config.screens.Auth.screens).toHaveProperty(
        'BiometricAuth',
      );
      expect(linking.config.screens.Auth.screens).toHaveProperty('PinSetup');
      expect(linking.config.screens.Auth.screens).toHaveProperty('Onboarding');
    });

    it('should define main tab screens', () => {
      expect(linking.config.screens.Main).toBeDefined();
      expect(linking.config.screens.Main.screens).toHaveProperty('HomeTab');
      expect(linking.config.screens.Main.screens).toHaveProperty('CalendarTab');
      expect(linking.config.screens.Main.screens).toHaveProperty('TasksTab');
      expect(linking.config.screens.Main.screens).toHaveProperty('EmailTab');
      expect(linking.config.screens.Main.screens).toHaveProperty('SettingsTab');
    });

    it('should define modal screens', () => {
      expect(linking.config.screens).toHaveProperty('AddTaskModal');
      expect(linking.config.screens).toHaveProperty('CalendarEventModal');
    });

    it('should define parameterized routes', () => {
      expect(
        linking.config.screens.Main.screens.TasksTab.screens.TaskDetail,
      ).toBe('tasks/:taskId');
      expect(
        linking.config.screens.Main.screens.EmailTab.screens.EmailDetail,
      ).toBe('email/:emailId');
      expect(
        linking.config.screens.Main.screens.CalendarTab.screens
          .CalendarEventDetail,
      ).toBe('calendar/event/:eventId');
    });
  });

  describe('Navigation State Persistence', () => {
    it('should save navigation state', async () => {
      const mockState: NavigationState = {
        key: 'root',
        index: 0,
        routeNames: ['Home'],
        routes: [{ key: 'home-1', name: 'Home' }],
        type: 'stack',
        stale: false,
      };

      await saveNavigationState(mockState);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@PrivFlow:navigationState',
        JSON.stringify(mockState),
      );
    });

    it('should not save undefined state', async () => {
      await saveNavigationState(undefined);

      expect(AsyncStorage.setItem).not.toHaveBeenCalled();
    });

    it('should restore navigation state', async () => {
      const mockState: NavigationState = {
        key: 'root',
        index: 0,
        routeNames: ['Home'],
        routes: [{ key: 'home-1', name: 'Home' }],
        type: 'stack',
        stale: false,
      };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
        JSON.stringify(mockState),
      );

      const result = await restoreNavigationState();

      expect(AsyncStorage.getItem).toHaveBeenCalledWith(
        '@PrivFlow:navigationState',
      );
      expect(result).toEqual(mockState);
    });

    it('should return undefined if no saved state', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const result = await restoreNavigationState();

      expect(result).toBeUndefined();
    });

    it('should clear navigation state', async () => {
      await clearNavigationState();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(
        '@PrivFlow:navigationState',
      );
    });

    it('should handle errors gracefully when saving', async () => {
      (AsyncStorage.setItem as jest.Mock).mockRejectedValue(
        new Error('Storage error'),
      );

      // Should not throw

      const minimalState: NavigationState = {
        key: 'root',
        index: 0,
        routeNames: [],
        routes: [],
        type: 'stack',
        stale: false,
      };
      await expect(saveNavigationState(minimalState)).resolves.not.toThrow();
    });

    it('should handle errors gracefully when restoring', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(
        new Error('Storage error'),
      );

      const result = await restoreNavigationState();
      expect(result).toBeUndefined();
    });

    it('should ignore invalid saved state structure', async () => {
      // Missing routes array
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
        JSON.stringify({ something: 'else' }),
      );

      const result = await restoreNavigationState();
      expect(result).toBeUndefined();
    });
  });
});
