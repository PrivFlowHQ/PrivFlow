/**
 * Theme Context & Provider
 *
 * Provides theme to all components via React Context
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Theme, ThemeMode } from './types';
import { lightTheme, darkTheme } from './themes';

/**
 * Theme Context type
 */
interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode | 'auto') => void;
  toggleTheme: () => void;
}

/**
 * Theme Context
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Theme Provider Props
 */
interface ThemeProviderProps {
  children: ReactNode;
  initialMode?: ThemeMode | 'auto';
}

/**
 * Theme Provider Component
 *
 * Provides theme context to all children
 *
 * @example
 * ```tsx
 * <ThemeProvider initialMode="auto">
 *   <App />
 * </ThemeProvider>
 * ```
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode = 'auto',
}) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode | 'auto'>(
    initialMode,
  );

  // Determine the actual theme mode
  const actualThemeMode: ThemeMode =
    themeMode === 'auto'
      ? systemColorScheme === 'dark'
        ? 'dark'
        : 'light'
      : themeMode;

  // Get the theme based on the mode
  const theme = actualThemeMode === 'dark' ? darkTheme : lightTheme;

  /**
   * Set theme mode
   */
  const setThemeMode = (mode: ThemeMode | 'auto') => {
    setThemeModeState(mode);
  };

  /**
   * Toggle between light and dark theme
   */
  const toggleTheme = () => {
    setThemeModeState(prev => {
      if (prev === 'auto') {
        // If auto, toggle to opposite of current system
        return systemColorScheme === 'dark' ? 'light' : 'dark';
      }
      return prev === 'light' ? 'dark' : 'light';
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeMode: actualThemeMode,
        setThemeMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook to access theme
 *
 * @returns Theme context
 *
 * @example
 * ```tsx
 * const { theme, toggleTheme } = useTheme();
 * ```
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
