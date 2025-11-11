/**
 * Tests for Screen Protection Utilities
 */

import { Platform } from 'react-native';
import {
  isScreenshotPreventionSupported,
  isScreenCaptureDetectionSupported,
  getScreenProtectionStatus,
  logScreenProtectionInit,
} from '../../utils/screenProtection';
import logger from '../../utils/logger';

// Mock logger to verify logging
jest.mock('../../utils/logger', () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
  },
}));

describe('Screen Protection Utilities', () => {
  let originalPlatform: typeof Platform;

  beforeAll(() => {
    // Save original Platform
    originalPlatform = { ...Platform };
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Restore Platform after each test
    Object.defineProperty(Platform, 'OS', {
      value: originalPlatform.OS,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(Platform, 'Version', {
      value: originalPlatform.Version,
      writable: true,
      configurable: true,
    });
  });

  describe('isScreenshotPreventionSupported', () => {
    it('should return true on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        writable: true,
        configurable: true,
      });
      expect(isScreenshotPreventionSupported()).toBe(true);
    });

    it('should return false on iOS', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      expect(isScreenshotPreventionSupported()).toBe(false);
    });
  });

  describe('isScreenCaptureDetectionSupported', () => {
    it('should return true on iOS 11+ with string version', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: '14.0',
        writable: true,
        configurable: true,
      });
      expect(isScreenCaptureDetectionSupported()).toBe(true);
    });

    it('should return true on iOS 11+ with numeric version', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: 14,
        writable: true,
        configurable: true,
      });
      expect(isScreenCaptureDetectionSupported()).toBe(true);
    });

    it('should return false on iOS 10', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: '10.0',
        writable: true,
        configurable: true,
      });
      expect(isScreenCaptureDetectionSupported()).toBe(false);
    });

    it('should return false on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        writable: true,
        configurable: true,
      });
      expect(isScreenCaptureDetectionSupported()).toBe(false);
    });
  });

  describe('getScreenProtectionStatus', () => {
    it('should return correct status for Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: 33,
        writable: true,
        configurable: true,
      });

      const status = getScreenProtectionStatus();

      expect(status).toEqual({
        platform: 'android',
        screenshotPrevention: true,
        screenCaptureDetection: false,
        backgroundBlur: true,
      });
    });

    it('should return correct status for iOS 14+', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: '14.0',
        writable: true,
        configurable: true,
      });

      const status = getScreenProtectionStatus();

      expect(status).toEqual({
        platform: 'ios',
        screenshotPrevention: false,
        screenCaptureDetection: true,
        backgroundBlur: true,
      });
    });

    it('should return correct status for iOS 10', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: '10.0',
        writable: true,
        configurable: true,
      });

      const status = getScreenProtectionStatus();

      expect(status).toEqual({
        platform: 'ios',
        screenshotPrevention: false,
        screenCaptureDetection: false,
        backgroundBlur: true,
      });
    });
  });

  describe('logScreenProtectionInit', () => {
    it('should log protection status on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        writable: true,
        configurable: true,
      });

      logScreenProtectionInit();

      expect(logger.info).toHaveBeenCalledWith(
        '[ScreenProtection] Initialized with capabilities',
        {
          platform: 'android',
          screenshotPrevention: 'ACTIVE (FLAG_SECURE)',
          screenCaptureDetection: 'NOT SUPPORTED',
          backgroundBlur: 'ACTIVE',
        },
      );
    });

    it('should log protection status on iOS 14+', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: '14.0',
        writable: true,
        configurable: true,
      });

      logScreenProtectionInit();

      expect(logger.info).toHaveBeenCalledWith(
        '[ScreenProtection] Initialized with capabilities',
        {
          platform: 'ios',
          screenshotPrevention: 'NOT SUPPORTED',
          screenCaptureDetection: 'ACTIVE',
          backgroundBlur: 'ACTIVE',
        },
      );
    });

    it('should log protection status on iOS 10', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        writable: true,
        configurable: true,
      });
      Object.defineProperty(Platform, 'Version', {
        value: '10.0',
        writable: true,
        configurable: true,
      });

      logScreenProtectionInit();

      expect(logger.info).toHaveBeenCalledWith(
        '[ScreenProtection] Initialized with capabilities',
        {
          platform: 'ios',
          screenshotPrevention: 'NOT SUPPORTED',
          screenCaptureDetection: 'NOT SUPPORTED',
          backgroundBlur: 'ACTIVE',
        },
      );
    });
  });
});
