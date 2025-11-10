/**
 * Badge Component
 *
 * Small count and label indicator
 *
 * Features:
 * - Multiple variants (primary, secondary, success, warning, error, info)
 * - Size variants (sm, md, lg)
 * - Dot variant (indicator only)
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * Badge Props
 */
export interface BadgeProps {
  /**
   * Badge content (text or number)
   */
  children?: string | number;

  /**
   * Badge variant
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

  /**
   * Badge size
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Dot variant (no text)
   * @default false
   */
  dot?: boolean;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Test ID
   */
  testID?: string;
  /**
   * Accessibility label override for status or dot variant
   */
  accessibilityLabel?: string;
}

/**
 * Badge Component
 *
 * @example
 * ```tsx
 * // Number badge
 * <Badge>5</Badge>
 *
 * // Status badge
 * <Badge variant="success">Active</Badge>
 *
 * // Dot indicator
 * <Badge dot variant="error" />
 * ```
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  style,
  testID,
  accessibilityLabel,
}) => {
  const { theme } = useTheme();

  // Size configurations
  const sizeConfig = {
    sm: {
      paddingVertical: theme.spacing[0],
      paddingHorizontal: theme.spacing[1],
      fontSize: theme.typography.fontSize.xs,
      minWidth: 16,
      height: 16,
      dotSize: 8,
    },
    md: {
      paddingVertical: theme.spacing[1],
      paddingHorizontal: theme.spacing[2],
      fontSize: theme.typography.fontSize.xs,
      minWidth: 20,
      height: 20,
      dotSize: 10,
    },
    lg: {
      paddingVertical: theme.spacing[1],
      paddingHorizontal: theme.spacing[2],
      fontSize: theme.typography.fontSize.sm,
      minWidth: 24,
      height: 24,
      dotSize: 12,
    },
  };

  const config = sizeConfig[size];

  // Get variant colors
  const getVariantColors = (): {
    backgroundColor: string;
    textColor: string;
  } => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: theme.colors.primary,
          textColor: theme.colors.textInverse,
        };
      case 'secondary':
        return {
          backgroundColor: theme.colors.secondary,
          textColor: theme.colors.textInverse,
        };
      case 'success':
        return {
          backgroundColor: theme.colors.success,
          textColor: theme.colors.textInverse,
        };
      case 'warning':
        return {
          backgroundColor: theme.colors.warning,
          textColor: theme.colors.textInverse,
        };
      case 'error':
        return {
          backgroundColor: theme.colors.error,
          textColor: theme.colors.textInverse,
        };
      case 'info':
        return {
          backgroundColor: theme.colors.info,
          textColor: theme.colors.textInverse,
        };
      default:
        return {
          backgroundColor: theme.colors.primary,
          textColor: theme.colors.textInverse,
        };
    }
  };

  const colors = getVariantColors();

  const resolvedLabel =
    accessibilityLabel ??
    (children != null ? children.toString() : `${variant} status`);

  if (dot) {
    return (
      <View
        style={[
          styles.dot,
          {
            width: config.dotSize,
            height: config.dotSize,
            backgroundColor: colors.backgroundColor,
            borderRadius: config.dotSize / 2,
          },
          style,
        ]}
        accessible
        // "status" not in RN AccessibilityRole list; use "text" with label
        accessibilityRole="text"
        accessibilityLabel={resolvedLabel}
        testID={testID}
      />
    );
  }

  const containerStyle: ViewStyle = {
    backgroundColor: colors.backgroundColor,
    paddingVertical: config.paddingVertical,
    paddingHorizontal: config.paddingHorizontal,
    minWidth: config.minWidth,
    height: config.height,
    borderRadius: config.height / 2,
  };

  const textStyle: TextStyle = {
    color: colors.textColor,
    fontSize: config.fontSize,
    fontWeight: theme.typography.fontWeight.semibold,
  };

  return (
    <View
      style={[styles.container, containerStyle, style]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={resolvedLabel}
      testID={testID}
    >
      <Text style={[styles.text, textStyle]} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
  dot: {},
});
