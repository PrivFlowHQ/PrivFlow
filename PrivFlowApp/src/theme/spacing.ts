/**
 * PrivFlow Spacing System
 * 
 * Based on 4px base unit for consistent spacing
 */

export const spacing = {
  // Base unit (4px)
  unit: 4,
  
  // Spacing scale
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
  
  // Semantic spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  
  // Common use cases
  buttonPadding: {
    vertical: 12,
    horizontal: 24,
  },
  inputPadding: {
    vertical: 12,
    horizontal: 16,
  },
  cardPadding: 16,
  screenPadding: 16,
  sectionSpacing: 24,
} as const;

export type Spacing = typeof spacing;
