/* eslint-disable prettier/prettier */
import {
  remainingAttempts,
  canRetry,
  classifyBiometricError,
  shouldPromptOnForeground,
  MAX_UI_RETRY_ATTEMPTS,
} from '../../services/BiometricAuthPolicy';

describe('BiometricAuthPolicy helpers', () => {
  it('remainingAttempts computes correctly', () => {
    expect(remainingAttempts(0, 3)).toBe(3);
    expect(remainingAttempts(1, 3)).toBe(2);
    expect(remainingAttempts(2, 3)).toBe(1);
    expect(remainingAttempts(3, 3)).toBe(0);
  });

  it('canRetry obeys max retry threshold', () => {
    expect(canRetry(0, MAX_UI_RETRY_ATTEMPTS)).toBe(true);
    expect(canRetry(MAX_UI_RETRY_ATTEMPTS - 1, MAX_UI_RETRY_ATTEMPTS)).toBe(
      true,
    );
    expect(canRetry(MAX_UI_RETRY_ATTEMPTS, MAX_UI_RETRY_ATTEMPTS)).toBe(false);
  });

  it('classifyBiometricError detects locked', () => {
    expect(classifyBiometricError({ message: 'locked out' })).toBe('locked');
  });

  it('classifyBiometricError detects unavailable', () => {
    expect(classifyBiometricError({ message: 'sensor not available' })).toBe(
      'unavailable',
    );
  });

  it('classifyBiometricError falls back to other', () => {
    expect(classifyBiometricError({ message: 'random failure' })).toBe('other');
  });

  it('shouldPromptOnForeground returns true when previously authed and shouldLock', () => {
    expect(shouldPromptOnForeground(true, true, true)).toBe(true);
  });

  it('shouldPromptOnForeground returns false when not authenticated yet', () => {
    expect(shouldPromptOnForeground(false, true, true)).toBe(false);
  });
});
