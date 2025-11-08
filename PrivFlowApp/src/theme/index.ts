/**
 * PrivFlow Theme
 * 
 * Central export for all design tokens
 * Based on Brand Guidelines v1.0
 */

import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { borderRadius, shadows, opacity, zIndex, transitions } from './tokens';

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  opacity,
  zIndex,
  transitions,
} as const;

export type Theme = typeof theme;

// Re-export individual modules for convenience
export { colors } from './colors';
export { typography } from './typography';
export { spacing } from './spacing';
export { borderRadius, shadows, opacity, zIndex, transitions } from './tokens';

// Type exports
export type { Colors, ColorKey } from './colors';
export type { Typography, TextStyle } from './typography';
export type { Spacing } from './spacing';
export type {
  BorderRadius,
  Shadows,
  Opacity,
  ZIndex,
  Transitions,
} from './tokens';

export default theme;
