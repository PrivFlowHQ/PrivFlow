import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import ErrorBoundary from '../../utils/ErrorBoundary';

const Boom: React.FC = () => {
  throw new Error('boom');
};

describe('ErrorBoundary', () => {
  const originalConsoleError = console.error;

  beforeAll(() => {
    // Silence React error boundary logs in test output

    console.error = jest.fn();
  });

  afterAll(() => {
    // Restore console.error

    console.error = originalConsoleError;
  });

  it('renders fallback when child throws', () => {
    const { getByText } = render(
      <ErrorBoundary fallback={<Text>Fallback UI</Text>}>
        <Boom />
      </ErrorBoundary>,
    );

    expect(getByText('Fallback UI')).toBeTruthy();
  });

  it('renders children when no error occurs', () => {
    const { getByText } = render(
      <ErrorBoundary fallback={<Text>Fallback UI</Text>}>
        <Text>Safe Child</Text>
      </ErrorBoundary>,
    );

    expect(getByText('Safe Child')).toBeTruthy();
  });
});
