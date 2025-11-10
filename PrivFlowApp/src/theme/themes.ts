/**
 * Theme Configurations
 *
 * Light and dark theme definitions
 */

import { Theme } from './types';
import * as tokens from './tokens';

/**
 * Light Theme
 */
export const lightTheme: Theme = {
  mode: 'light',
  colors: {
    // Background colors
    background: tokens.colors.neutral[0],
    backgroundSecondary: tokens.colors.neutral[50],
    backgroundTertiary: tokens.colors.neutral[100],

    // Surface colors
    surface: tokens.colors.neutral[0],
    surfaceSecondary: tokens.colors.neutral[50],

    // Text colors
    text: tokens.colors.neutral[900],
    textSecondary: tokens.colors.neutral[700],
    textTertiary: tokens.colors.neutral[500],
    textInverse: tokens.colors.neutral[0],

    // Border colors
    border: tokens.colors.neutral[300],
    borderLight: tokens.colors.neutral[200],

    // Brand colors
    primary: tokens.colors.primary[500],
    primaryLight: tokens.colors.primary[400],
    primaryDark: tokens.colors.primary[700],

    secondary: tokens.colors.secondary[500],
    secondaryLight: tokens.colors.secondary[400],
    secondaryDark: tokens.colors.secondary[700],

    accent: tokens.colors.accent[500],
    accentLight: tokens.colors.accent[400],
    accentDark: tokens.colors.accent[700],

    // Semantic colors
    success: tokens.colors.semantic.success,
    successLight: tokens.colors.semantic.successLight,
    successDark: tokens.colors.semantic.successDark,

    warning: tokens.colors.semantic.warning,
    warningLight: tokens.colors.semantic.warningLight,
    warningDark: tokens.colors.semantic.warningDark,

    error: tokens.colors.semantic.error,
    errorLight: tokens.colors.semantic.errorLight,
    errorDark: tokens.colors.semantic.errorDark,

    info: tokens.colors.semantic.info,
    infoLight: tokens.colors.semantic.infoLight,
    infoDark: tokens.colors.semantic.infoDark,

    // Privacy indicators
    privacyLocal: tokens.colors.privacy.local,
    privacyCloud: tokens.colors.privacy.cloud,
    privacyEncrypted: tokens.colors.privacy.encrypted,
  },

  // Design tokens
  spacing: tokens.spacing,
  borderRadius: tokens.borderRadius,
  typography: tokens.typography,
  shadows: tokens.shadows,
  animation: tokens.animation,
  zIndex: tokens.zIndex,
};

/**
 * Dark Theme
 */
export const darkTheme: Theme = {
  mode: 'dark',
  colors: {
    // Background colors
    background: tokens.colors.neutral[900],
    backgroundSecondary: tokens.colors.neutral[800],
    backgroundTertiary: tokens.colors.neutral[700],

    // Surface colors
    surface: tokens.colors.neutral[800],
    surfaceSecondary: tokens.colors.neutral[700],

    // Text colors
    text: tokens.colors.neutral[0],
    textSecondary: tokens.colors.neutral[200],
    textTertiary: tokens.colors.neutral[400],
    textInverse: tokens.colors.neutral[900],

    // Border colors
    border: tokens.colors.neutral[700],
    borderLight: tokens.colors.neutral[800],

    // Brand colors (slightly adjusted for dark mode)
    primary: tokens.colors.primary[400],
    primaryLight: tokens.colors.primary[300],
    primaryDark: tokens.colors.primary[600],

    secondary: tokens.colors.secondary[400],
    secondaryLight: tokens.colors.secondary[300],
    secondaryDark: tokens.colors.secondary[600],

    accent: tokens.colors.accent[400],
    accentLight: tokens.colors.accent[300],
    accentDark: tokens.colors.accent[600],

    // Semantic colors (adjusted for dark mode)
    success: tokens.colors.semantic.successLight,
    successLight: tokens.colors.semantic.success,
    successDark: tokens.colors.semantic.successDark,

    warning: tokens.colors.semantic.warningLight,
    warningLight: tokens.colors.semantic.warning,
    warningDark: tokens.colors.semantic.warningDark,

    error: tokens.colors.semantic.errorLight,
    errorLight: tokens.colors.semantic.error,
    errorDark: tokens.colors.semantic.errorDark,

    info: tokens.colors.semantic.infoLight,
    infoLight: tokens.colors.semantic.info,
    infoDark: tokens.colors.semantic.infoDark,

    // Privacy indicators
    privacyLocal: tokens.colors.accent[400],
    privacyCloud: tokens.colors.primary[400],
    privacyEncrypted: tokens.colors.secondary[400],
  },

  // Design tokens (same as light theme)
  spacing: tokens.spacing,
  borderRadius: tokens.borderRadius,
  typography: tokens.typography,
  shadows: tokens.shadows,
  animation: tokens.animation,
  zIndex: tokens.zIndex,
};
