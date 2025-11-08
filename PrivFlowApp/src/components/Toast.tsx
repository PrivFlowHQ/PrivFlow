/**
 * Toast Notification Component
 * Global toast/snackbar notifications
 */

import React, { useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onHide: () => void;
}

const TOAST_HEIGHT = 60;

export function Toast({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onHide,
}: ToastProps) {
  const translateY = useRef(new Animated.Value(-TOAST_HEIGHT)).current;

  const hideToast = useCallback(() => {
    Animated.timing(translateY, {
      toValue: -TOAST_HEIGHT,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onHide();
    });
  }, [translateY, onHide]);

  useEffect(() => {
    if (visible) {
      // Show toast
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();

      // Auto-hide after duration
      const timer = setTimeout(() => {
        hideToast();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration, hideToast, translateY]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        styles[type],
        {
          transform: [{ translateY }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.touchable}
        onPress={hideToast}
        activeOpacity={0.9}
      >
        <View style={styles.content}>
          <Text style={styles.emoji}>{getEmoji(type)}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {message}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function getEmoji(type: ToastType): string {
  switch (type) {
    case 'success':
      return '✅';
    case 'error':
      return '❌';
    case 'warning':
      return '⚠️';
    case 'info':
    default:
      return 'ℹ️';
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    minHeight: TOAST_HEIGHT,
    paddingTop: 44, // Account for status bar
    paddingHorizontal: 16,
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  touchable: {
    flex: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
  },
  emoji: {
    fontSize: 20,
    marginRight: 12,
  },
  message: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  success: {
    backgroundColor: '#E8F5E9',
  },
  error: {
    backgroundColor: '#FFEBEE',
  },
  warning: {
    backgroundColor: '#FFF3E0',
  },
  info: {
    backgroundColor: '#E3F2FD',
  },
});
