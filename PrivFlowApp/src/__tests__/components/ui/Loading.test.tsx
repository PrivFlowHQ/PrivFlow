import React from 'react';
import { render } from '@testing-library/react-native';
import { Loading } from '../../../components/ui/Loading';
import { ThemeProvider } from '../../../theme';

const renderWithTheme = (component: React.ReactElement) =>
  render(<ThemeProvider>{component}</ThemeProvider>);

describe('Loading', () => {
  it('renders with default size (md)', () => {
    const { getByTestId } = renderWithTheme(<Loading testID="loading" />);
    expect(getByTestId('loading')).toBeTruthy();
  });

  it('renders with small size', () => {
    const { getByTestId } = renderWithTheme(
      <Loading size="sm" testID="loading-sm" />,
    );
    expect(getByTestId('loading-sm')).toBeTruthy();
  });

  it('renders with large size', () => {
    const { getByTestId } = renderWithTheme(
      <Loading size="lg" testID="loading-lg" />,
    );
    expect(getByTestId('loading-lg')).toBeTruthy();
  });

  it('renders with message', () => {
    const { getByText } = renderWithTheme(
      <Loading message="Loading data..." />,
    );
    expect(getByText('Loading data...')).toBeTruthy();
  });

  it('renders without message', () => {
    const { queryByText } = renderWithTheme(<Loading />);
    expect(queryByText('Loading')).toBeNull();
  });

  it('renders fullScreen mode', () => {
    const { getByTestId } = renderWithTheme(
      <Loading fullScreen testID="fullscreen-loading" />,
    );
    expect(getByTestId('fullscreen-loading')).toBeTruthy();
  });

  it('renders inline mode (not fullScreen)', () => {
    const { getByTestId } = renderWithTheme(
      <Loading fullScreen={false} testID="inline-loading" />,
    );
    expect(getByTestId('inline-loading')).toBeTruthy();
  });
});
