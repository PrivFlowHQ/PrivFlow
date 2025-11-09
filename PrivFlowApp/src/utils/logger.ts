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

// Sensitive field patterns to redact from logs
const SENSITIVE_FIELDS = [
  'password',
  'token',
  'secret',
  'key',
  'authorization',
  'cookie',
  'session',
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

// Wrapper functions for clean API
export const log = {
  error: (message: string, meta?: object) => {
    // Only log in development - in production, errors should be handled silently
    // or sent to a crash reporting service (e.g., Sentry)
    if (isDevelopment) {
      console.error(formatLog('error', message, meta));
    }
    // TODO: In production, send sanitized errors to crash reporting service (Sentry)
    // This is critical for security features like biometric authentication
    // Example: Sentry.captureMessage(message, { level: 'error', extra: sanitizeMeta(meta) });
  },
  warn: (message: string, meta?: object) => {
    // Only log in development - warnings should not appear in production logs
    if (isDevelopment) {
      console.warn(formatLog('warn', message, meta));
    }
  },
  info: (message: string, meta?: object) => {
    if (isDevelopment) {
      // eslint-disable-next-line no-console
      console.info(formatLog('info', message, meta));
    }
  },
  debug: (message: string, meta?: object) => {
    if (isDevelopment) {
      // eslint-disable-next-line no-console
      console.log(formatLog('debug', message, meta));
    }
  },
};

export default log;
