/**
 * Tests for Navigation Configuration
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  saveNavigationState,
  restoreNavigationState,
  clearNavigationState,
  linking,
} from '../../navigation/navigationConfig';

describe('Navigation Configuration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveNavigationState', () => {
    it('should save navigation state to AsyncStorage', async () => {
      const mockState = { index: 0, routes: [{ name: 'Home' }] };

      await saveNavigationState(mockState);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@privflow_navigation_state',
        JSON.stringify(mockState),
      );
    });

    it('should handle errors gracefully', async () => {
      const mockError = new Error('Storage error');
      (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(mockError);

      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();

      await saveNavigationState({ test: 'state' });

      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'Failed to save navigation state:',
        mockError,
      );

      consoleWarnSpy.mockRestore();
    });
  });

  describe('restoreNavigationState', () => {
    it('should restore navigation state from AsyncStorage', async () => {
      const mockState = { index: 0, routes: [{ name: 'Home' }] };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
        JSON.stringify(mockState),
      );

      const result = await restoreNavigationState();

      expect(AsyncStorage.getItem).toHaveBeenCalledWith(
        '@privflow_navigation_state',
      );
      expect(result).toEqual(mockState);
    });

    it('should return undefined if no state is stored', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);

      const result = await restoreNavigationState();

      expect(result).toBeUndefined();
    });

    it('should handle errors gracefully', async () => {
      const mockError = new Error('Storage error');
      (AsyncStorage.getItem as jest.Mock).mockRejectedValueOnce(mockError);

      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();

      const result = await restoreNavigationState();

      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'Failed to restore navigation state:',
        mockError,
      );
      expect(result).toBeUndefined();

      consoleWarnSpy.mockRestore();
    });
  });

  describe('clearNavigationState', () => {
    it('should clear navigation state from AsyncStorage', async () => {
      await clearNavigationState();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(
        '@privflow_navigation_state',
      );
    });

    it('should handle errors gracefully', async () => {
      const mockError = new Error('Storage error');
      (AsyncStorage.removeItem as jest.Mock).mockRejectedValueOnce(mockError);

      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();

      await clearNavigationState();

      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'Failed to clear navigation state:',
        mockError,
      );

      consoleWarnSpy.mockRestore();
    });
  });

  describe('linking configuration', () => {
    it('should have correct prefixes', () => {
      expect(linking.prefixes).toEqual(['privflow://', 'https://privflow.app']);
    });

    it('should define auth routes', () => {
      expect(linking.config?.screens).toHaveProperty('Auth');
      const authScreens = (linking.config?.screens as any)?.Auth?.screens;
      expect(authScreens).toHaveProperty('Onboarding');
      expect(authScreens).toHaveProperty('BiometricAuth');
      expect(authScreens).toHaveProperty('PinSetup');
    });

    it('should define main app routes', () => {
      expect(linking.config?.screens).toHaveProperty('Main');
      const mainScreens = (linking.config?.screens as any)?.Main?.screens;
      expect(mainScreens).toHaveProperty('HomeTab');
      expect(mainScreens).toHaveProperty('CalendarTab');
      expect(mainScreens).toHaveProperty('TasksTab');
      expect(mainScreens).toHaveProperty('EmailTab');
      expect(mainScreens).toHaveProperty('SettingsTab');
    });

    it('should define parametrized routes', () => {
      const calendarScreens = (linking.config?.screens as any)?.Main?.screens
        ?.CalendarTab?.screens;
      expect(calendarScreens?.CalendarEventDetail).toBe(
        'calendar/event/:eventId',
      );

      const taskScreens = (linking.config?.screens as any)?.Main?.screens
        ?.TasksTab?.screens;
      expect(taskScreens?.TaskDetail).toBe('tasks/:taskId');

      const emailScreens = (linking.config?.screens as any)?.Main?.screens
        ?.EmailTab?.screens;
      expect(emailScreens?.EmailDetail).toBe('email/:emailId');
    });
  });
});
