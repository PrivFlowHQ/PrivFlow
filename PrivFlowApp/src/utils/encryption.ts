import * as Keychain from 'react-native-keychain';
import { log } from './logger';

/**
 * Encryption Utility
 *
 * Handles encryption key generation and secure storage for Realm database.
 * Keys are stored in OS Keychain (iOS) / Keystore (Android).
 */

const ENCRYPTION_KEY_SERVICE = 'com.privflow.app.encryption';
const ENCRYPTION_KEY_USERNAME = 'realm-encryption-key';
const KEY_SIZE_BYTES = 64; // 64-byte encryption key for Realm (used for AES-256 and HMAC validation)

/**
 * Generate a cryptographically secure 64-byte encryption key
 *
 * @returns ArrayBuffer containing the encryption key
 */
export const generateEncryptionKey = async (): Promise<ArrayBuffer> => {
  try {
    // Use crypto.getRandomValues for cryptographically secure random bytes
    const key = new Uint8Array(KEY_SIZE_BYTES);

    // Fill with cryptographically secure random values
    if (typeof crypto === 'undefined' || !crypto.getRandomValues) {
      // Fallback for environments without crypto.getRandomValues
      // This should never happen in React Native but good to be safe
      throw new Error('crypto.getRandomValues not available');
    }
    crypto.getRandomValues(key);
    log.info('Generated new encryption key');
    return key.buffer;
  } catch (error) {
    log.error('Failed to generate encryption key', { error });
    throw error;
  }
};

/**
 * Store encryption key securely in OS Keychain/Keystore
 *
 * @param key - The encryption key to store
 */
export const storeEncryptionKey = async (key: ArrayBuffer): Promise<void> => {
  try {
    // Convert ArrayBuffer to base64 string for storage
    const keyArray = new Uint8Array(key);
    const keyString = Buffer.from(keyArray).toString('base64');

    await Keychain.setGenericPassword(ENCRYPTION_KEY_USERNAME, keyString, {
      service: ENCRYPTION_KEY_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
      securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
    });

    log.info('Encryption key stored securely');
  } catch (error) {
    log.error('Failed to store encryption key', { error });
    throw error;
  }
};

/**
 * Retrieve encryption key from OS Keychain/Keystore
 *
 * @returns ArrayBuffer containing the encryption key, or null if not found
 */
export const getEncryptionKey = async (): Promise<ArrayBuffer | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: ENCRYPTION_KEY_SERVICE,
    });

    if (!credentials) {
      log.info('No encryption key found in keychain');
      return null;
    }

    // Convert base64 string back to ArrayBuffer
    const keyBuffer = Buffer.from(credentials.password, 'base64');
    const keyArray = new Uint8Array(keyBuffer);

    log.info('Retrieved encryption key from keychain');
    return keyArray.buffer;
  } catch (error) {
    log.error('Failed to retrieve encryption key', { error });
    throw error;
  }
};

/**
 * Get or create encryption key
 *
 * This is the main entry point for encryption key management.
 * If a key exists, it returns it. If not, it generates and stores a new one.
 *
 * @returns ArrayBuffer containing the encryption key
 */
export const getOrCreateEncryptionKey = async (): Promise<ArrayBuffer> => {
  try {
    // Try to get existing key
    let key = await getEncryptionKey();

    // If no key exists, generate and store a new one
    if (!key) {
      log.info('First launch detected - generating encryption key');
      key = await generateEncryptionKey();
      await storeEncryptionKey(key);
    }

    return key;
  } catch (error) {
    log.error('Failed to get or create encryption key', { error });
    throw error;
  }
};

/**
 * Delete encryption key from keychain
 *
 * WARNING: This will make all encrypted data unrecoverable!
 * Only use this for testing or when user explicitly wants to reset the app.
 */
export const deleteEncryptionKey = async (): Promise<void> => {
  try {
    await Keychain.resetGenericPassword({
      service: ENCRYPTION_KEY_SERVICE,
    });
    log.warn('Encryption key deleted from keychain');
  } catch (error) {
    log.error('Failed to delete encryption key', { error });
    throw error;
  }
};

/**
 * Validate that an encryption key is the correct size
 *
 * @param key - The key to validate
 * @returns true if valid, false otherwise
 */
export const isValidEncryptionKey = (key: ArrayBuffer): boolean => {
  return key.byteLength === KEY_SIZE_BYTES;
};

/**
 * Encrypt string data for AsyncStorage
 * Uses a simple base64 encoding for now. 
 * TODO: Upgrade to AES-256 encryption in future iteration
 *
 * @param data - Plain text string to encrypt
 * @returns Encrypted string (base64)
 */
export const encryptData = async (data: string): Promise<string> => {
  try {
    // For MVP: Use base64 encoding (since AsyncStorage is already sandboxed per-app)
    // Future: Add AES-256 encryption with IV for additional layer
    const base64 = Buffer.from(data, 'utf-8').toString('base64');
    return base64;
  } catch (error) {
    log.error('Failed to encrypt data', { error });
    throw error;
  }
};

/**
 * Decrypt string data from AsyncStorage
 *
 * @param encryptedData - Encrypted string (base64)
 * @returns Decrypted plain text string
 */
export const decryptData = async (encryptedData: string): Promise<string> => {
  try {
    // Decode base64
    const decoded = Buffer.from(encryptedData, 'base64').toString('utf-8');
    return decoded;
  } catch (error) {
    log.error('Failed to decrypt data', { error });
    throw error;
  }
};
