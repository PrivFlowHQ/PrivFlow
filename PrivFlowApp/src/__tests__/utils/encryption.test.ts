import * as Keychain from 'react-native-keychain';
import base64 from 'react-native-base64';
import {
  generateEncryptionKey,
  storeEncryptionKey,
  getEncryptionKey,
  getOrCreateEncryptionKey,
  deleteEncryptionKey,
  isValidEncryptionKey,
} from '../../utils/encryption';

// Mock react-native-keychain
jest.mock('react-native-keychain');

// Type declarations for global
declare const global: {
  crypto?: {
    getRandomValues: (array: Uint8Array) => void;
  };
};

// Helper to convert Uint8Array to base64 (matching encryption.ts implementation)
const uint8ArrayToBase64 = (bytes: Uint8Array): string => {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return base64.encode(binary);
};

// Mock crypto.getRandomValues
const mockRandomValues = jest.fn();
global.crypto = {
  getRandomValues: mockRandomValues,
} satisfies typeof global.crypto;

describe('Encryption Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock getRandomValues to return predictable values for testing
    mockRandomValues.mockImplementation((array: Uint8Array) => {
      for (let i = 0; i < array.length; i++) {
        array[i] = i % 256;
      }
      return array;
    });
  });

  describe('generateEncryptionKey', () => {
    it('should generate a 64-byte encryption key', async () => {
      const key = await generateEncryptionKey();

      expect(key).toBeInstanceOf(ArrayBuffer);
      expect(key.byteLength).toBe(64);
    });

    it('should use crypto.getRandomValues for secure random generation', async () => {
      await generateEncryptionKey();

      expect(mockRandomValues).toHaveBeenCalledTimes(1);
      expect(mockRandomValues).toHaveBeenCalledWith(expect.any(Uint8Array));
    });

    it('should throw error if crypto.getRandomValues is not available', async () => {
      // Temporarily remove crypto.getRandomValues
      const originalCrypto = global.crypto;
      try {
        global.crypto = undefined;

        await expect(generateEncryptionKey()).rejects.toThrow(
          'crypto.getRandomValues not available',
        );
      } finally {
        // Restore even if test fails
        global.crypto = originalCrypto;
      }
    });
  });

  describe('storeEncryptionKey', () => {
    it('should store encryption key in keychain as base64', async () => {
      const key = new Uint8Array(64).fill(42).buffer;
      (Keychain.setGenericPassword as jest.Mock).mockResolvedValue(true);

      await storeEncryptionKey(key);

      expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
        'realm-encryption-key',
        expect.any(String),
        {
          service: 'com.privflow.app.encryption',
          accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
          securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
        },
      );
    });

    it('should throw error if keychain storage fails', async () => {
      const key = new Uint8Array(64).buffer;
      (Keychain.setGenericPassword as jest.Mock).mockRejectedValue(
        new Error('Keychain error'),
      );

      await expect(storeEncryptionKey(key)).rejects.toThrow('Keychain error');
    });
  });

  describe('getEncryptionKey', () => {
    it('should retrieve encryption key from keychain', async () => {
      const expectedKey = new Uint8Array(64).fill(42);
      const base64Key = uint8ArrayToBase64(expectedKey);

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: 'realm-encryption-key',
        password: base64Key,
        service: 'com.privflow.app.encryption',
      });

      const key = await getEncryptionKey();

      expect(key).not.toBeNull();
      expect(key!.byteLength).toBe(64);
      expect(new Uint8Array(key!)).toEqual(expectedKey);
    });

    it('should return null if no key exists in keychain', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);

      const key = await getEncryptionKey();

      expect(key).toBeNull();
    });

    it('should throw error if keychain retrieval fails', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockRejectedValue(
        new Error('Keychain error'),
      );

      await expect(getEncryptionKey()).rejects.toThrow('Keychain error');
    });
  });

  describe('getOrCreateEncryptionKey', () => {
    it('should return existing key if it exists', async () => {
      const existingKey = new Uint8Array(64).fill(99);
      const base64Key = uint8ArrayToBase64(existingKey);

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: 'realm-encryption-key',
        password: base64Key,
        service: 'com.privflow.app.encryption',
      });

      const key = await getOrCreateEncryptionKey();

      expect(key.byteLength).toBe(64);
      expect(new Uint8Array(key)).toEqual(existingKey);
      expect(Keychain.setGenericPassword).not.toHaveBeenCalled();
    });

    it('should generate and store new key on first launch', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);
      (Keychain.setGenericPassword as jest.Mock).mockResolvedValue(true);

      const key = await getOrCreateEncryptionKey();

      expect(key.byteLength).toBe(64);
      expect(Keychain.getGenericPassword).toHaveBeenCalled();
      expect(Keychain.setGenericPassword).toHaveBeenCalled();
    });
  });

  describe('deleteEncryptionKey', () => {
    it('should delete encryption key from keychain', async () => {
      (Keychain.resetGenericPassword as jest.Mock).mockResolvedValue(true);

      await deleteEncryptionKey();

      expect(Keychain.resetGenericPassword).toHaveBeenCalledWith({
        service: 'com.privflow.app.encryption',
      });
    });

    it('should throw error if keychain deletion fails', async () => {
      (Keychain.resetGenericPassword as jest.Mock).mockRejectedValue(
        new Error('Keychain error'),
      );

      await expect(deleteEncryptionKey()).rejects.toThrow('Keychain error');
    });
  });

  describe('isValidEncryptionKey', () => {
    it('should return true for valid 64-byte key', () => {
      const validKey = new Uint8Array(64).buffer;

      expect(isValidEncryptionKey(validKey)).toBe(true);
    });

    it('should return false for key with wrong size', () => {
      const invalidKey32 = new Uint8Array(32).buffer;
      const invalidKey128 = new Uint8Array(128).buffer;

      expect(isValidEncryptionKey(invalidKey32)).toBe(false);
      expect(isValidEncryptionKey(invalidKey128)).toBe(false);
    });
  });

  describe('End-to-End encryption flow', () => {
    it('should generate, store, and retrieve key successfully', async () => {
      let storedKey: string | null = null;

      // Mock keychain storage
      (Keychain.setGenericPassword as jest.Mock).mockImplementation(
        async (_username, password) => {
          storedKey = password;
          return true;
        },
      );

      (Keychain.getGenericPassword as jest.Mock).mockImplementation(
        async () => {
          if (storedKey) {
            return {
              username: 'realm-encryption-key',
              password: storedKey,
              service: 'com.privflow.app.encryption',
            };
          }
          return false;
        },
      );

      // First launch - generate and store
      const key1 = await getOrCreateEncryptionKey();
      expect(key1.byteLength).toBe(64);
      expect(storedKey).not.toBeNull();

      // Second launch - retrieve existing
      const key2 = await getOrCreateEncryptionKey();
      expect(key2.byteLength).toBe(64);
      expect(new Uint8Array(key1)).toEqual(new Uint8Array(key2));
    });
  });
});
