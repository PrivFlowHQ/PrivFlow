/* eslint-disable prettier/prettier */
import { initializeDatabase, closeDatabase } from '../../database';
import SecurityEvents from '../../utils/securityEvents';
import logger from '../../utils/logger';
import Realm from 'realm';

jest.mock('../../utils/logger', () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
  },
}));

describe('Database migration and failure paths', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    try {
      closeDatabase();
    } catch {}
  });

  it('emits migration event and logs during onMigration', async () => {
    const emitSpy = jest.spyOn(SecurityEvents, 'emitEvent');

    const realm = await initializeDatabase();
    // Access the config captured by the mock Realm instance
    // @ts-expect-error access mock-specific property
    const config = realm.config;

    // Simulate a migration
    const oldRealm: { schemaVersion: number } = { schemaVersion: 0 };
    const newRealm: { schemaVersion: number } = { schemaVersion: 1 };
    config.onMigration(oldRealm, newRealm);

    expect(logger.info).toHaveBeenCalledWith(
      'Migrating database from version 0 to 1',
    );
    expect(emitSpy).toHaveBeenCalledWith('db.migration', { from: 0, to: 1 });

    emitSpy.mockRestore();
  });

  it('emits init failure event and logs when Realm.open rejects', async () => {
    const emitSpy = jest.spyOn(SecurityEvents, 'emitEvent');
    // Make Realm.open reject for this test
    (Realm.open as jest.Mock).mockRejectedValueOnce(new Error('open failed'));

    await expect(initializeDatabase()).rejects.toThrow('open failed');

    expect(logger.error).toHaveBeenCalledWith(
      'Failed to initialize encrypted database',
      expect.any(Object),
    );
    expect(emitSpy).toHaveBeenCalledWith('db.init.failure');

    emitSpy.mockRestore();
  });

  it('returns existing instance when already initialized (memoized path)', async () => {
    // Ensure a fresh start
    try {
      closeDatabase();
    } catch {}
    const openSpy = jest.spyOn(Realm, 'open');
    const r1 = await initializeDatabase();
    const r2 = await initializeDatabase();
    expect(r1).toBe(r2);
    // Realm.open should be called only once due to memoization
    expect(openSpy).toHaveBeenCalledTimes(1);
    openSpy.mockRestore();
  });
});
