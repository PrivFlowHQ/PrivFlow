/**
 * Theme Provider Tests
 */

import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import { ThemeProvider, useTheme } from '../../theme/ThemeProvider';
import * as RN from 'react-native';
import { fireEvent } from '@testing-library/react-native';

// Test component that uses theme
const TestComponent = () => {
  const { theme, themeMode } = useTheme();
  return (
    <>
      <Text testID="theme-mode">{themeMode}</Text>
      <Text testID="background-color">{theme.colors.background}</Text>
    </>
  );
};

describe('ThemeProvider', () => {
  it('should provide light theme by default', () => {
    const { getByTestId } = render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>,
    );

    // Default system is light
    expect(getByTestId('theme-mode').props.children).toBe('light');
  });

  it('should provide dark theme when initialMode is dark', () => {
    const { getByTestId } = render(
      <ThemeProvider initialMode="dark">
        <TestComponent />
      </ThemeProvider>,
    );

    expect(getByTestId('theme-mode').props.children).toBe('dark');
  });

  it('should provide correct colors for light theme', () => {
    const { getByTestId } = render(
      <ThemeProvider initialMode="light">
        <TestComponent />
      </ThemeProvider>,
    );

    expect(getByTestId('background-color').props.children).toBe('#FFFFFF');
  });

  it('should provide correct colors for dark theme', () => {
    const { getByTestId } = render(
      <ThemeProvider initialMode="dark">
        <TestComponent />
      </ThemeProvider>,
    );

    expect(getByTestId('background-color').props.children).toBe('#212121');
  });

  it('should throw error when useTheme is used outside ThemeProvider', () => {
    // Suppress console.error for this test
    const consoleError = console.error;
    console.error = jest.fn();

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useTheme must be used within a ThemeProvider');

    console.error = consoleError;
  });

  it('respects system dark mode when initialMode is auto and toggles correctly', () => {
    const spy = jest.spyOn(RN, 'useColorScheme').mockReturnValue('dark');

    const ToggleComponent = () => {
      const { themeMode, toggleTheme } = useTheme();
      return (
        <>
          <Text testID="mode">{themeMode}</Text>
          <Text testID="toggle" onPress={toggleTheme}>
            toggle
          </Text>
        </>
      );
    };

    const { getByTestId } = render(
      <ThemeProvider initialMode="auto">
        <ToggleComponent />
      </ThemeProvider>,
    );

    // Auto + system dark -> dark
    expect(getByTestId('mode').props.children).toBe('dark');

    // Toggle from auto should flip to opposite of system (light)
    fireEvent.press(getByTestId('toggle'));
    expect(getByTestId('mode').props.children).toBe('light');

    spy.mockRestore();
  });

  it('setThemeMode updates mode explicitly', () => {
    const SetModeComponent = () => {
      const { themeMode, setThemeMode } = useTheme();
      return (
        <>
          <Text testID="mode">{themeMode}</Text>
          <Text testID="set" onPress={() => setThemeMode('dark')}>
            set
          </Text>
        </>
      );
    };

    const { getByTestId } = render(
      <ThemeProvider initialMode="light">
        <SetModeComponent />
      </ThemeProvider>,
    );

    expect(getByTestId('mode').props.children).toBe('light');
    fireEvent.press(getByTestId('set'));
    expect(getByTestId('mode').props.children).toBe('dark');
  });
});
