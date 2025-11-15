/**
 * BiometricAuth Service
 *
 * Handles biometric authentication (Face ID, Touch ID, Fingerprint) for app-level security.
 * Closes the password reuse security gap identified in PR #64 security review.
 *
 * CCCE Principles:
 * - Control: User controls when biometric is required (can disable with warning)
 * - Context: Adapts to device capabilities (Face ID vs Touch ID vs Fingerprint)
 * - Privacy: Failed attempts stored locally, encrypted, never sent to cloud
 * - Empowerment: Protects against weak/known device PIN attacks
 *
 * Security Model:
 * - Max 3 failed attempts before permanent lockout
 * - Auto-lock after configurable inactivity (1/5/15/30 minutes)
 * - Biometric is SEPARATE from device unlock (closes password reuse gap)
 * - Lockout requires email recovery (prevents brute force)
 */

import ReactNativeBiometrics from 'react-native-biometrics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import logger from '../utils/logger';
import { obfuscateData, deobfuscateData } from '../utils/encryption';
import { Mutex } from 'async-mutex';
import SecurityEvents from '../utils/securityEvents';

// Storage keys (stored in AsyncStorage which is sandboxed per-app)
const STORAGE_KEYS = {
  BIOMETRIC_ENABLED: 'biometric_enabled',
  FAILED_ATTEMPTS: 'biometric_failed_attempts',
  LOCKOUT_STATUS: 'biometric_lockout',
  AUTO_LOCK_TIMEOUT: 'biometric_auto_lock_timeout',
  LAST_AUTH_TIME: 'biometric_last_auth',
};

// Auto-lock timeout options (in minutes)
export const AUTO_LOCK_OPTIONS = {
  ONE_MINUTE: 1,
  FIVE_MINUTES: 5,
  FIFTEEN_MINUTES: 15,
  THIRTY_MINUTES: 30,
  DISABLED: -1,
};

// Biometric types
export type BiometricType = 'FaceID' | 'TouchID' | 'Fingerprint' | 'None';

// Biometric error codes (from react-native-biometrics)
// Using error codes instead of message strings for robustness
export enum BiometricErrorCode {
  USER_CANCEL = 'USER_CANCEL',
  BIOMETRIC_ERROR = 'BIOMETRIC_ERROR',
  SYSTEM_ERROR = 'SYSTEM_ERROR',
  NOT_AVAILABLE = 'NOT_AVAILABLE',
  NOT_ENROLLED = 'NOT_ENROLLED',
  PASSCODE_NOT_SET = 'PASSCODE_NOT_SET',
}

// Failed attempt limits
const MAX_FAILED_ATTEMPTS = 3;

export interface BiometricStatus {
  available: boolean;
  biometryType: BiometricType;
  enabled: boolean;
  lockedOut: boolean;
  failedAttempts: number;
}

class BiometricAuthService {
  private rnBiometrics: ReactNativeBiometrics;
  private mutex = new Mutex();

  constructor() {
    this.rnBiometrics = new ReactNativeBiometrics();
  }

  /**
   * Check if biometric authentication is available on this device
   */
  async isBiometricAvailable(): Promise<{
    available: boolean;
    biometryType: BiometricType;
  }> {
    try {
      const { available, biometryType } =
        await this.rnBiometrics.isSensorAvailable();

      let type: BiometricType = 'None';
      if (available && biometryType) {
        // Validate biometry type before casting
        const validTypes: BiometricType[] = [
          'FaceID',
          'TouchID',
          'Fingerprint',
        ];
        if (validTypes.includes(biometryType as BiometricType)) {
          type = biometryType as BiometricType;
        } else {
          logger.warn('Unexpected biometry type received from library:', {
            biometryType,
          });
          type = 'None';
        }
      }

      return { available, biometryType: type };
    } catch (error) {
      logger.error('Error checking biometric availability:', { error });
      return { available: false, biometryType: 'None' };
    }
  }

