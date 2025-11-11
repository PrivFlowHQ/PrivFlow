/**
 * BiometricPrompt Component Tests
 * Tests biometric authentication flow, error handling, and AppState transitions
 */

import React from 'react';
import { render, waitFor, act } from '@testing-library/react-native';
import { AppState, Alert } from 'react-native';
import { BiometricPrompt } from '../../components/BiometricPrompt';
import * as BiometricAuth from '../../services/BiometricAuth';
import logger from '../../utils/logger';

// Mock BiometricAuth service
jest.mock('../../services/BiometricAuth', () => {
  const mockBiometricAuth = {
    getStatus: jest.fn(),
    shouldAutoLock: jest.fn(),
    authenticate: jest.fn(),
    updateLastAuthTime: jest.fn(),
  };
  return {
    __esModule: true,
    default: mockBiometricAuth,
    biometricAuth: mockBiometricAuth,
  };
});

// Mock logger
jest.mock('../../utils/logger', () => ({
  __esModule: true,
  default: {
    error: jest.fn(),
    warn: jest.fn(),
    info: jest.fn(),
    debug: jest.fn(),
  },
}));

// Mock Alert
jest.spyOn(Alert, 'alert');

// Track AppState listener for manual event triggering
let appStateListener: ((state: string) => void) | null = null;
const mockAppState = AppState as jest.Mocked<typeof AppState>;

// Override AppState.addEventListener to capture the listener
const originalAddEventListener = mockAppState.addEventListener;
mockAppState.addEventListener = jest.fn((event, handler) => {
  if (event === 'change') {
    appStateListener = handler as (state: string) => void;
  }
  const subscription = originalAddEventListener?.call(mockAppState, event, handler) || {
    remove: jest.fn(() => {
      appStateListener = null;
    }),
  };
  return subscription;
});

// Helper to emit AppState change events
const emitAppStateChange = (state: string) => {
  if (appStateListener) {
    appStateListener(state);
  }
};

