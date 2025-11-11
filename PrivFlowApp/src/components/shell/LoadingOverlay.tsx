/**
 * Loading Overlay Component
 *
 * Global loading overlay that can be displayed on top of all content
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal, Text } from 'react-native';
import { useTheme } from '../../theme';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  visible,
  message,
}) => {
  const { theme } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => {}}
    >
      <View style={styles.container}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: theme.colors.surface,
              ...theme.shadows.md,
            },
          ]}
        >
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
            accessibilityLabel={message || 'Loading'}
          />
          {message && (
            <Text
              style={[
                styles.message,
                { color: theme.colors.text, marginTop: theme.spacing[3] },
              ]}
            >
              {message}
            </Text>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    padding: 24,
    borderRadius: 12,
    minWidth: 150,
    alignItems: 'center',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
  },
});
