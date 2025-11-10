/**
 * Empty State Component
 *
 * Displays empty state with icon, title, description, and optional action
 *
 * Features:
 * - Customizable icon
 * - Title and description
 * - Optional action button
 * - Centered layout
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
 * Empty State Props
 */
export interface EmptyStateProps {
  /**
   * Icon to display (emoji or custom component)
   */
  icon?: React.ReactNode;

  /**
   * Empty state title
   */
  title: string;

  /**
   * Optional description
   */
  description?: string;

  /**
   * Optional action button text
   */
  actionText?: string;

  /**
   * Action button handler
   */
  onAction?: () => void;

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
 * Empty State Component
 *
 * @example
 * ```tsx
 * <EmptyState
 *   icon="📭"
 *   title="No tasks yet"
 *   description="Create your first task to get started"
 *   actionText="Create Task"
 *   onAction={() => console.log('Create task')}
 * />
 * ```
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  description,
  actionText,
  onAction,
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
            color: theme.colors.text,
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

      {actionText && onAction && (
        <View
          style={[
            styles.actionContainer,
            {
              marginTop: theme.spacing[6],
            },
          ]}
        >
          <Button onPress={onAction}>{actionText}</Button>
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
