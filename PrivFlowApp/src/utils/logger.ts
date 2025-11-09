/**
 * Secure logging utility for React Native
 * Provides structured logging with appropriate log levels
 * for PrivFlow's CCCE principles (Clarity, Control, Confidence, Empowerment)
 *
 * Note: Using console methods instead of Winston to avoid Node.js dependencies
 * in React Native environment
 */

// Safe check for development environment
// Uses __DEV__ which is defined by React Native and injected in test environment
const isDevelopment = typeof __DEV__ !== 'undefined' ? __DEV__ : false;

// Helper to format log messages with timestamp
const formatLog = (level: string, message: string, meta?: object): string => {
  const timestamp = new Date().toISOString();
  const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
  return `[${timestamp}] ${level.toUpperCase()}: ${message}${metaStr}`;
};

// Wrapper functions for clean API
export const log = {
  error: (message: string, meta?: object) => {
    console.error(formatLog('error', message, meta));
  },
  warn: (message: string, meta?: object) => {
    console.warn(formatLog('warn', message, meta));
  },
  info: (message: string, meta?: object) => {
    if (isDevelopment) {
      console.info(formatLog('info', message, meta));
    }
  },
  debug: (message: string, meta?: object) => {
    if (isDevelopment) {
      console.log(formatLog('debug', message, meta));
    }
  },
};

export default log;
