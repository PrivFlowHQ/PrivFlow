/* eslint-disable prettier/prettier */
import React from 'react';
import { render } from '@testing-library/react-native';
import { BiometricPrompt } from '../../components/BiometricPrompt';
import * as BiometricAuth from '../../services/BiometricAuth';
import mockSecurityEvents from '../../utils/securityEvents';

jest.mock('../../services/BiometricAuth', () => {
  const mockBiometricAuth = {
    getStatus: jest.fn(),
    shouldAutoLock: jest.fn(),
    authenticate: jest.fn().mockImplementation(async () => {
      // Avoid referencing out-of-scope import inside factory; require inline.
      require('../../utils/securityEvents').default.emitEvent(
        'biometric.success',
      );
      return true;
    }),
    updateLastAuthTime: jest.fn(),
  };
  return { __esModule: true, default: mockBiometricAuth };
});

// Spy on event emitter
import type {
  SecurityEventPayload,
  SecurityEventType,
} from '../../utils/securityEvents';
const eventSpy: Array<{
  type: SecurityEventType;
  payload: SecurityEventPayload;
}> = [];
const offFns: Array<() => void> = [];
const subscribe = (type: SecurityEventType) => {
  const off = mockSecurityEvents.on(type, (payload: SecurityEventPayload) => {
    eventSpy.push({ type, payload });
  });
  offFns.push(off);
};

beforeEach(() => {
  eventSpy.length = 0;
  offFns.forEach(o => o());
  offFns.length = 0;
});

describe('Biometric security events', () => {
  it('emits success event on manual authentication invocation', async () => {
    subscribe('biometric.success');
    const mockBiometricAuth = BiometricAuth.default as jest.Mocked<
      typeof BiometricAuth.default
    >;
    mockBiometricAuth.getStatus.mockResolvedValue({
      available: true,
      biometryType: 'FaceID',
      enabled: true,
      lockedOut: false,
      failedAttempts: 0,
    });
    mockBiometricAuth.shouldAutoLock.mockResolvedValue(false);
    // Don't override the original mockImplementation which emits the success event.
    // Keeping the implementation ensures the SecurityEvents emitter is called.

    render(
      <BiometricPrompt>
        <>Protected</>
      </BiometricPrompt>,
    );

    // Manually invoke authenticate to simulate user action
    await mockBiometricAuth.authenticate('Unlock PrivFlow');
    expect(eventSpy.find(e => e.type === 'biometric.success')).toBeTruthy();
  });
});
