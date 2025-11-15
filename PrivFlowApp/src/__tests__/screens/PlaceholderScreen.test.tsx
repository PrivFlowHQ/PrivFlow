import React from 'react';
import { render } from '@testing-library/react-native';
import { PlaceholderScreen } from '../../screens/PlaceholderScreen';
import { ThemeProvider } from '../../theme/ThemeProvider';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider>{ui}</ThemeProvider>);

describe('PlaceholderScreen', () => {
  it('renders title and optional description', () => {
    const { getByText, rerender, queryByText } = renderWithTheme(
      <PlaceholderScreen title="Hello" description="World" />,
    );
    expect(getByText('Hello')).toBeTruthy();
    expect(getByText('World')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <PlaceholderScreen title="Only Title" />
      </ThemeProvider>,
    );
    expect(getByText('Only Title')).toBeTruthy();
    expect(queryByText('World')).toBeNull();
  });
});
