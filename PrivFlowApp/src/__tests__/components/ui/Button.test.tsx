/**
 * Button Component Tests
 */

import React from 'react';
import { Text } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { ThemeProvider } from '../../../theme';
import { Button } from '../../../components/ui/Button';

describe('Button', () => {
  it('should render correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button>Click Me</Button>
      </ThemeProvider>,
    );

    expect(getByText('Click Me')).toBeTruthy();
  });

  it('should call onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <ThemeProvider>
        <Button onPress={onPress}>Click Me</Button>
      </ThemeProvider>,
    );

    fireEvent.press(getByText('Click Me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <ThemeProvider>
        <Button onPress={onPress} disabled>
          Click Me
        </Button>
      </ThemeProvider>,
    );

    fireEvent.press(getByText('Click Me'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('should not call onPress when loading', () => {
    const onPress = jest.fn();
    const { getByRole } = render(
      <ThemeProvider>
        <Button onPress={onPress} loading>
          Click Me
        </Button>
      </ThemeProvider>,
    );

    const button = getByRole('button', { busy: true });
    fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('should render primary variant correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant="primary">Primary</Button>
      </ThemeProvider>,
    );

    expect(getByText('Primary')).toBeTruthy();
  });

  it('should render secondary variant correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant="secondary">Secondary</Button>
      </ThemeProvider>,
    );

    expect(getByText('Secondary')).toBeTruthy();
  });

  it('should render outlined variant correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant="outlined">Outlined</Button>
      </ThemeProvider>,
    );

    expect(getByText('Outlined')).toBeTruthy();
  });

  it('should render text variant correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant="text">Text</Button>
      </ThemeProvider>,
    );

    expect(getByText('Text')).toBeTruthy();
  });

  it('should render small size correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button size="sm">Small</Button>
      </ThemeProvider>,
    );

    expect(getByText('Small')).toBeTruthy();
  });

  it('should render large size correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button size="lg">Large</Button>
      </ThemeProvider>,
    );

    expect(getByText('Large')).toBeTruthy();
  });

  it('should render with icon left', () => {
    const { getByText, getByTestId } = render(
      <ThemeProvider>
        <Button iconLeft={<Text testID="icon-left">👈</Text>}>With Icon</Button>
      </ThemeProvider>,
    );

    expect(getByText('With Icon')).toBeTruthy();
    expect(getByTestId('icon-left')).toBeTruthy();
  });

  it('should render with icon right', () => {
    const { getByText, getByTestId } = render(
      <ThemeProvider>
        <Button iconRight={<Text testID="icon-right">👉</Text>}>
          With Icon
        </Button>
      </ThemeProvider>,
    );

    expect(getByText('With Icon')).toBeTruthy();
    expect(getByTestId('icon-right')).toBeTruthy();
  });

  it('should render loading state correctly', () => {
    const { getByRole } = render(
      <ThemeProvider>
        <Button loading>Loading</Button>
      </ThemeProvider>,
    );

    expect(getByRole('button', { busy: true })).toBeTruthy();
  });

  it('should render with custom testID', () => {
    const { getByTestId } = render(
      <ThemeProvider>
        <Button testID="custom-button">Custom</Button>
      </ThemeProvider>,
    );

    expect(getByTestId('custom-button')).toBeTruthy();
  });

  it('should have correct accessibility props', () => {
    const { getByRole } = render(
      <ThemeProvider>
        <Button accessibilityLabel="Custom Label">Button</Button>
      </ThemeProvider>,
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should handle invalid variant gracefully', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant={'invalid' as any}>Invalid Variant</Button>
      </ThemeProvider>,
    );

    expect(getByText('Invalid Variant')).toBeTruthy();
  });

  it('should render disabled outlined button correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant="outlined" disabled>
          Disabled Outlined
        </Button>
      </ThemeProvider>,
    );

    expect(getByText('Disabled Outlined')).toBeTruthy();
  });

  it('should render disabled text button correctly', () => {
    const { getByText } = render(
      <ThemeProvider>
        <Button variant="text" disabled>
          Disabled Text
        </Button>
      </ThemeProvider>,
    );

    expect(getByText('Disabled Text')).toBeTruthy();
  });
});
