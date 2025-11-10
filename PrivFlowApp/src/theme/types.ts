/**
 * Theme Types
 *
 * TypeScript definitions for the theme system
 */

import { ViewStyle, StyleProp } from 'react-native';
import * as tokens from './tokens';

/**
 * Color values type
 */
export type ColorValue = string;

/**
 * Shadow style type
 */
export type ShadowStyle = {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
};

/**
 * Theme mode
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Theme interface
 */
export interface Theme {
  mode: ThemeMode;
  colors: {
    // Background colors
    background: ColorValue;
    backgroundSecondary: ColorValue;
    backgroundTertiary: ColorValue;

    // Surface colors
    surface: ColorValue;
    surfaceSecondary: ColorValue;

    // Text colors
    text: ColorValue;
    textSecondary: ColorValue;
    textTertiary: ColorValue;
    textInverse: ColorValue;

    // Border colors
    border: ColorValue;
    borderLight: ColorValue;

    // Brand colors
    primary: ColorValue;
    primaryLight: ColorValue;
    primaryDark: ColorValue;

    secondary: ColorValue;
    secondaryLight: ColorValue;
    secondaryDark: ColorValue;

    accent: ColorValue;
    accentLight: ColorValue;
    accentDark: ColorValue;

    // Semantic colors
    success: ColorValue;
    successLight: ColorValue;
    successDark: ColorValue;

    warning: ColorValue;
    warningLight: ColorValue;
    warningDark: ColorValue;

    error: ColorValue;
    errorLight: ColorValue;
    errorDark: ColorValue;

    info: ColorValue;
    infoLight: ColorValue;
    infoDark: ColorValue;

    // Privacy indicators
    privacyLocal: ColorValue;
    privacyCloud: ColorValue;
    privacyEncrypted: ColorValue;
  };

  // Design tokens
  spacing: typeof tokens.spacing;
  borderRadius: typeof tokens.borderRadius;
  typography: typeof tokens.typography;
  shadows: typeof tokens.shadows;
  animation: typeof tokens.animation;
  zIndex: typeof tokens.zIndex;
}

/**
 * Component variant props
 */
export interface VariantProps {
  variant?: 'primary' | 'secondary' | 'text' | 'outlined';
}

/**
 * Size props
 */
export interface SizeProps {
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Common style props
 */
export interface CommonStyleProps {
  style?: StyleProp<ViewStyle>;
}
