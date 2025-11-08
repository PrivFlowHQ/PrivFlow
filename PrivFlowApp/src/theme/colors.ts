/**
 * PrivFlow Brand Colors
 * 
 * Based on Brand Guidelines v1.0
 * All colors are WCAG AA compliant or better
 */

export const colors = {
  // Primary Brand Colors
  primary: {
    main: '#1E40AF', // Trust Blue - Primary brand color
    light: '#3B82F6',
    dark: '#1E3A8A',
    contrast: '#FFFFFF', // Text color on primary
  },
  
  secondary: {
    main: '#0891B2', // Flow Teal - Secondary brand color
    light: '#06B6D4',
    dark: '#0E7490',
    contrast: '#FFFFFF',
  },
  
  accent: {
    main: '#7C3AED', // Insight Purple - AI features
    light: '#A78BFA',
    dark: '#6D28D9',
    contrast: '#FFFFFF',
  },
  
  // Semantic Colors
  success: {
    main: '#059669',
    light: '#10B981',
    dark: '#047857',
    contrast: '#FFFFFF',
  },
  
  warning: {
    main: '#D97706',
    light: '#F59E0B',
    dark: '#B45309',
    contrast: '#FFFFFF',
  },
  
  error: {
    main: '#DC2626',
    light: '#EF4444',
    dark: '#B91C1C',
    contrast: '#FFFFFF',
  },
  
  info: {
    main: '#0891B2',
    light: '#06B6D4',
    dark: '#0E7490',
    contrast: '#FFFFFF',
  },
  
  // Neutral/Gray Scale
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  
  // Background Colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#F3F4F6',
    elevated: '#FFFFFF',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  
  // Text Colors
  text: {
    primary: '#111827', // Gray 900
    secondary: '#374151', // Gray 700
    tertiary: '#6B7280', // Gray 500
    disabled: '#9CA3AF', // Gray 400
    inverse: '#FFFFFF',
    link: '#1E40AF', // Primary blue
  },
  
  // Border Colors
  border: {
    default: '#D1D5DB', // Gray 300
    light: '#E5E7EB', // Gray 200
    dark: '#9CA3AF', // Gray 400
    focus: '#1E40AF', // Primary blue
  },
  
  // Shadow Colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.05)',
    medium: 'rgba(0, 0, 0, 0.1)',
    dark: 'rgba(0, 0, 0, 0.2)',
  },
  
  // Pure Colors
  pure: {
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },
} as const;

export type Colors = typeof colors;
export type ColorKey = keyof Colors;
