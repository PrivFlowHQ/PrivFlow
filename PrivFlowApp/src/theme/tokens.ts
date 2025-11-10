/**
 * Design Tokens
 *
 * Foundation of the design system with colors, typography,
 * spacing, shadows, and other visual properties.
 *
 * Based on PrivFlow branding: Privacy-first, clarity, trust, efficiency
 */

/**
 * Color Palette
 *
 * Primary: Main brand color - deep blue representing trust and security
 * Secondary: Complementary color - purple for intelligence and insights
 * Accent: Highlight color - green for success and growth
 * Neutral: Grays for text and backgrounds
 * Semantic: Status colors (success, warning, error, info)
 */
export const colors = {
  // Primary - Trust & Security (Deep Blue)
  primary: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#2196F3', // Main primary
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
  },

  // Secondary - Intelligence & Insights (Purple)
  secondary: {
    50: '#F3E5F5',
    100: '#E1BEE7',
    200: '#CE93D8',
    300: '#BA68C8',
    400: '#AB47BC',
    500: '#9C27B0', // Main secondary
    600: '#8E24AA',
    700: '#7B1FA2',
    800: '#6A1B9A',
    900: '#4A148C',
  },

  // Accent - Success & Growth (Green)
  accent: {
    50: '#E8F5E9',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50', // Main accent
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },

  // Neutral - Text & Backgrounds
  neutral: {
    0: '#FFFFFF',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    1000: '#000000',
  },

  // Semantic Colors
  semantic: {
    success: '#4CAF50',
    successLight: '#81C784',
    successDark: '#388E3C',

    warning: '#FF9800',
    warningLight: '#FFB74D',
    warningDark: '#F57C00',

    error: '#F44336',
    errorLight: '#E57373',
    errorDark: '#D32F2F',

    info: '#2196F3',
    infoLight: '#64B5F6',
    infoDark: '#1976D2',
  },

  // Privacy-first visual cues
  privacy: {
    local: '#4CAF50', // Green for local storage
    cloud: '#2196F3', // Blue for cloud
    encrypted: '#9C27B0', // Purple for encrypted
  },
};

/**
 * Typography Scale
 *
 * Based on a modular scale for consistency
 * Line heights follow 1.5x for body text, 1.2x for headings
 */
export const typography = {
  // Font Families
  fontFamily: {
    primary: 'System', // Uses system default
    mono: 'Courier',
  },

  // Font Sizes (in pixels)
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
  },

  // Font Weights
  fontWeight: {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },

  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },

  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

/**
 * Spacing System
 *
 * Based on 4pt grid system
 * Provides consistent spacing throughout the app
 */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
};

/**
 * Border Radius
 *
 * Consistent rounded corners
 */
export const borderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  full: 9999, // For circular elements
};

/**
 * Shadow Elevations
 *
 * iOS-style shadows for depth and hierarchy
 */
export const shadows = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  base: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
};

/**
 * Animation Timings
 *
 * Standard durations and easing for consistent animations
 */
export const animation = {
  duration: {
    fast: 150,
    base: 250,
    slow: 350,
    slower: 500,
  },
  easing: {
    linear: 'linear',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

/**
 * Breakpoints
 *
 * Responsive design breakpoints
 */
export const breakpoints = {
  xs: 0,
  sm: 375,
  md: 768,
  lg: 1024,
  xl: 1280,
};

/**
 * Z-Index Scale
 *
 * Consistent layering
 */
export const zIndex = {
  base: 0,
  dropdown: 1000,
  modal: 2000,
  toast: 3000,
  tooltip: 4000,
  overlay: 5000,
};
