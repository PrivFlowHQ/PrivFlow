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
  // Start as foreground; only flip true on explicit background state
  const [isInBackground, setIsInBackground] = useState<boolean>(false);

  useEffect(() => {
    const handleChange = (nextAppState: AppStateStatus) => {
      const shouldBlur = nextAppState === 'background';
      if (shouldBlur !== isInBackground) {
        logger.debug('Background blur state changed', {
          appState: nextAppState,
          shouldBlur,
        });
        setIsInBackground(shouldBlur);
      }
    };

    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleChange);
    return () => subscription.remove();
  }, [isInBackground]);

  return isInBackground;
};
