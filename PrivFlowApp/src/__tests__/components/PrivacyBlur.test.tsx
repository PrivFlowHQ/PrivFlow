import React from 'react';
import { render } from '@testing-library/react-native';
import { PrivacyBlur } from '../../components/PrivacyBlur';

// Mock BlurView
jest.mock('@react-native-community/blur', () => ({
  BlurView: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
}));

// Mock useBackgroundBlur
jest.mock('../../hooks/useBackgroundBlur', () => ({
  useBackgroundBlur: jest.fn(),
}));

import { useBackgroundBlur } from '../../hooks/useBackgroundBlur';
import { Alert } from 'react-native';

describe('PrivacyBlur', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Ensure Alert is always mocked for this suite as well
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  });

  it('renders nothing when app is foreground', () => {
    (useBackgroundBlur as jest.Mock).mockReturnValue(false);
    const { toJSON } = render(<PrivacyBlur />);
    expect(toJSON()).toBeNull();
  });

  it('renders blur overlay when app is background', () => {
    (useBackgroundBlur as jest.Mock).mockReturnValue(true);
    const { toJSON } = render(<PrivacyBlur blurAmount={80} blurType="dark" />);
    expect(toJSON()).not.toBeNull();
  });
});
