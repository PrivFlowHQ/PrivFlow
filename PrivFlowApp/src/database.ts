import Realm from 'realm';
import { schemas } from './models';
import logger from './utils/logger';
import { getOrCreateEncryptionKey } from './utils/encryption';
import SecurityEvents from './utils/securityEvents';

/**
 * Database Configuration
 *
 * This file initializes and configures the Realm database for PrivFlow.
 * All user data is stored locally with AES-256 encryption.
 *
 * Privacy-First Architecture:
 * - Encryption is REQUIRED, not optional
 * - 64-byte encryption key stored in OS Keychain/Keystore
 * - Data cannot be accessed without the encryption key
 */

const SCHEMA_VERSION = 1;

let realmInstance: Realm | null = null;

/**
 * Initialize the Realm database with encryption
 *
 * On first launch:
 * - Generates a cryptographically secure 64-byte key
 * - Stores key in OS Keychain (iOS) / Keystore (Android)
 * - Opens encrypted Realm database
 *
 * On subsequent launches:
 * - Retrieves encryption key from secure storage
 * - Opens existing encrypted database
 *
 * @param encryptionKey - Optional encryption key (for testing). If not provided, will be auto-generated/retrieved.
 * @returns Realm instance
 */
export const initializeDatabase = async (
  encryptionKey?: ArrayBuffer,
): Promise<Realm> => {
  if (realmInstance && !realmInstance.isClosed) {
    return realmInstance;
  }

  try {
    // Get or create encryption key if not provided (production path)
    const key = encryptionKey || (await getOrCreateEncryptionKey());

    const config: Realm.Configuration = {
      schema: schemas,
      schemaVersion: SCHEMA_VERSION,
      // ALWAYS use encryption - privacy-first!
      encryptionKey: new Uint8Array(key),
      // Migration function (will be needed when we update schemas in the future)
      onMigration: (oldRealm, newRealm) => {
        // Handle schema migrations here as we evolve the database
        logger.info(
          `Migrating database from version ${oldRealm.schemaVersion} to ${newRealm.schemaVersion}`,
        );
        SecurityEvents.emitEvent('db.migration', {
          from: oldRealm.schemaVersion,
          to: newRealm.schemaVersion,
        });
      },
    };

    realmInstance = await Realm.open(config);
    logger.info('PrivFlow database initialized with AES-256 encryption');
    SecurityEvents.emitEvent('db.init.success');
    return realmInstance;
  } catch (error) {
    logger.error('Failed to initialize encrypted database', { error });
    SecurityEvents.emitEvent('db.init.failure');
    throw error;
  }
};

/**
 * Get the current Realm instance
 *
 * @throws Error if database hasn't been initialized
 */
export const getDatabase = (): Realm => {
  if (!realmInstance || realmInstance.isClosed) {
    throw new Error(
      'Database not initialized. Call initializeDatabase() first.',
    );
  }
  return realmInstance;
};

/**
 * Close the database connection
 */
export const closeDatabase = (): void => {
  if (realmInstance && !realmInstance.isClosed) {
    realmInstance.close();
    realmInstance = null;
    logger.info('Database connection closed');
  }
};

/**
 * Delete all data from the database (for testing or user logout)
 */
export const clearDatabase = (): void => {
  const realm = getDatabase();
  realm.write(() => {
    realm.deleteAll();
  });
  logger.debug('All data cleared from database');
};
