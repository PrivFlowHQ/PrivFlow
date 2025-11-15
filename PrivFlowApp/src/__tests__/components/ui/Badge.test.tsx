import React from 'react';
import { render } from '@testing-library/react-native';
import { Badge } from '../../../components/ui/Badge';
import { ThemeProvider } from '../../../theme/ThemeProvider';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe('Badge', () => {
  it('renders text badge with variants', () => {
    const { rerender, getByText } = renderWithTheme(<Badge>5</Badge>);
    expect(getByText('5')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Badge variant="success">OK</Badge>
      </ThemeProvider>,
    );
    expect(getByText('OK')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Badge variant="warning">W</Badge>
      </ThemeProvider>,
    );
    expect(getByText('W')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Badge variant="error">E</Badge>
      </ThemeProvider>,
    );
    expect(getByText('E')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Badge variant="info">I</Badge>
      </ThemeProvider>,
    );
    expect(getByText('I')).toBeTruthy();
  });

  it('renders dot variant with accessibility label', () => {
    const { getByLabelText } = renderWithTheme(
      <Badge dot variant="secondary" accessibilityLabel="status: syncing" />,
    );
    expect(getByLabelText('status: syncing')).toBeTruthy();
  });
});
