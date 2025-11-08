/**
 * PrivFlow Design Tokens
 * 
 * Based on Brand Guidelines v1.0
 * Border radius, shadows, and other design tokens
 */

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999, // Fully rounded (pills, circles)
  
  // Semantic use cases
  button: 8,
  card: 12,
  input: 8,
  modal: 16,
} as const;

export const shadows = {
  none: {
    shadowColor: 'transparent',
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
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
} as const;

export const opacity = {
  transparent: 0,
  light: 0.1,
  medium: 0.5,
  high: 0.8,
  opaque: 1,
} as const;

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  modal: 1200,
  popover: 1300,
  tooltip: 1400,
  notification: 1500,
} as const;

export const transitions = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

export type BorderRadius = typeof borderRadius;
export type Shadows = typeof shadows;
export type Opacity = typeof opacity;
export type ZIndex = typeof zIndex;
export type Transitions = typeof transitions;