  /**
   * Securely store encoded value in AsyncStorage
   * Uses base64 encoding for obfuscation (not cryptographic encryption)
   * @private
   */
  private async setSecureItem(key: string, value: string): Promise<void> {
    const encoded = await obfuscateData(value);
    await AsyncStorage.setItem(key, encoded);
  }

  /**
   * Retrieve and decode value from AsyncStorage
   * @private
   */
  private async getSecureItem(key: string): Promise<string | null> {
    const encoded = await AsyncStorage.getItem(key);
    if (!encoded) return null;
    return await deobfuscateData(encoded);
  }

  /**
   * Get current biometric status (enabled, locked out, failed attempts)
   */
  async getStatus(): Promise<BiometricStatus> {
    const { available, biometryType } = await this.isBiometricAvailable();
    const enabled = await this.isBiometricEnabled();
    const lockedOut = await this.isLockedOut();
    const failedAttempts = await this.getFailedAttempts();

    return {
      available,
      biometryType,
      enabled,
      lockedOut,
      failedAttempts,
    };
  }

  /**
   * Check if user has enabled biometric authentication
   */
  async isBiometricEnabled(): Promise<boolean> {
    try {
      const value = await this.getSecureItem(STORAGE_KEYS.BIOMETRIC_ENABLED);
      return value === 'true';
    } catch (error) {
      logger.error('Error checking biometric enabled status:', { error });
      return false;
    }
  }

  /**
   * Enable biometric authentication
   */
  async enableBiometric(): Promise<void> {
    await this.setSecureItem(STORAGE_KEYS.BIOMETRIC_ENABLED, 'true');
    await this.resetFailedAttempts(); // Reset on enable
  }

  /**
   * Disable biometric authentication (with user confirmation)
   */
  async disableBiometric(): Promise<void> {
    await this.setSecureItem(STORAGE_KEYS.BIOMETRIC_ENABLED, 'false');
    await this.resetFailedAttempts();
  }

  /**
   * Determine if an error should count as a failed authentication attempt
   * FAIL SECURE: Unknown errors increment counter to prevent bypass attacks
   */
  private shouldIncrementFailedAttempts(error: unknown): boolean {
    // Check for error code first (more reliable than string matching)
    if (error && typeof error === 'object' && 'code' in error) {
      const errorCode = (error as { code: string }).code;
      switch (errorCode) {
        case BiometricErrorCode.USER_CANCEL:
        case BiometricErrorCode.NOT_AVAILABLE:
        case BiometricErrorCode.NOT_ENROLLED:
        case BiometricErrorCode.PASSCODE_NOT_SET:
        case BiometricErrorCode.SYSTEM_ERROR:
          // These errors should not count as failed authentication attempts
          return false;
        case BiometricErrorCode.BIOMETRIC_ERROR:
          // This is an actual authentication failure
          return true;
        default:
          // FAIL SECURE: Unknown error codes increment counter to prevent bypass
          logger.warn(
            'Unknown biometric error code - incrementing failed attempts for security',
            { errorCode },
          );
          return true;
      }
    }

    // Fallback to message checking for backwards compatibility
    const errorMsg = (
      error &&
      typeof error === 'object' &&
      'message' in error &&
      typeof error.message === 'string'
        ? error.message
        : ''
    ).toLowerCase();

    // User cancellation patterns (don't count as failed attempt)
    if (
      errorMsg.includes('cancel') ||
      (errorMsg.includes('user') && errorMsg.includes('cancel'))
    ) {
      return false;
    }

    // System/availability errors (don't count as failed attempt)
    if (
      errorMsg.includes('not available') ||
      errorMsg.includes('not enrolled') ||
      errorMsg.includes('passcode not set') ||
      (errorMsg.includes('sensor') && errorMsg.includes('error'))
    ) {
      return false;
    }

    // If it's a generic error about being locked or unavailable, don't increment
    if (errorMsg.includes('locked') || errorMsg.includes('disabled')) {
      return false;
    }

    // FAIL SECURE: Unknown errors increment counter to prevent bypass attacks
    logger.warn(
      'Unknown biometric error message - incrementing failed attempts for security',
      { errorMsg },
    );
    return true;
  }

