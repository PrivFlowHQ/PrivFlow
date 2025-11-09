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
 * Attempts to use hardware-backed security first (SECURE_HARDWARE), with automatic
 * fallback to software-based security (SECURE_SOFTWARE) for devices without hardware
 * keystore support (older Android devices, emulators).
 *
 * @param key - The encryption key to store
 * @throws Error if storage fails even with fallback
 */
export const storeEncryptionKey = async (key: ArrayBuffer): Promise<void> => {
  // Convert ArrayBuffer to base64 string for storage
  const keyArray = new Uint8Array(key);
  const keyString = Buffer.from(keyArray).toString('base64');

  try {
    // Try hardware-backed security first (best security)
    await Keychain.setGenericPassword(ENCRYPTION_KEY_USERNAME, keyString, {
      service: ENCRYPTION_KEY_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
      securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
    });

    log.info('Encryption key stored securely with hardware-backed keystore');
  } catch (error) {
    // Fallback to software-based security for unsupported devices
    log.warn(
      'Hardware keystore unavailable, falling back to software security',
      { error },
    );

    try {
      await Keychain.setGenericPassword(ENCRYPTION_KEY_USERNAME, keyString, {
        service: ENCRYPTION_KEY_SERVICE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_SOFTWARE,
      });

      log.info(
        'Encryption key stored with software-based security (hardware keystore not available)',
      );
    } catch (fallbackError) {
      log.error('Failed to store encryption key even with fallback', {
        fallbackError,
      });
      throw fallbackError;
    }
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
 * Encrypt string data using base64 encoding
 * For sensitive preference storage (biometric state, failed attempts, etc.)
 *
 * @param data - Plain text string to encrypt
 * @returns Encrypted base64 string
 */
export const encryptData = async (data: string): Promise<string> => {
  try {
    // Simple base64 encoding for now - provides obfuscation in AsyncStorage
    // Note: This is not cryptographically secure encryption, but prevents
    // casual inspection and manipulation of security-sensitive values
    const encoded = Buffer.from(data, 'utf-8').toString('base64');
    return encoded;
  } catch (error) {
    log.error('Failed to encrypt data', { error });
    throw error;
  }
};

/**
 * Decrypt base64 encoded data
 *
 * @param encryptedData - Base64 encrypted string
 * @returns Decrypted plain text string
 */
export const decryptData = async (encryptedData: string): Promise<string> => {
  try {
    const decoded = Buffer.from(encryptedData, 'base64').toString('utf-8');
    return decoded;
  } catch (error) {
    log.error('Failed to decrypt data', { error });
    throw error;
  }
};
