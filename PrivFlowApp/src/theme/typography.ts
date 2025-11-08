/**
 * PrivFlow Typography System
 * 
 * Based on Brand Guidelines v1.0
 * Uses Inter for UI and Poppins for display text
 */

export const typography = {
  // Font Families
  fonts: {
    primary: 'Inter', // UI, body text
    display: 'Poppins', // Headings, marketing
    monospace: 'JetBrains Mono', // Code, technical
  },
  
  // Font Weights
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Font Sizes (mobile-first)
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
    '6xl': 48,
  },
  
  // Line Heights
  lineHeights: {
    tight: 1.2, // Headings
    normal: 1.5, // Body text
    relaxed: 1.75, // Expanded text
  },
  
  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
  
  // Text Styles (predefined combinations)
  styles: {
    // Headings (Display Font - Poppins)
    h1: {
      fontFamily: 'Poppins',
      fontSize: 32, // Mobile
      fontWeight: '700',
      lineHeight: 40,
      letterSpacing: -0.5,
    },
    h2: {
      fontFamily: 'Poppins',
      fontSize: 28,
      fontWeight: '600',
      lineHeight: 36,
      letterSpacing: -0.5,
    },
    h3: {
      fontFamily: 'Poppins',
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 32,
      letterSpacing: 0,
    },
    h4: {
      fontFamily: 'Poppins',
      fontSize: 20,
      fontWeight: '500',
      lineHeight: 28,
      letterSpacing: 0,
    },
    h5: {
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 24,
      letterSpacing: 0,
    },
    
    // Body Text (Primary Font - Inter)
    bodyLarge: {
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '400',
      lineHeight: 28,
      letterSpacing: 0,
    },
    body: {
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
      letterSpacing: 0,
    },
    bodySmall: {
      fontFamily: 'Inter',
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
      letterSpacing: 0,
    },
    caption: {
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: '500',
      lineHeight: 16,
      letterSpacing: 0.5,
    },
    
    // Emphasized Text
    bodyBold: {
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
      letterSpacing: 0,
    },
    bodyMedium: {
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '500',
      lineHeight: 24,
      letterSpacing: 0,
    },
    
    // UI Elements
    button: {
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
      letterSpacing: 0,
      textTransform: 'none' as const,
    },
    buttonSmall: {
      fontFamily: 'Inter',
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      letterSpacing: 0,
      textTransform: 'none' as const,
    },
    label: {
      fontFamily: 'Inter',
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 20,
      letterSpacing: 0,
    },
    
    // Code/Technical
    code: {
      fontFamily: 'JetBrains Mono',
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
      letterSpacing: 0,
    },
  },
  
  // Desktop/Tablet Scale Adjustments
  desktopScale: {
    h1: { fontSize: 48, lineHeight: 56 },
    h2: { fontSize: 36, lineHeight: 44 },
    h3: { fontSize: 30, lineHeight: 38 },
    h4: { fontSize: 24, lineHeight: 32 },
    h5: { fontSize: 20, lineHeight: 28 },
  },
} as const;

export type Typography = typeof typography;
export type TextStyle = keyof typeof typography.styles;