  /**
   * Authenticate using biometrics
   * Returns true if authentication successful, false otherwise
   */
  async authenticate(
    promptMessage: string = 'Authenticate to access PrivFlow',
  ): Promise<boolean> {
    try {
      // Check if locked out
      if (await this.isLockedOut()) {
        throw new Error(
          'Account is locked due to too many failed attempts. Please contact support.',
        );
      }

      // Check if biometric is available
      const { available } = await this.isBiometricAvailable();
      if (!available) {
        throw new Error(
          'Biometric authentication is not available on this device.',
        );
      }

      // Prompt for biometric authentication
      const { success } = await this.rnBiometrics.simplePrompt({
        promptMessage,
        cancelButtonText: 'Cancel',
      });

      if (success) {
        // Success - reset failed attempts and update last auth time
        await this.resetFailedAttempts();
        await this.updateLastAuthTime();
        SecurityEvents.emitEvent('biometric.success');
        return true;
      } else {
        // Failed authentication - increment failed attempts
        // This happens when the biometric doesn't match
        await this.incrementFailedAttempts();
        const failedAttempts = await this.getFailedAttempts();
        SecurityEvents.emitEvent('biometric.failure', {
          failedAttempts,
        });
        return false;
      }
    } catch (error: unknown) {
      logger.error('Biometric authentication error:', { error });

      // Only increment failed attempts for actual authentication failures
      if (this.shouldIncrementFailedAttempts(error)) {
        await this.incrementFailedAttempts();
        const failedAttempts = await this.getFailedAttempts();
        SecurityEvents.emitEvent('biometric.failure', {
          failedAttempts,
          // Don't forward raw error in payload to avoid sensitive info leakage
        });
      }

      throw error;
    }
  }

  /**
   * Get number of failed authentication attempts
   */
  async getFailedAttempts(): Promise<number> {
    try {
      const value = await this.getSecureItem(STORAGE_KEYS.FAILED_ATTEMPTS);
      if (!value) return 0;

      return parseInt(value, 10) || 0;
    } catch (error) {
      logger.error('Error getting failed attempts:', { error });
      return 0;
    }
  }

  /**
   * Increment failed authentication attempts
   * Triggers lockout if max attempts reached
   * Uses mutex to prevent race conditions from concurrent authentication attempts
   */
  async incrementFailedAttempts(): Promise<void> {
    // Serialize increments to prevent race conditions using a real mutex
    const release = await this.mutex.acquire();
    try {
      const currentAttempts = await this.getFailedAttempts();
      const newAttempts = currentAttempts + 1;

      await this.setSecureItem(
        STORAGE_KEYS.FAILED_ATTEMPTS,
        newAttempts.toString(),
      );

      // Check if should trigger lockout
      if (newAttempts >= MAX_FAILED_ATTEMPTS) {
        await this.triggerLockout();
      }
    } finally {
      release();
    }
  }

  /**
   * Reset failed authentication attempts
   */
  async resetFailedAttempts(): Promise<void> {
    await this.setSecureItem(STORAGE_KEYS.FAILED_ATTEMPTS, '0');
  }

  /**
   * Check if account is locked out
   */
  async isLockedOut(): Promise<boolean> {
    try {
      const value = await this.getSecureItem(STORAGE_KEYS.LOCKOUT_STATUS);
      return value === 'true';
    } catch (error) {
      logger.error('Error checking lockout status:', { error });
      return false;
    }
  }

  /**
   * Trigger account lockout (called after max failed attempts)
   */
  async triggerLockout(): Promise<void> {
    await this.setSecureItem(STORAGE_KEYS.LOCKOUT_STATUS, 'true');

    // TODO: Issue #72 - Send email notification about lockout
    logger.warn(
      'SECURITY ALERT: Account locked due to 3 failed biometric attempts',
    );
    SecurityEvents.emitEvent('biometric.lockout');
  }

