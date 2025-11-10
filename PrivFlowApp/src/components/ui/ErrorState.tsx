/**
 * Error State Component
 *
 * Displays error state with icon, title, description, and retry action
 *
 * Features:
 * - Customizable error icon
 * - Title and description
 * - Retry action button
 * - Semantic error colors
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';
import { Button } from './Button';

/**
 * Error State Props
 */
export interface ErrorStateProps {
  /**
   * Error icon (emoji or custom component)
   */
  icon?: React.ReactNode;

  /**
   * Error title
   * @default 'Something went wrong'
   */
  title?: string;

  /**
   * Optional error description
   */
  description?: string;

  /**
   * Optional retry button text
   */
  retryText?: string;

  /**
   * Retry button handler
   */
  onRetry?: () => void;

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
 * Error State Component
 *
 * @example
 * ```tsx
 * <ErrorState
 *   title="Failed to load tasks"
 *   description="Unable to connect to the server"
 *   retryText="Try Again"
 *   onRetry={() => console.log('Retry')}
 * />
 * ```
 */
export const ErrorState: React.FC<ErrorStateProps> = ({
  icon = '⚠️',
  title = 'Something went wrong',
  description,
  retryText = 'Try Again',
  onRetry,
  style,
  testID,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]} testID={testID}>
      {typeof icon === 'string' ? (
        <Text
          style={[
            styles.icon,
            {
              fontSize: theme.typography.fontSize['5xl'],
            },
          ]}
        >
          {icon}
        </Text>
      ) : (
        <View style={styles.iconContainer}>{icon}</View>
      )}

      <Text
        style={[
          styles.title,
          {
            color: theme.colors.error,
            fontSize: theme.typography.fontSize.xl,
            fontWeight: theme.typography.fontWeight.semibold,
            marginTop: theme.spacing[4],
          },
        ]}
      >
        {title}
      </Text>

      {description && (
        <Text
          style={[
            styles.description,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSize.base,
              marginTop: theme.spacing[2],
            },
          ]}
        >
          {description}
        </Text>
      )}

      {onRetry && (
        <View
          style={[
            styles.actionContainer,
            {
              marginTop: theme.spacing[6],
            },
          ]}
        >
          <Button onPress={onRetry} variant="outlined">
            {retryText}
          </Button>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  icon: {
    textAlign: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    maxWidth: 320,
  },
  actionContainer: {
    alignItems: 'center',
  },
});
