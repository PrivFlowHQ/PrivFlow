import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { BiometricPrompt } from '../../components/BiometricPrompt';
import * as BiometricAuth from '../../services/BiometricAuth';

jest.mock('../../services/BiometricAuth', () => {
  const mockBiometricAuth = {
    getStatus: jest.fn().mockResolvedValue({
      available: true,
      biometryType: 'FaceID',
      enabled: true,
      lockedOut: false,
      failedAttempts: 0,
    }),
    // Force prompt requirement
    shouldAutoLock: jest.fn().mockResolvedValue(true),
    // Fail authentication to keep prompt visible
    authenticate: jest.fn().mockResolvedValue(false),
    updateLastAuthTime: jest.fn(),
  };
  return { __esModule: true, default: mockBiometricAuth };
});

// Basic accessibility presence checks
describe('BiometricPrompt accessibility', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(async () => {
    // Allow pending timers/promises to settle
    await new Promise(resolve => setTimeout(resolve, 100));
  });

  it('renders loading state with progressbar role', () => {
    const mockBiometricAuth = BiometricAuth.default as jest.Mocked<
      typeof BiometricAuth.default
    >;
    // Force pending status to keep loading visible briefly
    mockBiometricAuth.getStatus.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                available: true,
                biometryType: 'FaceID',
                enabled: true,
                lockedOut: false,
                failedAttempts: 0,
              }),
            50,
          ),
        ),
    );
    const { getByLabelText } = render(
      <BiometricPrompt>
        <>Protected Content</>
      </BiometricPrompt>,
    );
    expect(getByLabelText('Loading biometric status')).toBeTruthy();
  });

  it('renders authentication required alert', async () => {
    const { findByLabelText } = render(
      <BiometricPrompt>
        <>Protected Content</>
      </BiometricPrompt>,
    );
    const node = await findByLabelText('Biometric authentication required');
    expect(node).toBeTruthy();
  });

  it('renders Authenticate button with correct accessibility label', async () => {
    const { findByLabelText } = render(
      <BiometricPrompt>
        <>Protected Content</>
      </BiometricPrompt>,
    );

    const btn = await findByLabelText('Authenticate with biometric');
    expect(btn).toBeTruthy();
  });
});
