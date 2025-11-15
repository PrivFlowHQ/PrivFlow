/* eslint-disable prettier/prettier */
import biometricAuth from '../../services/BiometricAuth';
import ReactNativeBiometrics from 'react-native-biometrics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import base64 from 'react-native-base64';
import SecurityEvents from '../../utils/securityEvents';
import type {
  SecurityEventType,
  SecurityEventPayload,
} from '../../utils/securityEvents';

jest.mock('react-native-biometrics');
jest.mock('@react-native-async-storage/async-storage');

// Helper to encode values for obfuscated storage
const enc = (v: string) => base64.encode(v);

describe('Biometric SecurityEvents integration', () => {
  const events: Array<{
    type: SecurityEventType;
    payload: SecurityEventPayload;
  }> = [];
  const offFns: Array<() => void> = [];
  const subscribe = (type: Parameters<typeof SecurityEvents.on>[0]) => {
    const off = SecurityEvents.on(type, (payload: SecurityEventPayload) =>
      events.push({ type, payload }),
    );
    offFns.push(off);
  };

  beforeEach(() => {
    jest.clearAllMocks();
    events.length = 0;
    offFns.forEach(o => o());
    offFns.length = 0;
  });

  it('emits biometric.failure on failed auth', async () => {
    subscribe('biometric.failure');

    const mockBiometrics = ReactNativeBiometrics as unknown as jest.Mocked<
      typeof ReactNativeBiometrics
    >;
    (
      mockBiometrics as unknown as {
        prototype: { isSensorAvailable: jest.Mock };
      }
    ).prototype.isSensorAvailable = jest.fn().mockResolvedValue({
      available: true,
      biometryType: 'FaceID',
    });
    (
      mockBiometrics as unknown as { prototype: { simplePrompt: jest.Mock } }
    ).prototype.simplePrompt = jest.fn().mockResolvedValue({
      success: false,
    });

    // Initial storage state: not locked, 0 failed attempts
    (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
      if (key.includes('lockout')) return Promise.resolve(enc('false'));
      if (key.includes('failed_attempts')) return Promise.resolve(enc('0'));
      return Promise.resolve(null);
    });

    const success = await biometricAuth.authenticate('Test');
    expect(success).toBe(false);

    // Event asserted
    expect(events.some(e => e.type === 'biometric.failure')).toBe(true);
  });

  it('emits biometric.lockout when max attempts reached', async () => {
    subscribe('biometric.failure');
    subscribe('biometric.lockout');

    const mockBiometrics = ReactNativeBiometrics as unknown as jest.Mocked<
      typeof ReactNativeBiometrics
    >;
    (
      mockBiometrics as unknown as {
        prototype: { isSensorAvailable: jest.Mock };
      }
    ).prototype.isSensorAvailable = jest.fn().mockResolvedValue({
      available: true,
      biometryType: 'TouchID',
    });
    (
      mockBiometrics as unknown as { prototype: { simplePrompt: jest.Mock } }
    ).prototype.simplePrompt = jest.fn().mockResolvedValue({
      success: false,
    });

    // Start at 2 failed attempts, not locked
    (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
      if (key.includes('lockout')) return Promise.resolve(enc('false'));
      if (key.includes('failed_attempts')) return Promise.resolve(enc('2'));
      return Promise.resolve(null);
    });

    const success = await biometricAuth.authenticate('Test');
    expect(success).toBe(false);

    // Should have emitted failure and lockout
    expect(events.some(e => e.type === 'biometric.failure')).toBe(true);
    expect(events.some(e => e.type === 'biometric.lockout')).toBe(true);
  });
});
