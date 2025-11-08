/**
 * Secure logging utility using Winston
 * Provides structured logging with appropriate log levels
 * for PrivFlow's CCCE principles (Clarity, Control, Confidence, Empowerment)
 */

import winston from 'winston';

// Configure log levels
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

// Safe check for development environment
// Prefers __DEV__ (React Native standard) with fallback to NODE_ENV (Node.js/Jest)
const isDevelopment =
  typeof __DEV__ !== 'undefined'
    ? __DEV__
    : process.env.NODE_ENV !== 'production';

// Create logger instance
const logger = winston.createLogger({
  levels,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [
    // Console transport for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
      level: isDevelopment ? 'debug' : 'info',
    }),
  ],
  // Don't exit on error
  exitOnError: false,
});

// Wrapper functions for clean API
export const log = {
  error: (message: string, meta?: object) => logger.error(message, meta),
  warn: (message: string, meta?: object) => logger.warn(message, meta),
  info: (message: string, meta?: object) => logger.info(message, meta),
  debug: (message: string, meta?: object) => logger.debug(message, meta),
};

export default logger;
