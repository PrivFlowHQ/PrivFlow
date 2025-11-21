/**
 * useBackgroundBlur Hook
 *
 * Monitors app state and triggers blur overlay when app goes to background.
 * Prevents sensitive content from appearing in app switcher preview.
 *
 * Usage:
 * ```tsx
 * const isInBackground = useBackgroundBlur();
 * ```
 */

import { useState, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import logger from '../utils/logger';

/**
 * Hook to track when app is in background
 *
 * @returns true when app is in background, false when active
 */
export const useBackgroundBlur = (): boolean => {
  // Start with false to avoid black screen on launch (especially on Android emulators
  // where AppState.currentState may incorrectly report 'inactive' or 'background' initially)
  const [isInBackground, setIsInBackground] = useState<boolean>(false);

  useEffect(() => {
    // Add 100ms delay before checking initial AppState to balance:
    // 1. UX: Avoids black screen on Android emulator launch (where AppState reports wrong state)
    // 2. Security: Still catches legitimate background states quickly enough to protect content
    const timer = setTimeout(() => {
      const currentState = AppState.currentState;
      if (currentState === 'background' || currentState === 'inactive') {
        logger.debug('Background blur initial state detected', {
          appState: currentState,
        });
        setIsInBackground(true);
      }
    }, 100);

    const handleChange = (nextAppState: AppStateStatus) => {
      const shouldBlur =
        nextAppState === 'background' || nextAppState === 'inactive';
      logger.debug('Background blur state changed', {
        appState: nextAppState,
        shouldBlur,
      });
      setIsInBackground(shouldBlur);
    };

    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleChange);
    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, []);

  return isInBackground;
};
