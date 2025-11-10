/**
 * Loading Component
 *
 * Displays loading state with spinner and optional message
 *
 * Features:
 * - Size variants (sm, md, lg)
 * - Optional message
 * - Full screen overlay option
 * - Customizable colors
 */

import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * Loading Props
 */
export interface LoadingProps {
  /**
   * Loading size
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Optional loading message
   */
  message?: string;

  /**
   * Full screen overlay
   * @default false
   */
  fullScreen?: boolean;

  /**
   * Custom color for spinner
   */
  color?: string;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Test ID
   */
  testID?: string;
}

/**
 * Loading Component
 *
 * @example
 * ```tsx
 * <Loading message="Loading tasks..." />
 *
 * <Loading size="lg" fullScreen />
 * ```
 */
export const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  message,
  fullScreen = false,
  color,
  style,
  testID,
}) => {
  const { theme } = useTheme();

  // Map size to ActivityIndicator size (supports 'small', 'large', or number)
  // 'sm' → 'small', 'md' → custom 32, 'lg' → 'large'
  const spinnerSize: 'small' | 'large' | number =
    size === 'sm' ? 'small' : size === 'lg' ? 'large' : 32;

  const containerStyle = fullScreen
    ? [
        styles.fullScreen,
        {
          backgroundColor: theme.colors.background,
        },
        style,
      ]
    : [styles.container, style];

  return (
    <View style={containerStyle} testID={testID}>
      <ActivityIndicator
        size={spinnerSize}
        color={color || theme.colors.primary}
      />
      {message && (
        <Text
          style={[
            styles.message,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSize.base,
              marginTop: theme.spacing[3],
            },
          ]}
        >
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  fullScreen: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  message: {
    textAlign: 'center',
  },
});
