/**
 * PrivacyBlur Component
 *
 * Full-screen blur overlay that appears when app goes to background.
 * Prevents sensitive content from appearing in app switcher preview.
 *
 * Features:
 * - Automatic activation when app backgrounds
 * - Configurable blur intensity
 * - Zero performance impact when not visible
 * - Native blur on iOS, fallback on Android
 *
 * Usage:
 * ```tsx
 * <PrivacyBlur />
 * ```
 */

import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { useBackgroundBlur } from '../hooks/useBackgroundBlur';

interface PrivacyBlurProps {
  /**
   * Blur intensity (0-100)
   * @default 90
   */
  blurAmount?: number;

  /**
   * Blur type for iOS
   * @default 'light'
   */
  blurType?: 'dark' | 'light' | 'xlight';
}

/**
 * Full-screen blur overlay for privacy protection
 */
export const PrivacyBlur: React.FC<PrivacyBlurProps> = ({
  blurAmount = 90,
  blurType = 'light',
}) => {
  const isInBackground = useBackgroundBlur();

  useEffect(() => {
    // Debug visibility log when enabled via global flag
    const flag = (globalThis as any).__PRIVFLOW_DEBUG_VISUAL__;
    if (flag) {
      // Lazy import to avoid cyclic import early
      import('../utils/logger')
        .then(({ default: logger }) => {
          logger.debug('PrivacyBlur visibility changed', { isInBackground });
        })
        .catch(e => {
          console.warn('Failed to load logger for PrivacyBlur debug', e);
        });
    }
  }, [isInBackground]);

  // Only render when app is in background
  if (!isInBackground) {
    return null;
  }

  return (
    <View
      style={styles.container}
      pointerEvents="none"
      accessibilityLabel="Privacy screen overlay"
      accessibilityRole="none"
    >
      <BlurView
        style={styles.absolute}
        blurType={blurType}
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor="white"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999, // Ensure blur is on top of all content
  },
  absolute: {
    ...StyleSheet.absoluteFillObject,
  },
});
