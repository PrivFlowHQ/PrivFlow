/**
 * BiometricAuth Service Tests
 *
 * Tests all biometric authentication functionality including:
 * - Availability checks
 * - Authentication success/failure
 * - Failed attempt tracking
 * - Lockout mechanism
 * - Auto-lock timeout
 */

import biometricAuth, { AUTO_LOCK_OPTIONS } from '../../services/BiometricAuth';
import ReactNativeBiometrics from 'react-native-biometrics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import base64 from 'react-native-base64';

// Mock dependencies
jest.mock('react-native-biometrics');
jest.mock('@react-native-async-storage/async-storage');

// Helper to encode values for encrypted storage (base64)
const encodeValue = (value: string): string => {
  return base64.encode(value);
};

describe('BiometricAuth Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Clear AsyncStorage before each test
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
  });

  describe('isBiometricAvailable', () => {
    it('should return true and biometry type when biometric is available', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });

      const result = await biometricAuth.isBiometricAvailable();

      expect(result).toEqual({
        available: true,
        biometryType: 'FaceID',
      });
    });

    it('should return false when biometric is not available', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: false,
        biometryType: undefined,
      });

      const result = await biometricAuth.isBiometricAvailable();

      expect(result).toEqual({
        available: false,
        biometryType: 'None',
      });
    });

    it('should handle errors gracefully', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest
        .fn()
        .mockRejectedValue(new Error('Sensor error'));

      const result = await biometricAuth.isBiometricAvailable();

      expect(result).toEqual({
        available: false,
        biometryType: 'None',
      });
    });
  });

  describe('getStatus', () => {
    it('should return comprehensive biometric status', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'TouchID',
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('enabled'))
          return Promise.resolve(encodeValue('true'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('1'));
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        return Promise.resolve(null);
      });

      const status = await biometricAuth.getStatus();

      expect(status).toEqual({
        available: true,
        biometryType: 'TouchID',
        enabled: true,
        lockedOut: false,
        failedAttempts: 1,
      });
    });
  });

  describe('authenticate', () => {
    it('should return true on successful authentication', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockResolvedValue({
        success: true,
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        return Promise.resolve(null);
      });

      const result = await biometricAuth.authenticate('Test prompt');

      expect(result).toBe(true);
      expect(mockBiometrics.prototype.simplePrompt).toHaveBeenCalledWith({
        promptMessage: 'Test prompt',
        cancelButtonText: 'Cancel',
      });
      // Should reset failed attempts on success
      expect(AsyncStorage.setItem).toHaveBeenCalled();
    });

    it('should return false on failed authentication', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockResolvedValue({
        success: false,
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('0'));
        return Promise.resolve(null);
      });

      const result = await biometricAuth.authenticate();

      expect(result).toBe(false);
      // Should increment failed attempts
      expect(AsyncStorage.setItem).toHaveBeenCalled();
    });

    it('should throw error when locked out', async () => {
      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('true'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toThrow('locked');
    });

    it('should throw error when biometric not available', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: false,
        biometryType: undefined,
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toThrow(
        'not available',
      );
    });

    it('should not increment failed attempts on user cancellation with error code', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockRejectedValue({
        code: 'USER_CANCEL',
        message: 'User cancelled biometric authentication',
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('1'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toMatchObject({
        code: 'USER_CANCEL',
      });

      // Should NOT increment failed attempts (check that only 1 setItem call was made for fetching, not updating)
      const setItemCalls = (AsyncStorage.setItem as jest.Mock).mock.calls as [
        string,
        string,
      ][];
      const failedAttemptsCalls = setItemCalls.filter(call =>
        call[0].includes('failed_attempts'),
      );
      expect(failedAttemptsCalls.length).toBe(0); // No increment
    });

    it('should not increment failed attempts on biometric not available error', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockRejectedValue({
        code: 'NOT_AVAILABLE',
        message: 'Biometric sensor not available',
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('1'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toMatchObject({
        code: 'NOT_AVAILABLE',
      });

      // Should NOT increment failed attempts
      const setItemCalls = (AsyncStorage.setItem as jest.Mock).mock.calls as [
        string,
        string,
      ][];
      const failedAttemptsCalls = setItemCalls.filter(call =>
        call[0].includes('failed_attempts'),
      );
      expect(failedAttemptsCalls.length).toBe(0);
    });

    it('should increment failed attempts on actual biometric authentication failure', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockRejectedValue({
        code: 'BIOMETRIC_ERROR',
        message: 'Biometric authentication failed',
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('1'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toMatchObject({
        code: 'BIOMETRIC_ERROR',
      });

      // Should increment failed attempts
      const setItemCalls = (AsyncStorage.setItem as jest.Mock).mock.calls as [
        string,
        string,
      ][];
      const failedAttemptsCalls = setItemCalls.filter(call =>
        call[0].includes('failed_attempts'),
      );
      expect(failedAttemptsCalls.length).toBeGreaterThan(0);
    });

    it('should increment failed attempts for unknown error codes (fail-secure)', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockRejectedValue({
        code: 'UNKNOWN_ERROR_CODE',
        message: 'Some unknown error',
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('1'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toMatchObject({
        code: 'UNKNOWN_ERROR_CODE',
      });

      // SHOULD increment failed attempts (fail-secure approach)
      const setItemCalls = (AsyncStorage.setItem as jest.Mock).mock.calls as [
        string,
        string,
      ][];
      const failedAttemptsCalls = setItemCalls.filter(call =>
        call[0].includes('failed_attempts'),
      );
      expect(failedAttemptsCalls.length).toBeGreaterThan(0);
    });

    it('should handle errors with no error code using message fallback', async () => {
      const mockBiometrics = ReactNativeBiometrics as jest.Mocked<
        typeof ReactNativeBiometrics
      >;
      mockBiometrics.prototype.isSensorAvailable = jest.fn().mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
      });
      mockBiometrics.prototype.simplePrompt = jest.fn().mockRejectedValue({
        message: 'User canceled authentication',
      });

      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('lockout'))
          return Promise.resolve(encodeValue('false'));
        if (key.includes('failed_attempts'))
          return Promise.resolve(encodeValue('1'));
        return Promise.resolve(null);
      });

      await expect(biometricAuth.authenticate()).rejects.toMatchObject({
        message: 'User canceled authentication',
      });

      // Should NOT increment failed attempts (cancellation detected via message)
      const setItemCalls = (AsyncStorage.setItem as jest.Mock).mock.calls as [
        string,
        string,
      ][];
      const failedAttemptsCalls = setItemCalls.filter(call =>
        call[0].includes('failed_attempts'),
      );
      expect(failedAttemptsCalls.length).toBe(0);
    });
  });

  describe('Failed Attempts & Lockout', () => {
    it('should track failed attempts correctly', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(encodeValue('2'));

      const attempts = await biometricAuth.getFailedAttempts();
      expect(attempts).toBe(2);
    });

    it('should increment failed attempts', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(encodeValue('1'));

      await biometricAuth.incrementFailedAttempts();

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        expect.stringContaining('failed_attempts'),
        expect.any(String),
      );
    });

    it('should trigger lockout after 3 failed attempts', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(encodeValue('2'));

      await biometricAuth.incrementFailedAttempts();

      // Should have set lockout status
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        expect.stringContaining('lockout'),
        expect.any(String),
      );
    });

    it('should reset failed attempts', async () => {
      await biometricAuth.resetFailedAttempts();

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        expect.stringContaining('failed_attempts'),
        expect.any(String),
      );
    });

    it('should check lockout status correctly', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
        encodeValue('true'),
      );

      const isLocked = await biometricAuth.isLockedOut();
      expect(isLocked).toBe(true);
    });

    it('should throw error when unlocking account without verification token', async () => {
      await expect(biometricAuth.unlockAccount()).rejects.toThrow(
        'Verification token required to unlock account',
      );
    });

    it('should throw error when unlocking account (not yet implemented)', async () => {
      await expect(biometricAuth.unlockAccount('test-token')).rejects.toThrow(
        'Email verification not yet implemented (Issue #72)',
      );
    });
  });

  describe('Auto-Lock Timeout', () => {
    it('should get default auto-lock timeout', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const timeout = await biometricAuth.getAutoLockTimeout();
      expect(timeout).toBe(AUTO_LOCK_OPTIONS.FIVE_MINUTES);
    });

    it('should set and get custom auto-lock timeout', async () => {
      await biometricAuth.setAutoLockTimeout(AUTO_LOCK_OPTIONS.FIFTEEN_MINUTES);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        expect.stringContaining('auto_lock_timeout'),
        expect.any(String),
      );
    });

    it('should detect when auto-lock should trigger', async () => {
      // Set last auth time to 10 minutes ago
      const tenMinutesAgo = Date.now() - 10 * 60 * 1000;
      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('last_auth'))
          return Promise.resolve(encodeValue(tenMinutesAgo.toString()));
        if (key.includes('auto_lock_timeout'))
          return Promise.resolve(encodeValue('5')); // 5 min timeout
        return Promise.resolve(null);
      });

      const shouldLock = await biometricAuth.shouldAutoLock();
      expect(shouldLock).toBe(true);
    });

    it('should not auto-lock within timeout window', async () => {
      // Set last auth time to 2 minutes ago
      const twoMinutesAgo = Date.now() - 2 * 60 * 1000;
      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('last_auth'))
          return Promise.resolve(encodeValue(twoMinutesAgo.toString()));
        if (key.includes('auto_lock_timeout'))
          return Promise.resolve(encodeValue('5')); // 5 min timeout
        return Promise.resolve(null);
      });

      const shouldLock = await biometricAuth.shouldAutoLock();
      expect(shouldLock).toBe(false);
    });

    it('should not auto-lock when disabled', async () => {
      (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key.includes('auto_lock_timeout'))
          return Promise.resolve(encodeValue('-1')); // Disabled
        return Promise.resolve(null);
      });

      const shouldLock = await biometricAuth.shouldAutoLock();
      expect(shouldLock).toBe(false);
    });
  });

  describe('Enable/Disable Biometric', () => {
    it('should enable biometric authentication', async () => {
      await biometricAuth.enableBiometric();

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        expect.stringContaining('biometric_enabled'),
        expect.any(String),
      );
    });

    it('should disable biometric authentication', async () => {
      await biometricAuth.disableBiometric();

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        expect.stringContaining('biometric_enabled'),
        expect.any(String),
      );
    });

    it('should check if biometric is enabled', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
        encodeValue('true'),
      );

      const isEnabled = await biometricAuth.isBiometricEnabled();
      expect(isEnabled).toBe(true);
    });
  });

  describe('clearAllData', () => {
    it('should clear all biometric data', async () => {
      await biometricAuth.clearAllData();

      expect(AsyncStorage.multiRemove).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.stringContaining('biometric_enabled'),
          expect.stringContaining('failed_attempts'),
          expect.stringContaining('lockout'),
          expect.stringContaining('auto_lock_timeout'),
          expect.stringContaining('last_auth'),
        ]),
      );
    });
  });
});
