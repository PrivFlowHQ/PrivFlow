/**
 * Secure logging utility for React Native
 * Provides structured logging with appropriate log levels
 * for PrivFlow's CCCE principles (Clarity, Control, Confidence, Empowerment)
 *
 * Note: Using console methods instead of Winston to avoid Node.js dependencies
 * in React Native environment
 *
 * PRODUCTION BEHAVIOR:
 * - All logs are suppressed in production (__DEV__ = false)
 * - Errors are handled gracefully without exposing sensitive information
 * - For production error tracking, integrate a crash reporting service (e.g., Sentry)
 */

// Safe check for development environment
// Uses __DEV__ which is defined by React Native and injected in test environment
const isDevelopment = typeof __DEV__ !== 'undefined' ? __DEV__ : false;

// Allow tests to silence logs to keep output clean
let silenced = false;
export const setLogSilenced = (value: boolean) => {
  silenced = value;
};

// Sensitive field patterns to redact from logs
const SENSITIVE_FIELDS = [
  'password',
  'token',
  'secret',
  'key',
  'authorization',
  'cookie',
  'session',
  'pin',
  'passcode',
  'biometric',
  'fingerprint',
  'faceid',
  'touchid',
];

// Helper to sanitize sensitive data from objects
const sanitizeMeta = (meta: object): object => {
  try {
    const sanitized = JSON.parse(JSON.stringify(meta));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sanitizeValue = (obj: any): any => {
      if (obj === null || typeof obj !== 'object') return obj;

      for (const key in obj) {
        const lowerKey = key.toLowerCase();
        if (SENSITIVE_FIELDS.some(field => lowerKey.includes(field))) {
          obj[key] = '[REDACTED]';
        } else if (typeof obj[key] === 'object') {
          sanitizeValue(obj[key]);
        }
      }
      return obj;
    };
    return sanitizeValue(sanitized);
  } catch {
    return { error: '[Unable to serialize metadata]' };
  }
};

// Helper to format log messages with timestamp
const formatLog = (level: string, message: string, meta?: object): string => {
  const timestamp = new Date().toISOString();
  let metaStr = '';
  if (meta) {
    try {
      const sanitized = sanitizeMeta(meta);
      metaStr = ` ${JSON.stringify(sanitized)}`;
    } catch {
      // Ignore error if we can't serialize - already handled by sanitizeMeta
      metaStr = ' [Unable to serialize metadata]';
    }
  }
  return `[${timestamp}] ${level.toUpperCase()}: ${message}${metaStr}`;
};

/**
 * Production error tracking with Sentry
 * Captures sanitized errors in production for security-critical features
 * like biometric authentication while preventing sensitive data leakage.
 */
const reportProductionError = (
  message: string,
  meta?: object,
  level: 'error' | 'warning' = 'error',
) => {
  try {
    // Dynamically import Sentry to avoid requiring it in development
    // Using require for React Native compatibility
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Sentry = require('@sentry/react-native');

    if (Sentry && typeof Sentry.captureMessage === 'function') {
      Sentry.captureMessage(message, {
        level: level === 'error' ? 'error' : 'warning',
        extra: sanitizeMeta(meta || {}),
      });
    }
  } catch {
    // Silently fail if Sentry is not installed or configured
    // This allows the app to function without Sentry during development
  }
};

// Wrapper functions for clean API
export const log = {
  error: (message: string, meta?: object) => {
    if (isDevelopment && !silenced) {
      console.error(formatLog('error', message, meta));
    } else {
      // Production: Send sanitized errors to crash reporting
      reportProductionError(message, meta, 'error');
    }
  },
  warn: (message: string, meta?: object) => {
    if (isDevelopment && !silenced) {
      console.warn(formatLog('warn', message, meta));
    } else {
      // Production: Send sanitized warnings to crash reporting
      reportProductionError(message, meta, 'warning');
    }
  },
  info: (message: string, meta?: object) => {
    if (isDevelopment && !silenced) {
      // eslint-disable-next-line no-console
      console.info(formatLog('info', message, meta));
    }
  },
  debug: (message: string, meta?: object) => {
    if (isDevelopment && !silenced) {
      // eslint-disable-next-line no-console
      console.log(formatLog('debug', message, meta));
    }
  },
};

export default log;
