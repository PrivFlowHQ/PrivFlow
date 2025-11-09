/**
 * List Item Component
 *
 * Versatile list item for displaying content in lists
 *
 * Features:
 * - Icon support (left/right)
 * - Title and subtitle
 * - Optional press handler
 * - Chevron indicator
 * - Avatar support
 * - Badge support
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * List Item Props
 */
export interface ListItemProps {
  /**
   * Item title
   */
  title: string;

  /**
   * Optional subtitle
   */
  subtitle?: string;

  /**
   * Icon on the left
   */
  iconLeft?: React.ReactNode;

  /**
   * Icon on the right
   */
  iconRight?: React.ReactNode;

  /**
   * Show chevron indicator
   * @default false
   */
  showChevron?: boolean;

  /**
   * Optional badge (e.g., count, status)
   */
  badge?: React.ReactNode;

  /**
   * onPress handler
   */
  onPress?: () => void;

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
 * List Item Component
 *
 * @example
 * ```tsx
 * <ListItem
 *   title="Tasks"
 *   subtitle="5 pending"
 *   iconLeft={<Text>📋</Text>}
 *   showChevron
 *   onPress={() => console.log('Navigate to tasks')}
 * />
 * ```
 */
export const ListItem: React.FC<ListItemProps> = ({
  title,
  subtitle,
  iconLeft,
  iconRight,
  showChevron = false,
  badge,
  onPress,
  style,
  testID,
}) => {
  const { theme } = useTheme();
  const Wrapper = onPress ? TouchableOpacity : View;

  const containerStyle = {
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  };

  return (
    <Wrapper
      style={[styles.container, containerStyle, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      testID={testID}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      {iconLeft && (
        <View
          style={[
            styles.iconLeft,
            {
              marginRight: theme.spacing[3],
            },
          ]}
        >
          {iconLeft}
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                fontSize: theme.typography.fontSize.base,
                fontWeight: theme.typography.fontWeight.medium,
              },
            ]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {badge && (
            <View
              style={[
                styles.badge,
                {
                  marginLeft: theme.spacing[2],
                },
              ]}
            >
              {badge}
            </View>
          )}
        </View>

        {subtitle && (
          <Text
            style={[
              styles.subtitle,
              {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.fontSize.sm,
                marginTop: theme.spacing[1],
              },
            ]}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {(iconRight || showChevron) && (
        <View
          style={[
            styles.iconRight,
            {
              marginLeft: theme.spacing[3],
            },
          ]}
        >
          {iconRight ||
            (showChevron && (
              <Text
                style={{
                  color: theme.colors.textTertiary,
                  fontSize: theme.typography.fontSize.lg,
                }}
              >
                ›
              </Text>
            ))}
        </View>
      )}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconLeft: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {},
  badge: {},
  subtitle: {},
  iconRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
