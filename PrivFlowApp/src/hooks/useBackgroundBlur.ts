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

/**
 * Hook to track when app is in background
 *
 * @returns true when app is in background, false when active
 */
export const useBackgroundBlur = (): boolean => {
  const [isInBackground, setIsInBackground] = useState<boolean>(false);

  useEffect(() => {
    // Initialize state
    const currentState = AppState.currentState;
    setIsInBackground(currentState !== 'active');

    // Listen for app state changes
    const subscription = AppState.addEventListener(
      'change',
      (nextAppState: AppStateStatus) => {
        // App is in background if not active
        setIsInBackground(nextAppState !== 'active');
      },
    );

    // Cleanup listener on unmount
    return () => {
      subscription.remove();
    };
  }, []);

  return isInBackground;
};
