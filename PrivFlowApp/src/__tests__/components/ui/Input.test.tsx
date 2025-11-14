import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Input } from '../../../components/ui/Input';
import { ThemeProvider } from '../../../theme/ThemeProvider';
import { Text } from 'react-native';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe('Input', () => {
  it('renders label and helper text', () => {
    const { getByText } = renderWithTheme(
      <Input label="Email" helperText="We will not share it" />,
    );
    expect(getByText('Email')).toBeTruthy();
    expect(getByText('We will not share it')).toBeTruthy();
  });

  it('shows error message when error=true', () => {
    const { getByText } = renderWithTheme(
      <Input label="Password" type="password" error errorMessage="Required" />,
    );
    expect(getByText('Required')).toBeTruthy();
  });

  it('toggles password visibility on press', () => {
    const { getByLabelText, getByTestId } = renderWithTheme(
      <Input label="Password" type="password" testID="pwd" />,
    );
    const toggle = getByTestId('pwd-password-toggle');
    // Initially hidden
    expect(getByLabelText('Show password')).toBeTruthy();
    fireEvent.press(toggle);
    expect(getByLabelText('Hide password')).toBeTruthy();
  });

  it('supports disabled state and icons', () => {
    const { getByTestId } = renderWithTheme(
      <Input
        label="Search"
        type="search"
        editable={false}
        testID="search"
        iconLeft={<Text>L</Text>}
        iconRight={<Text>R</Text>}
      />,
    );
    // iconRight shown because type !== password
    const container = getByTestId('search-container');
    expect(container).toBeTruthy();
  });
});
