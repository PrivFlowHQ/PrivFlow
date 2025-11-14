import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { MainTabNavigator } from '../../navigation/MainTabNavigator';

// Mock theme to avoid requiring a full provider
jest.mock('../../theme', () => ({
  useTheme: () => ({
    theme: {
      mode: 'light',
      colors: {
        primary: '#007AFF',
        background: '#FFFFFF',
        surface: '#F2F2F7',
        text: '#000000',
        textSecondary: '#6B7280',
        border: '#C6C6C8',
        error: '#FF3B30',
      },
      shadows: { sm: {}, lg: {} },
    },
  }),
}));

// Vector icons are globally mocked in __mocks__

describe('MainTabNavigator', () => {
  it('renders all five tabs with labels', () => {
    const { getAllByText } = render(
      <NavigationContainer>
        <MainTabNavigator />
      </NavigationContainer>,
    );

    // Tab labels (may appear in multiple places; assert at least one occurrence)
    expect(getAllByText('Home').length).toBeGreaterThan(0);
    expect(getAllByText('Calendar').length).toBeGreaterThan(0);
    expect(getAllByText('Tasks').length).toBeGreaterThan(0);
    expect(getAllByText('Email').length).toBeGreaterThan(0);
    expect(getAllByText('Settings').length).toBeGreaterThan(0);
  });
});
