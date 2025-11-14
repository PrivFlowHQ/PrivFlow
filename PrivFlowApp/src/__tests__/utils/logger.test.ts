/* eslint-disable prettier/prettier */
describe('logger utility', () => {
  afterEach(() => {
    // Reset modules to avoid cross-test contamination
    jest.resetModules();
    // @ts-expect-error restore global
    global.__DEV__ = true;
    // Reset silenced flag on fresh module
     
    const loggerModule = require('../../utils/logger');
    loggerModule.setLogSilenced(false);
  });

  it('redacts sensitive fields in development mode', () => {
    // Force __DEV__ true before requiring module to hit development branch
    // @ts-expect-error override global for test
    global.__DEV__ = true;
    jest.resetModules();
     
    const loggerModule = require('../../utils/logger');
    const logger = loggerModule.default;
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    logger.error('Login attempt', { password: 'secret123', token: 'abc', nested: { apiKey: 'xyz' } });
    const logged = errorSpy.mock.calls[0][0];
    expect(logged).toContain('[REDACTED]');
    expect(logged).not.toContain('secret123');
    errorSpy.mockRestore();
  });

  it('silences logs when setLogSilenced(true)', () => {
     
    const loggerModule = require('../../utils/logger');
    loggerModule.setLogSilenced(true);
    const logger = loggerModule.default;
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    logger.warn('Should not appear');
    expect(warnSpy).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it('falls back to production behavior when __DEV__ = false (error path)', () => {
    // Simulate production by clearing module and setting __DEV__ before re-require
    // @ts-expect-error override global for test
    global.__DEV__ = false;
    jest.resetModules();
     
  const loggerProdModule = require('../../utils/logger');
  const loggerProd = loggerProdModule.default;
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    loggerProd.error('Prod error', { token: '123' });
    // In production path we expect console.error NOT to be called (captured by Sentry path if installed)
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
    // Restore __DEV__ for other tests
    // @ts-expect-error restore global
    global.__DEV__ = true;
    jest.resetModules();
  });

  it('logs info and debug in development', () => {
    // Ensure dev mode
    // @ts-expect-error override global for test
    global.__DEV__ = true;
    jest.resetModules();
    const loggerModule = require('../../utils/logger');
    const logger = loggerModule.default;
    const infoSpy = jest.spyOn(console, 'info').mockImplementation(() => {});
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    logger.info('Informational', { token: 'x' });
    logger.debug('Debugging');
    expect(infoSpy).toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalled();
    infoSpy.mockRestore();
    logSpy.mockRestore();
  });

  it('sanitizes metadata serialization errors gracefully', () => {
    // Ensure dev mode
    // @ts-expect-error override global for test
    global.__DEV__ = true;
    jest.resetModules();
    const logger = require('../../utils/logger').default;
    const circular: any = {};
    circular.self = circular;
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    logger.error('With circular', { circular });
    const out = errorSpy.mock.calls[0][0];
    expect(out).toContain('Unable to serialize metadata');
    errorSpy.mockRestore();
  });
});
