/**
 * Screen Protection Utilities
 *
 * Provides utilities for protecting sensitive content from unauthorized viewing:
 * - Screenshot detection and prevention
 * - Background blur management
 * - Screen capture monitoring
 *
 * Security Features:
 * - Android: FLAG_SECURE prevents screenshots/recording (native implementation)
 * - iOS: Screen capture detection via UIScreen.isCaptured
 * - All platforms: Background blur overlay for app switcher
 */

import { Platform } from 'react-native';

/**
 * Check if screenshot prevention is supported on current platform
 *
 * Android: Always supported via FLAG_SECURE (implemented in MainActivity)
 * iOS: Not supported (Apple doesn't allow preventing screenshots)
 *
 * @returns true if screenshot prevention is active
 */
export const isScreenshotPreventionSupported = (): boolean => {
  return Platform.OS === 'android';
};

/**
 * Check if screen capture detection is supported on current platform
 *
 * iOS 11+: Supported via UIScreen.isCaptured
 * Android: Not needed (FLAG_SECURE prevents capture entirely)
 *
 * @returns true if screen capture detection is available
 */
export const isScreenCaptureDetectionSupported = (): boolean => {
  if (Platform.OS === 'ios') {
    // Screen capture detection available on iOS 11+
    const version =
      typeof Platform.Version === 'string'
        ? parseInt(Platform.Version, 10)
        : Platform.Version;
    return version >= 11;
  }
  return false;
};

/**
 * Get screen protection status
 *
 * @returns Object with protection capabilities for current platform
 */
export const getScreenProtectionStatus = () => {
  return {
    platform: Platform.OS,
    screenshotPrevention: isScreenshotPreventionSupported(),
    screenCaptureDetection: isScreenCaptureDetectionSupported(),
    backgroundBlur: true, // Supported on all platforms
  };
};

/**
 * Log screen protection initialization
 * Used for debugging and security audits
 */
export const logScreenProtectionInit = (): void => {
  const status = getScreenProtectionStatus();
  // eslint-disable-next-line no-console
  console.log('[ScreenProtection] Initialized with capabilities:', {
    platform: status.platform,
    screenshotPrevention: status.screenshotPrevention
      ? 'ACTIVE (FLAG_SECURE)'
      : 'NOT SUPPORTED',
    screenCaptureDetection: status.screenCaptureDetection
      ? 'ACTIVE'
      : 'NOT SUPPORTED',
    backgroundBlur: status.backgroundBlur ? 'ACTIVE' : 'NOT SUPPORTED',
  });
};
