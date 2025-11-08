/**
 * Tests for LoadingOverlay Component
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { LoadingOverlay } from '../../components/LoadingOverlay';

describe('LoadingOverlay', () => {
  it('should not render when visible is false', () => {
    const { toJSON } = render(<LoadingOverlay visible={false} />);

    expect(toJSON()).toBeNull();
  });

  it('should render when visible is true', () => {
    const { toJSON } = render(<LoadingOverlay visible={true} />);

    expect(toJSON()).not.toBeNull();
  });

  it('should display custom message', () => {
    const { getByText } = render(
      <LoadingOverlay visible={true} message="Please wait..." />,
    );

    expect(getByText('Please wait...')).toBeDefined();
  });

  it('should not display message when not provided', () => {
    const { queryByText } = render(<LoadingOverlay visible={true} />);

    // Check for typical loading text patterns
    expect(queryByText('Loading')).toBeNull();
    expect(queryByText('Please wait')).toBeNull();
  });
});
