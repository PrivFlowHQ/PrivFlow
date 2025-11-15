/**
 * BiometricPrompt Component
 *
 * Triggers biometric authentication on app launch and handles auto-lock.
 * Implements CCCE principles - gives user control while empowering security.
 *
 * Features:
 * - Biometric prompt on app launch (if enabled)
 * - Auto-lock after inactivity timeout
 * - Failed attempt tracking with lockout
 * - Locked out user UI with recovery instructions
 */

/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  AppState,
  AppStateStatus,
  Alert,
  TouchableOpacity,
} from 'react-native';
import biometricAuth from '../services/BiometricAuth';
import type { BiometricStatus } from '../services/BiometricAuth';
import { APP_INFO } from '../constants/AppInfo';
import logger from '../utils/logger';
import { t } from '../utils/i18n';
import {
  MAX_UI_RETRY_ATTEMPTS,
  classifyBiometricError,
  shouldPromptOnForeground,
  remainingAttempts,
  canRetry,
} from '../services/BiometricAuthPolicy';

interface BiometricPromptProps {
  children: React.ReactNode;
  onAuthenticated?: () => void;
  onLockout?: () => void;
}

export const BiometricPrompt: React.FC<BiometricPromptProps> = ({
  children,
  onAuthenticated,
  onLockout,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState<BiometricStatus | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const MAX_RETRY_ATTEMPTS = MAX_UI_RETRY_ATTEMPTS;

  /**
   * Load biometric status and check if authentication is required
   */
  useEffect(() => {
    loadBiometricStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Handle app state changes (foreground/background) for auto-lock
   */
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => subscription.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const loadBiometricStatus = async () => {
    try {
      const currentStatus = await biometricAuth.getStatus();
      setStatus(currentStatus);

      // Check if biometric is enabled
      if (!currentStatus.enabled) {
        // Biometric disabled - allow access
        setIsAuthenticated(true);
        setIsLoading(false);
        onAuthenticated?.();
        return;
      }

      // Check if locked out
      if (currentStatus.lockedOut) {
        setIsAuthenticated(false);
        setIsLoading(false);
        onLockout?.();
        return;
      }

      // Check if should auto-lock (app reopened after timeout)
      const shouldLock = await biometricAuth.shouldAutoLock();
      if (shouldLock) {
        // Require authentication
        setIsAuthenticated(false);
        setIsLoading(false);
        await promptBiometric();
      } else {
        // Within timeout window - allow access
        setIsAuthenticated(true);
        setIsLoading(false);
        onAuthenticated?.();
      }
    } catch (error) {
      logger.error('Error loading biometric status', { error });
      setIsLoading(false);
      // On error, keep user locked out and show error message
      setIsAuthenticated(false);
      Alert.alert(t('biometric.error.title'), t('biometric.error.message'));
    }
  };

  const handleAppStateChange = async (nextAppState: AppStateStatus) => {
    try {
      // Simplified foreground detection: any transition to active triggers status check.
      if (nextAppState === 'active') {
        const currentStatus = await biometricAuth.getStatus();

        // Only check auto-lock if already authenticated and biometric enabled
        if (isAuthenticated && currentStatus.enabled) {
          const shouldLock = await biometricAuth.shouldAutoLock();
          if (
            shouldPromptOnForeground(
              isAuthenticated,
              currentStatus.enabled,
              shouldLock,
            )
          ) {
            setIsAuthenticated(false);
            await promptBiometric();
          }
        }
      }

      // App going to background - update last auth time
      if (nextAppState === 'background' && isAuthenticated) {
        await biometricAuth.updateLastAuthTime();
      }
    } catch (error) {
      logger.error(
        'BiometricPrompt: AppState transition error, forcing re-auth',
        { error },
      );
      // Fail secure - force re-authentication on any error
      setIsAuthenticated(false);
    }
  };

  const promptBiometric = async () => {
    try {
      const success = await biometricAuth.authenticate('Unlock PrivFlow');

      if (success) {
        setIsAuthenticated(true);
        setRetryCount(0); // Reset retry counter on success
        onAuthenticated?.();
      } else {
        // Check if locked out after failed attempt
        const currentStatus = await biometricAuth.getStatus();
        setStatus(currentStatus);

        if (currentStatus.lockedOut) {
          onLockout?.();
          showLockoutAlert();
        } else {
          // Show remaining attempts (use default max from policy)
          const remaining = remainingAttempts(currentStatus.failedAttempts);
          const canTry = canRetry(retryCount, MAX_RETRY_ATTEMPTS);

          Alert.alert(
            t('biometric.failed.title'),
            t('biometric.failed.message', { remaining }),
            [
              canTry
                ? {
                    text: t('tryAgain'),
                    onPress: () => {
                      setRetryCount(retryCount + 1);
                      promptBiometric();
                    },
                  }
                : {
                    text: t('contactSupport'),
                    onPress: () => {
                      Alert.alert(
                        t('contactSupport'),
                        `Please contact ${APP_INFO.contact.supportEmail} for assistance.`,
                      );
                    },
                  },
              { text: t('cancel'), style: 'cancel' },
            ],
          );
        }
      }
    } catch (error: unknown) {
      logger.error('Biometric authentication error', { error });

      const canTry = canRetry(retryCount, MAX_RETRY_ATTEMPTS);

      // Handle specific errors
      const errType = classifyBiometricError(error);
      if (errType === 'locked') {
        // Keep UI and consumers in sync with a locked-out state
        setStatus(prev =>
          prev
            ? { ...prev, lockedOut: true }
            : {
                available: true,
                enabled: true,
                lockedOut: true,
                failedAttempts: 3,
                biometryType: 'None',
              },
        );
        onLockout?.();
        showLockoutAlert();
        return;
      } else if (errType === 'unavailable') {
        Alert.alert(
          t('biometric.unavailable.title'),
          t('biometric.unavailable.message'),
          [{ text: t('ok') }],
        );
        return;
      }

      // Generic error with retry limit
      Alert.alert(t('biometric.error.title'), t('biometric.error.message'), [
        canTry
          ? {
              text: t('tryAgain'),
              onPress: () => {
                setRetryCount(retryCount + 1);
                promptBiometric();
              },
            }
          : {
              text: t('contactSupport'),
              onPress: () => {
                Alert.alert(
                  t('contactSupport'),
                  `Please contact ${APP_INFO.contact.supportEmail} for assistance.`,
                );
              },
            },
        { text: t('cancel'), style: 'cancel' },
      ]);
    }
  };

  const showLockoutAlert = () => {
    Alert.alert(t('biometric.locked.title'), t('biometric.locked.message'), [
      { text: t('ok') },
    ]);
  };

  // Loading state
  if (isLoading) {
    return (
      <View
        style={styles.container}
        accessibilityRole="progressbar"
        accessibilityLabel="Loading biometric status"
      >
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Locked out state
  if (status?.lockedOut) {
    return (
      <View
        style={styles.container}
        accessibilityRole="alert"
        accessibilityLabel="Account locked. Contact support to unlock."
      >
        <View style={styles.lockoutContainer}>
          <Text style={styles.lockoutTitle}>🔒 Account Locked</Text>
          <Text style={styles.lockoutMessage}>
            Your account has been locked due to too many failed authentication
            attempts.
          </Text>
          <Text style={styles.lockoutInstructions}>
            For security, please contact support to unlock your account.
          </Text>
          <Text style={styles.lockoutEmail}>
            {APP_INFO.contact.supportEmail}
          </Text>

          {/* TODO: Issue #72 - Add email recovery flow */}
          <TouchableOpacity style={styles.recoveryButton} disabled>
            <Text style={styles.recoveryButtonText}>Send Recovery Email</Text>
            <Text style={styles.comingSoonText}>(Coming Soon)</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Not authenticated - show biometric prompt screen
  if (!isAuthenticated) {
    return (
      <View
        style={styles.container}
        accessibilityRole="alert"
        accessibilityLabel="Biometric authentication required"
      >
        <View style={styles.promptContainer}>
          <Text style={styles.promptTitle}>🔐 PrivFlow</Text>
          <Text style={styles.promptMessage}>
            Biometric authentication is required to access your data.
          </Text>

          {status && status.failedAttempts > 0 && (
            <Text style={styles.attemptsWarning}>
              Failed attempts: {status.failedAttempts} / 3
            </Text>
          )}

          <TouchableOpacity
            style={styles.authenticateButton}
            onPress={promptBiometric}
            accessibilityRole="button"
            accessibilityLabel="Authenticate with biometric"
          >
            <Text style={styles.authenticateButtonText}>
              Authenticate with {status?.biometryType || 'Biometric'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Authenticated - show app content
  return <>{children}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  lockoutContainer: {
    alignItems: 'center',
    maxWidth: 400,
  },
  lockoutTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF4444',
    marginBottom: 16,
    textAlign: 'center',
  },
  lockoutMessage: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  lockoutInstructions: {
    fontSize: 14,
    color: '#AAAAAA',
    textAlign: 'center',
    marginBottom: 8,
  },
  lockoutEmail: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: 'bold',
    marginBottom: 32,
  },
  recoveryButton: {
    backgroundColor: '#333333',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
  },
  recoveryButtonText: {
    color: '#AAAAAA',
    fontSize: 16,
    fontWeight: 'bold',
  },
  comingSoonText: {
    color: '#666666',
    fontSize: 12,
    marginTop: 4,
  },
  promptContainer: {
    alignItems: 'center',
    maxWidth: 400,
  },
  promptTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  promptMessage: {
    fontSize: 16,
    color: '#AAAAAA',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  attemptsWarning: {
    fontSize: 14,
    color: '#FF9944',
    fontWeight: 'bold',
    marginBottom: 24,
  },
  authenticateButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    minWidth: 200,
    alignItems: 'center',
  },
  authenticateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BiometricPrompt;