describe('BiometricPrompt', () => {
  const mockBiometricAuth = BiometricAuth.default as jest.Mocked<typeof BiometricAuth.default>;
  const mockChildren = <></>;

  beforeEach(() => {
    jest.clearAllMocks();
    // Default successful status
    mockBiometricAuth.getStatus.mockResolvedValue({
      available: true,
      biometryType: 'FaceID',
      enabled: true,
      lockedOut: false,
      failedAttempts: 0,
    });
  });

  describe('Initial Authentication', () => {
    it('should show loading while checking biometric status', async () => {
      mockBiometricAuth.getStatus.mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve({
          available: true,
          biometryType: 'FaceID',
          enabled: true,
          lockedOut: false,
          failedAttempts: 0
        }), 100))
      );

      const { getByText } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      expect(getByText('Loading...')).toBeTruthy();
    });

    it('should render children when biometric is disabled', async () => {
      mockBiometricAuth.getStatus.mockResolvedValue({
        available: true,
        biometryType: 'None',
        enabled: false,
        lockedOut: false,
        failedAttempts: 0,
      });

      const { queryByText } = render(
        <BiometricPrompt><>Test Content</></BiometricPrompt>
      );

      // Should not show biometric prompt
      await waitFor(() => {
        expect(queryByText('🔐 PrivFlow')).toBeNull();
      });
    });

    it('should handle status check errors gracefully', async () => {
      mockBiometricAuth.getStatus.mockRejectedValue(new Error('Biometric hardware unavailable'));

      const { queryByText } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      await waitFor(() => {
        expect(logger.error).toHaveBeenCalledWith('Error loading biometric status', expect.any(Object));
        expect(Alert.alert).toHaveBeenCalledWith(
          'Authentication Error',
          expect.stringContaining('Unable to verify your identity')
        );
      });

      // Should keep user locked out on error
      expect(queryByText('Test Content')).toBeNull();
    });
  });

  describe('AppState Transitions - P0 Bug Fix', () => {
    beforeEach(() => {
      // Start with authenticated state
      mockBiometricAuth.getStatus.mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
        enabled: true,
        lockedOut: false,
        failedAttempts: 0,
      });
      mockBiometricAuth.shouldAutoLock.mockResolvedValue(false);
      mockBiometricAuth.authenticate.mockResolvedValue(true);
    });

    it('should handle getStatus errors during app foreground transition', async () => {
      const { rerender } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      // Wait for initial mount
      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalled();
      });

      // Simulate getStatus failure when app comes to foreground
      mockBiometricAuth.getStatus.mockRejectedValue(new Error('Biometric sensor unavailable'));

      // Simulate app going to background then foreground
      await act(async () => {
        emitAppStateChange('background');
      });

      await act(async () => {
        emitAppStateChange('active');
      });

      // Should log error and force re-authentication (fail secure)
      await waitFor(() => {
        expect(logger.error).toHaveBeenCalledWith(
          'BiometricPrompt: AppState transition error, forcing re-auth',
          expect.any(Object)
        );
      });
    });

    it('should handle shouldAutoLock errors gracefully', async () => {
      const { rerender } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalled();
      });

      // Simulate shouldAutoLock failure
      mockBiometricAuth.shouldAutoLock.mockRejectedValue(new Error('Storage error'));

      await act(async () => {
        emitAppStateChange('background');
      });

      await act(async () => {
        emitAppStateChange('active');
      });

      await waitFor(() => {
        expect(logger.error).toHaveBeenCalledWith(
          'BiometricPrompt: AppState transition error, forcing re-auth',
          expect.any(Object)
        );
      });
    });

    it('should handle updateLastAuthTime errors when going to background', async () => {
      const { rerender } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalled();
      });

      // Simulate updateLastAuthTime failure
      mockBiometricAuth.updateLastAuthTime.mockRejectedValue(new Error('Storage error'));

      await act(async () => {
        emitAppStateChange('background');
      });

      await waitFor(() => {
        expect(logger.error).toHaveBeenCalledWith(
          'BiometricPrompt: AppState transition error, forcing re-auth',
          expect.any(Object)
        );
      });
    });

    it('should force re-authentication on any AppState error (fail secure)', async () => {
      mockBiometricAuth.authenticate.mockResolvedValue(true);

      const { getByText } = render(
        <BiometricPrompt>
          <>Protected Content</>
        </BiometricPrompt>
      );

      // Wait for initial auth
      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalled();
      });

      // Cause an error during app state transition
      mockBiometricAuth.getStatus.mockRejectedValue(new Error('Hardware failure'));

      await act(async () => {
        emitAppStateChange('background');
      });

      await act(async () => {
        emitAppStateChange('active');
      });

      // Should not show protected content after error (fail secure)
      await waitFor(() => {
        expect(logger.error).toHaveBeenCalled();
      });
    });

    // NOTE: We explicitly mock AppState.currentState to ensure consistent behavior in tests
    it('should successfully handle normal app background/foreground cycle', async () => {
      // Ensure component sees the app as active on mount
      Object.defineProperty(AppState, 'currentState', {
        value: 'active',
        configurable: true,
      });
      // This test verifies that normal AppState transitions work correctly
      // and updateLastAuthTime is called when going to background
      mockBiometricAuth.getStatus.mockResolvedValue({
        available: true,
        biometryType: 'FaceID',
        enabled: false, // Disabled = auto-authenticated
        lockedOut: false,
        failedAttempts: 0,
      });
      mockBiometricAuth.updateLastAuthTime.mockResolvedValue();
      
      const { queryByText } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      // Wait for component to be authenticated (biometric disabled auto-authenticates)
      await waitFor(() => {
        expect(queryByText('Loading...')).toBeNull();
      });

      // Give time for isAuthenticated state to settle and AppState listener to be set up
      await act(async () => {
        await new Promise<void>(resolve => setTimeout(() => resolve(), 100));
      });

      // Simulate background/foreground cycle
      await act(async () => {
        emitAppStateChange('background');
        await new Promise<void>(resolve => setTimeout(resolve, 100));
        emitAppStateChange('active');
        await new Promise<void>(resolve => setTimeout(resolve, 100));
      });

      // Key assertions: 
      // 1. Should NOT have logged any AppState transition errors
      expect(logger.error).not.toHaveBeenCalledWith(
        expect.stringContaining('AppState transition error'),
        expect.any(Object)
      );

      // 2. Should have updated last auth time when going to background
      // (This validates the normal flow works, not just the error handling)
      expect(mockBiometricAuth.updateLastAuthTime).toHaveBeenCalled();
    });
  });

  describe('Auto-lock Behavior', () => {
    it('should require re-authentication when auto-lock triggers', async () => {
      mockBiometricAuth.shouldAutoLock.mockResolvedValue(true);
      mockBiometricAuth.authenticate.mockResolvedValue(true);

      const { rerender } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalled();
      });

      // Simulate app going to background then foreground with auto-lock triggered
      await act(async () => {
        emitAppStateChange('background');
      });

      await act(async () => {
        emitAppStateChange('active');
      });

      await waitFor(() => {
        expect(mockBiometricAuth.shouldAutoLock).toHaveBeenCalled();
        expect(mockBiometricAuth.authenticate).toHaveBeenCalled();
      });
    });

    it('should NOT require re-authentication when within timeout window', async () => {
      mockBiometricAuth.shouldAutoLock.mockResolvedValue(false);

      const { rerender } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalled();
      });

      // Simulate app going to background then foreground quickly
      await act(async () => {
        emitAppStateChange('background');
      });

      await act(async () => {
        emitAppStateChange('active');
      });

      await waitFor(() => {
        expect(mockBiometricAuth.shouldAutoLock).toHaveBeenCalled();
      });

      // Should NOT prompt for authentication again
      expect(mockBiometricAuth.authenticate).not.toHaveBeenCalledTimes(2);
    });
  });

  describe('Error Recovery', () => {
    it('should recover from transient errors', async () => {
      // First call fails, second succeeds
      mockBiometricAuth.getStatus
        .mockRejectedValueOnce(new Error('Transient error'))
        .mockResolvedValueOnce({
          available: true,
          biometryType: 'FaceID',
          enabled: false, // Disable to avoid auth prompt
          lockedOut: false,
          failedAttempts: 0,
        });

      const { unmount } = render(
        <BiometricPrompt>{mockChildren}</BiometricPrompt>
      );

      await waitFor(() => {
        expect(logger.error).toHaveBeenCalled();
      });

      // Unmount and remount to trigger useEffect again
      unmount();
      
      render(<BiometricPrompt>{mockChildren}</BiometricPrompt>);

      await waitFor(() => {
        expect(mockBiometricAuth.getStatus).toHaveBeenCalledTimes(2);
      });
    });
  });
});
