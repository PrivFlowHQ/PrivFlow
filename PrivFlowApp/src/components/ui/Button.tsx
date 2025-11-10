/**
 * Button Component
 *
 * Versatile button component with multiple variants and sizes
 *
 * Features:
 * - Multiple variants (primary, secondary, text, outlined)
 * - Size variants (sm, md, lg)
 * - Icon support (left/right)
 * - Loading state
 * - Disabled state
 * - Full width option
 * - Accessibility support
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
  View,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * Button Props
 */
export interface ButtonProps {
  /**
   * Button text
   */
  children: string;

  /**
   * Button variant
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'text' | 'outlined';

  /**
   * Button size
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Disabled state
   */
  disabled?: boolean;

  /**
   * Loading state
   */
  loading?: boolean;

  /**
   * Full width button
   */
  fullWidth?: boolean;

  /**
   * Icon to show on the left
   */
  iconLeft?: React.ReactNode;

  /**
   * Icon to show on the right
   */
  iconRight?: React.ReactNode;

  /**
   * onPress handler
   */
  onPress?: () => void;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Test ID for testing
   */
  testID?: string;

  /**
   * Accessibility label
   */
  accessibilityLabel?: string;
}

/**
 * Button Component
 *
 * @example
 * ```tsx
 * <Button onPress={() => console.log('Pressed')}>
 *   Click Me
 * </Button>
 *
 * <Button variant="secondary" size="lg">
 *   Large Secondary Button
 * </Button>
 *
 * <Button loading>
 *   Loading...
 * </Button>
 * ```
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  onPress,
  style,
  testID,
  accessibilityLabel,
}) => {
  const { theme } = useTheme();

  // Size configurations
  const sizeConfig = {
    sm: {
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
      fontSize: theme.typography.fontSize.sm,
      // Accessibility: enforce 44px minimum touch target even for small
      minHeight: 44,
    },
    md: {
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[4],
      fontSize: theme.typography.fontSize.base,
      minHeight: 44,
    },
    lg: {
      paddingVertical: theme.spacing[4],
      paddingHorizontal: theme.spacing[6],
      fontSize: theme.typography.fontSize.lg,
      minHeight: 52,
    },
  };

  // Get variant styles
  const getVariantStyles = (): {
    container: ViewStyle;
    text: TextStyle;
  } => {
    const config = sizeConfig[size];

    switch (variant) {
      case 'primary':
        return {
          container: {
            backgroundColor: disabled
              ? theme.colors.border
              : theme.colors.primary,
            paddingVertical: config.paddingVertical,
            paddingHorizontal: config.paddingHorizontal,
            minHeight: config.minHeight,
          },
          text: {
            color: theme.colors.textInverse,
            fontSize: config.fontSize,
            fontWeight: theme.typography.fontWeight.semibold,
          },
        };

      case 'secondary':
        return {
          container: {
            backgroundColor: disabled
              ? theme.colors.border
              : theme.colors.secondary,
            paddingVertical: config.paddingVertical,
            paddingHorizontal: config.paddingHorizontal,
            minHeight: config.minHeight,
          },
          text: {
            color: theme.colors.textInverse,
            fontSize: config.fontSize,
            fontWeight: theme.typography.fontWeight.semibold,
          },
        };

      case 'outlined':
        return {
          container: {
            backgroundColor: 'transparent',
            borderWidth: 1,
            borderColor: disabled ? theme.colors.border : theme.colors.primary,
            paddingVertical: config.paddingVertical,
            paddingHorizontal: config.paddingHorizontal,
            minHeight: config.minHeight,
          },
          text: {
            color: disabled ? theme.colors.textTertiary : theme.colors.primary,
            fontSize: config.fontSize,
            fontWeight: theme.typography.fontWeight.semibold,
          },
        };

      case 'text':
        return {
          container: {
            backgroundColor: 'transparent',
            paddingVertical: config.paddingVertical,
            paddingHorizontal: config.paddingHorizontal,
            minHeight: config.minHeight,
          },
          text: {
            color: disabled ? theme.colors.textTertiary : theme.colors.primary,
            fontSize: config.fontSize,
            fontWeight: theme.typography.fontWeight.semibold,
          },
        };

      default:
        return {
          container: {},
          text: {},
        };
    }
  };

  const variantStyles = getVariantStyles();
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        variantStyles.container,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      testID={testID}
      accessibilityLabel={accessibilityLabel || children}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator
            color={
              variant === 'primary' || variant === 'secondary'
                ? theme.colors.textInverse
                : theme.colors.primary
            }
            size="small"
          />
        ) : (
          <>
            {iconLeft && <View style={styles.iconLeft}>{iconLeft}</View>}
            <Text style={[styles.text, variantStyles.text]}>{children}</Text>
            {iconRight && <View style={styles.iconRight}>{iconRight}</View>}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});
