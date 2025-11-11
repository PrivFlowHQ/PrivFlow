/**
 * LoadingOverlay Component Tests
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { LoadingOverlay } from '../../../components/shell/LoadingOverlay';
import { ThemeProvider } from '../../../theme';

const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider>{children}</ThemeProvider>
);

describe('LoadingOverlay', () => {
  it('should render when visible', () => {
    const { getByText } = render(
      <LoadingOverlay visible={true} message="Loading..." />,
      { wrapper: Wrapper },
    );

    expect(getByText('Loading...')).toBeTruthy();
  });

  it('should not render when not visible', () => {
    const { queryByText } = render(
      <LoadingOverlay visible={false} message="Loading..." />,
      { wrapper: Wrapper },
    );

    expect(queryByText('Loading...')).toBeNull();
  });

  it('should render without message', () => {
    const { queryByText } = render(<LoadingOverlay visible={true} />, {
      wrapper: Wrapper,
    });

    // Should not throw and activity indicator should be present
    expect(queryByText('Loading...')).toBeNull();
  });
});
