/* eslint-disable prettier/prettier */

type GlobalWithDev = typeof globalThis & { __DEV__?: boolean };

describe('logger production behavior with Sentry', () => {
  const originalDev = (globalThis as GlobalWithDev).__DEV__;
  afterEach(() => {
    jest.resetModules();
    (globalThis as GlobalWithDev).__DEV__ = originalDev ?? true;
  });

  it('sends sanitized error and warning to Sentry when __DEV__ is false', () => {
    // Force production mode before requiring logger
    (globalThis as GlobalWithDev).__DEV__ = false;

    // Mock Sentry
    jest.mock(
      '@sentry/react-native',
      () => ({
        captureMessage: jest.fn(),
      }),
      { virtual: true },
    );

    // Re-require logger after mocks
    const loggerModule = require('../../utils/logger');
    const logger = loggerModule.default;

    const Sentry = require('@sentry/react-native');

    logger.error('Prod error path', {
      password: 'p@ss',
      nested: { token: 'abc' },
    });
    logger.warn('Prod warn path', { apiKey: 'k', details: { secret: 's' } });

    expect(Sentry.captureMessage).toHaveBeenCalledTimes(2);
    const [firstMsg, firstCtx] = (Sentry.captureMessage as jest.Mock).mock
      .calls[0];
    expect(firstMsg).toBe('Prod error path');
    expect(firstCtx.level).toBe('error');
    // Ensure sensitive fields are redacted
    expect(JSON.stringify(firstCtx.extra)).not.toContain('p@ss');
    expect(JSON.stringify(firstCtx.extra)).toContain('[REDACTED]');

    const [secondMsg, secondCtx] = (Sentry.captureMessage as jest.Mock).mock
      .calls[1];
    expect(secondMsg).toBe('Prod warn path');
    expect(secondCtx.level).toBe('warning');
    expect(JSON.stringify(secondCtx.extra)).toContain('[REDACTED]');
  });
});
