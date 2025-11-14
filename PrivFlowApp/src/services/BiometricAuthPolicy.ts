/**
 * BiometricAuth policy helpers (pure functions) used by the UI component.
 * Keeps retry/lockout logic separate and easily unit-testable.
 */

export const MAX_UI_RETRY_ATTEMPTS = 5;

export type ClassifiedError = 'locked' | 'unavailable' | 'other';

export function classifyBiometricError(error: unknown): ClassifiedError {
  const msg =
    error && typeof error === 'object' && 'message' in error
      ? String((error as { message?: string }).message || '').toLowerCase()
      : '';

  if (msg.includes('locked')) return 'locked';
  if (msg.includes('not available')) return 'unavailable';
  return 'other';
}

export function shouldPromptOnForeground(
  isAuthenticated: boolean,
  biometricEnabled: boolean,
  shouldAutoLock: boolean,
): boolean {
  return isAuthenticated && biometricEnabled && shouldAutoLock;
}

export function remainingAttempts(failedAttempts: number, max = 3): number {
  return Math.max(0, max - failedAttempts);
}

export function canRetry(retryCount: number, max = MAX_UI_RETRY_ATTEMPTS) {
  return retryCount < max;
}
