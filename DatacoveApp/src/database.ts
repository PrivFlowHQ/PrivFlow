import Realm from 'realm';
import { schemas } from './models';
import { log } from './utils/logger';

/**
 * Database Configuration
 *
 * This file initializes and configures the Realm database for Datacove.
 * All user data is stored locally with AES-256 encryption.
 */

const SCHEMA_VERSION = 1;

let realmInstance: Realm | null = null;

/**
 * Initialize the Realm database
 *
 * @param encryptionKey - Optional 64-byte encryption key for AES-256 encryption
 * @returns Realm instance
 */
export const initializeDatabase = async (
  encryptionKey?: ArrayBuffer,
): Promise<Realm> => {
  if (realmInstance && !realmInstance.isClosed) {
    return realmInstance;
  }

  const config: Realm.Configuration = {
    schema: schemas,
    schemaVersion: SCHEMA_VERSION,
    // Enable encryption if key is provided
    ...(encryptionKey && { encryptionKey: new Uint8Array(encryptionKey) }),
    // Migration function (will be needed when we update schemas in the future)
    onMigration: (oldRealm, newRealm) => {
      // Handle schema migrations here as we evolve the database
      log.info(
        `Migrating database from version ${oldRealm.schemaVersion} to ${newRealm.schemaVersion}`,
      );
    },
  };

  try {
    realmInstance = await Realm.open(config);
    log.info('Datacove database initialized successfully');
    return realmInstance;
  } catch (error) {
    log.error('Failed to initialize database', { error });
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
    log.info('Database connection closed');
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
  log.debug('All data cleared from database');
};
