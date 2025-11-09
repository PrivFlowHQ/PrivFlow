/**
 * Card Component
 *
 * Versatile card component for displaying content
 *
 * Features:
 * - Multiple variants (base, task, event, email)
 * - Shadow elevation
 * - Border options
 * - Padding options
 * - onPress handler for interactive cards
 * - Privacy indicator support
 * - Accessibility support
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * Card Props
 */
export interface CardProps {
  /**
   * Card content
   */
  children: React.ReactNode;

  /**
   * Card variant
   * @default 'base'
   */
  variant?: 'base' | 'task' | 'event' | 'email';

  /**
   * Shadow elevation
   * @default 'base'
   */
  elevation?: 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl';

  /**
   * Card padding
   * @default 4
   */
  padding?: keyof typeof import('../../theme/tokens').spacing;

  /**
   * Show border
   * @default true
   */
  bordered?: boolean;

  /**
   * onPress handler for interactive cards
   */
  onPress?: () => void;

  /**
   * Privacy indicator (local, cloud, encrypted)
   */
  privacyIndicator?: 'local' | 'cloud' | 'encrypted';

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
 * Card Header Props
 */
export interface CardHeaderProps {
  /**
   * Header title
   */
  title: string;

  /**
   * Optional subtitle
   */
  subtitle?: string;

  /**
   * Optional header action (button, icon, etc.)
   */
  action?: React.ReactNode;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Card Body Props
 */
export interface CardBodyProps {
  /**
   * Body content
   */
  children: React.ReactNode;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Card Footer Props
 */
export interface CardFooterProps {
  /**
   * Footer content
   */
  children: React.ReactNode;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Card Component
 *
 * @example
 * ```tsx
 * <Card variant="task" privacyIndicator="local">
 *   <Card.Header title="Task Title" subtitle="Due today" />
 *   <Card.Body>
 *     <Text>Task description...</Text>
 *   </Card.Body>
 *   <Card.Footer>
 *     <Button size="sm">Complete</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 */
export const Card: React.FC<CardProps> & {
  Header: React.FC<CardHeaderProps>;
  Body: React.FC<CardBodyProps>;
  Footer: React.FC<CardFooterProps>;
} = ({
  children,
  variant = 'base',
  elevation = 'base',
  padding = 4,
  bordered = true,
  onPress,
  privacyIndicator,
  style,
  testID,
}) => {
  const { theme } = useTheme();

  const getVariantColors = () => {
    switch (variant) {
      case 'task':
        return {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.accent,
        };
      case 'event':
        return {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.primary,
        };
      case 'email':
        return {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.secondary,
        };
      default:
        return {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        };
    }
  };

  const variantColors = getVariantColors();
  const CardWrapper = onPress ? TouchableOpacity : View;

  const dynamicStyles = {
    backgroundColor: variantColors.backgroundColor,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing[padding],
    borderWidth: bordered ? 1 : 0,
    borderColor: variantColors.borderColor,
  };

  return (
    <CardWrapper
      style={[styles.card, theme.shadows[elevation], dynamicStyles, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      testID={testID}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      {privacyIndicator && (
        <View
          style={[
            styles.privacyIndicator,
            {
              backgroundColor:
                privacyIndicator === 'local'
                  ? theme.colors.privacyLocal
                  : privacyIndicator === 'cloud'
                    ? theme.colors.privacyCloud
                    : theme.colors.privacyEncrypted,
            },
          ]}
        />
      )}
      {children}
    </CardWrapper>
  );
};

/**
 * Card Header Component
 */
const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  action,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.header, style]}>
      <View style={styles.headerContent}>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.lg,
              fontWeight: theme.typography.fontWeight.semibold,
            },
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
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
      {action && <View style={styles.headerAction}>{action}</View>}
    </View>
  );
};

/**
 * Card Body Component
 */
const CardBody: React.FC<CardBodyProps> = ({ children, style }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.body,
        {
          marginTop: theme.spacing[3],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

/**
 * Card Footer Component
 */
const CardFooter: React.FC<CardFooterProps> = ({ children, style }) => {
  const { theme } = useTheme();

  const dynamicStyles = {
    marginTop: theme.spacing[3],
    paddingTop: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  };

  return <View style={[styles.footer, dynamicStyles, style]}>{children}</View>;
};

// Attach subcomponents
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    overflow: 'hidden',
  },
  privacyIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 4,
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerContent: {
    flex: 1,
  },
  headerAction: {
    marginLeft: 12,
  },
  title: {},
  subtitle: {},
  body: {},
  footer: {},
});
