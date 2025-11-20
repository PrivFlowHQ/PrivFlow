import * as Keychain from 'react-native-keychain';
import base64 from 'react-native-base64';
import logger from './logger';

// Type declarations for global objects
declare const global: {
  crypto?: {
    getRandomValues: (array: Uint8Array) => void;
  };
};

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
 * Convert Uint8Array to base64 string
 */
const uint8ArrayToBase64 = (bytes: Uint8Array): string => {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return base64.encode(binary);
};

/**
 * Convert base64 string to Uint8Array
 */
const base64ToUint8Array = (base64String: string): Uint8Array => {
  const binary = base64.decode(base64String);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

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
    // In React Native, crypto is available globally via polyfill
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const globalCrypto = (global as any).crypto;
    if (globalCrypto && typeof globalCrypto.getRandomValues === 'function') {
      globalCrypto.getRandomValues(key);
      logger.info('Generated new encryption key using crypto.getRandomValues');
    } else {
      // CRITICAL: Math.random fallback is NOT cryptographically secure
      // Dev/emulator fallback: use Math.random when crypto is unavailable.
      // This is NOT cryptographically secure and should not be used in
      // production environments, but it unblocks local development where
      // the global crypto polyfill may not be configured.
      if (!__DEV__) {
        throw new Error(
          'crypto.getRandomValues not available in production environment',
        );
      }
      logger.warn(
        'crypto.getRandomValues not available; using Math.random fallback for encryption key (dev only)',
      );
      for (let i = 0; i < key.length; i++) {
        key[i] = Math.floor(Math.random() * 256);
      }
    }
    return key.buffer;
  } catch (error) {
    logger.error('Failed to generate encryption key', {
      error: error instanceof Error ? { message: error.message } : undefined,
    });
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
  const keyString = uint8ArrayToBase64(keyArray);

  try {
    // Try hardware-backed security first (best security)
    await Keychain.setGenericPassword(ENCRYPTION_KEY_USERNAME, keyString, {
      service: ENCRYPTION_KEY_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
      securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
    });

    logger.info('Encryption key stored securely with hardware-backed keystore');
  } catch (error) {
    // Fallback to software-based security for unsupported devices
    logger.warn(
      'Hardware keystore unavailable, falling back to software security',
      { error },
    );

    try {
      await Keychain.setGenericPassword(ENCRYPTION_KEY_USERNAME, keyString, {
        service: ENCRYPTION_KEY_SERVICE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_SOFTWARE,
      });

      logger.info(
        'Encryption key stored with software-based security (hardware keystore not available)',
      );
    } catch (fallbackError) {
      logger.error('Failed to store encryption key even with fallback', {
        message:
          fallbackError instanceof Error
            ? fallbackError.message
            : 'Unknown error',
        code:
          typeof fallbackError === 'object' &&
          fallbackError &&
          'code' in fallbackError
            ? (fallbackError as { code?: unknown }).code
            : undefined,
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
      logger.info('No encryption key found in keychain');
      return null;
    }

    // Convert base64 string back to ArrayBuffer
    const keyArray = base64ToUint8Array(credentials.password);

    logger.info('Retrieved encryption key from keychain');
    return keyArray.buffer as ArrayBuffer;
  } catch (error) {
    logger.error('Failed to retrieve encryption key', {
      error: error instanceof Error ? { message: error.message } : undefined,
    });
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
      logger.info('First launch detected - generating encryption key');
      key = await generateEncryptionKey();
      await storeEncryptionKey(key);
    }

    return key;
  } catch (error) {
    logger.error('Failed to get or create encryption key', {
      error: error instanceof Error ? { message: error.message } : undefined,
    });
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
    logger.warn('Encryption key deleted from keychain');
  } catch (error) {
    logger.error('Failed to delete encryption key', {
      error: error instanceof Error ? { message: error.message } : undefined,
    });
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
 * Encode string data using base64 for obfuscation
 * Used for sensitive preference storage in AsyncStorage (biometric state, failed attempts, etc.)
 *
 * SECURITY NOTE: This is NOT cryptographic encryption - it's obfuscation to prevent
 * casual inspection. AsyncStorage is sandboxed per-app on mobile, and the real encryption
 * layer is the Realm database using hardware-backed AES-256 keys.
 *
 * Base64 encoding provides defense-in-depth by:
 * - Preventing casual viewing of security state in device file explorers
 * - Making it harder for malware to programmatically detect security settings
 * - Requiring active decoding rather than passive observation
 *
 * @param data - Plain text string to encode
 * @returns Base64 encoded string
 */
/**
 * Obfuscate string data using base64.
 * SECURITY: This is not encryption. Do not store secrets relying on this.
 */
export const obfuscateData = async (data: string): Promise<string> => {
  try {
    const encoded = base64.encode(data);
    return encoded;
  } catch (error) {
    logger.error('Failed to encode data', {
      error: error instanceof Error ? { message: error.message } : undefined,
    });
    throw error;
  }
};

/**
 * Decode base64 encoded data
 * Counterpart to encodeData - decodes obfuscated preference data
 *
 * @param encodedData - Base64 encoded string
 * @returns Decoded plain text string
 */
/**
 * Reverse of obfuscateData - base64 decode.
 */
export const deobfuscateData = async (encodedData: string): Promise<string> => {
  try {
    const decoded = base64.decode(encodedData);
    return decoded;
  } catch (error) {
    logger.error('Failed to decode data', {
      error: error instanceof Error ? { message: error.message } : undefined,
    });
    throw error;
  }
};

/**
 * @deprecated Use obfuscateData instead. Provided for backwards compatibility.
 */
export const encodeData = async (data: string): Promise<string> => {
  if (__DEV__) {
    console.warn('[encryption] encodeData is deprecated, use obfuscateData');
  }
  return obfuscateData(data);
};

/**
 * @deprecated Use deobfuscateData instead. Provided for backwards compatibility.
 */
export const decodeData = async (encodedData: string): Promise<string> => {
  if (__DEV__) {
    console.warn('[encryption] decodeData is deprecated, use deobfuscateData');
  }
  return deobfuscateData(encodedData);
};
