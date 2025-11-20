/**
 * Tests for SettingsScreen
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { SettingsScreen } from '../../../screens/settings/SettingsScreen';
import { ThemeProvider } from '../../../theme/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';

jest.mock('../../../dev/seed', () => ({
  seedDevData: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('../../../database', () => ({
  clearDatabase: jest.fn().mockResolvedValue(undefined),
  initializeDatabase: jest.fn().mockResolvedValue(undefined),
}));

// Declare global __DEV__ for tests
declare const global: typeof globalThis & { __DEV__: boolean };

const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
  addListener: jest.fn(() => jest.fn()),
} as any;

const mockRoute = {
  key: 'settings',
  name: 'Settings' as const,
  params: undefined,
} as any;

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 375, height: 812 },
        insets: { top: 44, left: 0, right: 0, bottom: 34 },
      }}
    >
      <ThemeProvider>{component}</ThemeProvider>
    </SafeAreaProvider>,
  );
};

describe('SettingsScreen', () => {
  const originalDev = global.__DEV__;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    global.__DEV__ = originalDev;
  });

  it('should render settings screen', () => {
    const { getByText } = renderWithProviders(
      <SettingsScreen navigation={mockNavigation} route={mockRoute} />,
    );

    // Check for theme text that's always visible
    expect(getByText(/Theme can also follow system appearance/i)).toBeTruthy();
  });

  it('should display theme section', () => {
    const { getByText } = renderWithProviders(
      <SettingsScreen navigation={mockNavigation} route={mockRoute} />,
    );

    expect(getByText(/Theme can also follow system appearance/i)).toBeTruthy();
  });

  it('should show dev tools in development mode', () => {
    global.__DEV__ = true;

    const { getByText } = renderWithProviders(
      <SettingsScreen navigation={mockNavigation} route={mockRoute} />,
    );

    expect(getByText(/seed demo data/i)).toBeTruthy();
    expect(getByText(/clear dev data/i)).toBeTruthy();
  });

  it('should not show dev tools in production', () => {
    global.__DEV__ = false;

    const { queryByText } = renderWithProviders(
      <SettingsScreen navigation={mockNavigation} route={mockRoute} />,
    );

    expect(queryByText(/seed demo data/i)).toBeNull();
    expect(queryByText(/clear dev data/i)).toBeNull();
  });
});
