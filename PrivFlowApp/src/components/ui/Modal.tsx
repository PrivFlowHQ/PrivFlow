/**
 * Modal Component
 *
 * Versatile modal/dialog component with overlay
 *
 * Features:
 * - Animated appearance
 * - Backdrop overlay
 * - Optional header, body, footer
 * - Dismiss on backdrop press
 * - Accessibility support
 */

import React from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TouchableWithoutFeedback,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';

/**
 * Modal Props
 */
export interface ModalProps {
  /**
   * Modal visibility
   */
  visible: boolean;

  /**
   * Close handler
   */
  onClose: () => void;

  /**
   * Modal content
   */
  children: React.ReactNode;

  /**
   * Optional title
   */
  title?: string;

  /**
   * Dismiss on backdrop press
   * @default true
   */
  dismissOnBackdrop?: boolean;

  /**
   * Show close button
   * @default true
   */
  showCloseButton?: boolean;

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
 * Modal Header Props
 */
export interface ModalHeaderProps {
  /**
   * Header title
   */
  title: string;

  /**
   * Optional close handler
   */
  onClose?: () => void;

  /**
   * Custom style
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Modal Body Props
 */
export interface ModalBodyProps {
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
 * Modal Footer Props
 */
export interface ModalFooterProps {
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
 * Modal Component
 *
 * @example
 * ```tsx
 * <Modal visible={isOpen} onClose={() => setIsOpen(false)} title="Delete Task">
 *   <Modal.Body>
 *     <Text>Are you sure you want to delete this task?</Text>
 *   </Modal.Body>
 *   <Modal.Footer>
 *     <Button variant="text" onPress={() => setIsOpen(false)}>Cancel</Button>
 *     <Button variant="primary" onPress={handleDelete}>Delete</Button>
 *   </Modal.Footer>
 * </Modal>
 * ```
 */
export const Modal: React.FC<ModalProps> & {
  Header: React.FC<ModalHeaderProps>;
  Body: React.FC<ModalBodyProps>;
  Footer: React.FC<ModalFooterProps>;
} = ({
  visible,
  onClose,
  children,
  title,
  dismissOnBackdrop = true,
  showCloseButton = true,
  style,
  testID,
}) => {
  const { theme } = useTheme();

  const handleBackdropPress = () => {
    if (dismissOnBackdrop) {
      onClose();
    }
  };

  const backdropStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  };

  const modalContainerStyle = {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.xl,
  };

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      testID={testID}
    >
      <TouchableWithoutFeedback
        onPress={handleBackdropPress}
        accessible={false}
      >
        <View
          accessibilityViewIsModal
          importantForAccessibility="yes"
          style={[styles.backdrop, backdropStyle]}
        >
          <TouchableWithoutFeedback onPress={() => {}} accessible={false}>
            <View style={[styles.modalContainer, modalContainerStyle, style]}>
              {title && (
                <ModalHeader
                  title={title}
                  onClose={showCloseButton ? onClose : undefined}
                />
              )}
              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
};

/**
 * Modal Header Component
 */
const ModalHeader: React.FC<ModalHeaderProps> = ({ title, onClose, style }) => {
  const { theme } = useTheme();

  const headerStyle = {
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  };

  const titleStyle = {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.semibold,
  };

  const closeIconStyle = {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize['2xl'],
  };

  return (
    <View style={[styles.header, headerStyle, style]}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      {onClose && (
        <TouchableOpacity
          onPress={onClose}
          style={styles.closeButton}
          accessibilityLabel="Close modal"
          accessibilityRole="button"
        >
          <Text style={[styles.closeIcon, closeIconStyle]}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

/**
 * Modal Body Component
 */
const ModalBody: React.FC<ModalBodyProps> = ({ children, style }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.body,
        {
          paddingHorizontal: theme.spacing[6],
          paddingVertical: theme.spacing[4],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

/**
 * Modal Footer Component
 */
const ModalFooter: React.FC<ModalFooterProps> = ({ children, style }) => {
  const { theme } = useTheme();

  const footerStyle = {
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  };

  return <View style={[styles.footer, footerStyle, style]}>{children}</View>;
};

// Attach subcomponents
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    maxWidth: 500,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {},
  closeButton: {
    padding: 4,
  },
  closeIcon: {},
  body: {},
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
});
