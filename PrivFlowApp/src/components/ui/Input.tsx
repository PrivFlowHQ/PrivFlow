/**
 * Input Component
 *
 * Versatile input field component with multiple types
 *
 * Features:
 * - Multiple types (text, password, search, email, number)
 * - Size variants (sm, md, lg)
 * - Icon support (left/right)
 * - Error state with message
 * - Helper text
 * - Label
 * - Full width option
 * - Accessibility support
 */

import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
  type TextInputProps,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * Input Props
 */
export interface InputProps extends Omit<TextInputProps, 'style'> {
  /**
   * Input label
   */
  label?: string;

  /**
   * Input type
   * @default 'text'
   */
  type?: 'text' | 'password' | 'search' | 'email' | 'number';

  /**
   * Input size
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Error state
   */
  error?: boolean;

  /**
   * Error message
   */
  errorMessage?: string;

  /**
   * Helper text
   */
  helperText?: string;

  /**
   * Full width input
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
   * Custom container style
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Custom input style
   */
  inputStyle?: StyleProp<ViewStyle>;
}

/**
 * Input Component
 *
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="Enter your email"
 * />
 *
 * <Input
 *   label="Password"
 *   type="password"
 *   error
 *   errorMessage="Password is required"
 * />
 * ```
 */
export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  size = 'md',
  error = false,
  errorMessage,
  helperText,
  fullWidth = false,
  iconLeft,
  iconRight,
  style,
  inputStyle,
  testID,
  ...textInputProps
}) => {
  const { theme } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Size configurations
  const sizeConfig = {
    sm: {
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
      fontSize: theme.typography.fontSize.sm,
      minHeight: 32,
    },
    md: {
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[4],
      fontSize: theme.typography.fontSize.base,
      minHeight: 44,
    },
    lg: {
      paddingVertical: theme.spacing[4],
      paddingHorizontal: theme.spacing[5],
      fontSize: theme.typography.fontSize.lg,
      minHeight: 52,
    },
  };

  const config = sizeConfig[size];

  // Get keyboard type based on input type
  const getKeyboardType = () => {
    switch (type) {
      case 'email':
        return 'email-address';
      case 'number':
        return 'numeric';
      default:
        return 'default';
    }
  };

  // Get secure text entry based on type
  const getSecureTextEntry = () => {
    if (type === 'password') {
      return !isPasswordVisible;
    }
    return false;
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const labelStyles = {
    color: error ? theme.colors.error : theme.colors.text,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    marginBottom: theme.spacing[1],
  };

  const inputContainerStyles = {
    borderColor: error ? theme.colors.error : theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.borderRadius.base,
    backgroundColor:
      textInputProps.editable === false
        ? theme.colors.backgroundSecondary
        : theme.colors.surface,
    minHeight: config.minHeight,
  };

  const textInputStyles = {
    paddingVertical: config.paddingVertical,
    paddingHorizontal: iconLeft ? theme.spacing[2] : config.paddingHorizontal,
    fontSize: config.fontSize,
    color: theme.colors.text,
  };

  const helperTextStyles = {
    color: error ? theme.colors.error : theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.xs,
    marginTop: theme.spacing[1],
  };

  const passwordToggleTextStyle = {
    color: theme.colors.textSecondary,
  };

  return (
    <View style={[styles.container, fullWidth && styles.fullWidth, style]}>
      {label && <Text style={[styles.label, labelStyles]}>{label}</Text>}

      <View
        style={[styles.inputContainer, inputContainerStyles]}
        testID={testID ? `${testID}-container` : undefined}
        accessibilityLabel={label ? `${label} container` : undefined}
      >
        {iconLeft && <View style={styles.iconLeft}>{iconLeft}</View>}

        <TextInput
          style={[styles.input, textInputStyles, inputStyle]}
          placeholderTextColor={theme.colors.textTertiary}
          keyboardType={getKeyboardType()}
          secureTextEntry={getSecureTextEntry()}
          testID={testID}
          accessibilityLabel={label}
          {...textInputProps}
        />

        {type === 'password' && (
          <TouchableOpacity
            style={styles.passwordToggle}
            onPress={togglePasswordVisibility}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
            accessibilityHint="Double tap to toggle password visibility"
            testID={testID ? `${testID}-password-toggle` : undefined}
          >
            <Text style={passwordToggleTextStyle}>
              {isPasswordVisible ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        )}

        {iconRight && type !== 'password' && (
          <View style={styles.iconRight}>{iconRight}</View>
        )}
      </View>

      {(errorMessage || helperText) && (
        <Text style={[styles.helperText, helperTextStyles]}>
          {error ? errorMessage : helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  fullWidth: {
    width: '100%',
  },
  label: {},
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  iconLeft: {
    marginLeft: 12,
    marginRight: 4,
  },
  iconRight: {
    marginRight: 12,
    marginLeft: 4,
  },
  passwordToggle: {
    marginRight: 12,
    marginLeft: 4,
    padding: 4,
  },
  helperText: {},
});