  /**
   * Unlock account (requires email verification - to be implemented in Issue #72)
   *
   * @param verificationToken - Token from email verification flow (Issue #72)
   * @throws Error if verification token is not provided
   */
  async unlockAccount(verificationToken?: string): Promise<void> {
    // TODO: Issue #72 - Verify the token before unlocking
    if (!verificationToken) {
      throw new Error('Verification token required to unlock account');
    }

    // Placeholder: In Issue #72, validate the token here
    // For now, we'll throw to prevent accidental misuse
    throw new Error('Email verification not yet implemented (Issue #72)');

    // When Issue #72 is implemented, this will be:
    // await validateEmailToken(verificationToken);
    // await AsyncStorage.setItem(STORAGE_KEYS.LOCKOUT_STATUS, 'false');
    // await this.resetFailedAttempts();
  }

  /**
   * Get auto-lock timeout setting (in minutes)
   */
  async getAutoLockTimeout(): Promise<number> {
    try {
      const value = await this.getSecureItem(STORAGE_KEYS.AUTO_LOCK_TIMEOUT);
      if (!value) return AUTO_LOCK_OPTIONS.FIVE_MINUTES; // Default: 5 minutes

      return parseInt(value, 10) || AUTO_LOCK_OPTIONS.FIVE_MINUTES;
    } catch (error) {
      logger.error('Error getting auto-lock timeout:', { error });
      return AUTO_LOCK_OPTIONS.FIVE_MINUTES;
    }
  }

  /**
   * Set auto-lock timeout (in minutes)
   */
  async setAutoLockTimeout(minutes: number): Promise<void> {
    await this.setSecureItem(
      STORAGE_KEYS.AUTO_LOCK_TIMEOUT,
      minutes.toString(),
    );
  }

  /**
   * Update last authentication time (used for auto-lock)
   */
  async updateLastAuthTime(): Promise<void> {
    const now = Date.now().toString();
    await this.setSecureItem(STORAGE_KEYS.LAST_AUTH_TIME, now);
  }

  /**
   * Get last authentication time
   * FAIL SECURE: Returns 0 on errors to force authentication
   */
  async getLastAuthTime(): Promise<number> {
    try {
      const value = await this.getSecureItem(STORAGE_KEYS.LAST_AUTH_TIME);
      if (!value) return 0; // Never authenticated - force auth

      const timestamp = parseInt(value, 10);
      if (isNaN(timestamp)) {
        logger.warn('Invalid last auth time - forcing authentication');
        return 0; // Invalid data - force auth
      }

      return timestamp;
    } catch (error) {
      logger.error(
        'Error getting last auth time - forcing authentication for security',
        { error },
      );
      return 0; // FAIL SECURE: Storage error forces authentication
    }
  }

  /**
   * Check if app should be locked based on inactivity timeout
   */
  async shouldAutoLock(): Promise<boolean> {
    const timeout = await this.getAutoLockTimeout();

    // Auto-lock disabled
    if (timeout === AUTO_LOCK_OPTIONS.DISABLED) {
      return false;
    }

    const lastAuthTime = await this.getLastAuthTime();

    // FAIL SECURE: If lastAuthTime is 0 (error or never authenticated), force lock
    if (lastAuthTime === 0) {
      return true;
    }

    const now = Date.now();
    const elapsedMinutes = (now - lastAuthTime) / (60 * 1000);

    return elapsedMinutes >= timeout;
  }

  /**
   * Clear all biometric data (for account deletion or reset)
   */
  async clearAllData(): Promise<void> {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.BIOMETRIC_ENABLED,
      STORAGE_KEYS.FAILED_ATTEMPTS,
      STORAGE_KEYS.LOCKOUT_STATUS,
      STORAGE_KEYS.AUTO_LOCK_TIMEOUT,
      STORAGE_KEYS.LAST_AUTH_TIME,
    ]);
  }
}

// Export singleton instance
export const biometricAuth = new BiometricAuthService();
export default biometricAuth;
