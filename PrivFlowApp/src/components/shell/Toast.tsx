/**
 * Toast Notification Component
 *
 * Shows temporary messages/notifications at the bottom of the screen
 */

import React, { useEffect, useRef, useCallback, useState } from 'react';
import {
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onDismiss?: () => void;
}

const SCREEN_WIDTH = Dimensions.get('window').width;

export const Toast: React.FC<ToastProps> = ({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onDismiss,
}) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(100)).current;
  const [isRendered, setIsRendered] = useState(visible);
  const animationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeAnimationRef = useRef<Animated.CompositeAnimation | null>(null);

  const stopActiveAnimation = useCallback(() => {
    if (activeAnimationRef.current) {
      activeAnimationRef.current.stop();
      activeAnimationRef.current = null;
    }
  }, []);

  const hideToast = useCallback(() => {
    stopActiveAnimation();
    activeAnimationRef.current = Animated.timing(translateY, {
      toValue: 100,
      duration: 250,
      useNativeDriver: true,
    });

    activeAnimationRef.current.start(({ finished }) => {
      activeAnimationRef.current = null;
      if (finished) {
        setIsRendered(false);
        onDismiss?.();
      }
    });
  }, [onDismiss, stopActiveAnimation, translateY]);

  useEffect(() => {
    // Clear any pending animation timer
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }

    if (visible) {
      setIsRendered(true);
      stopActiveAnimation();
      // Show toast
      activeAnimationRef.current = Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      });

      activeAnimationRef.current.start(({ finished }) => {
        if (finished) {
          activeAnimationRef.current = null;
        }
      });

      // Auto-dismiss after duration
      animationTimerRef.current = setTimeout(() => {
        hideToast();
      }, duration);
    } else if (isRendered) {
      hideToast();
    }

    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
      stopActiveAnimation();
    };
  }, [
    visible,
    duration,
    hideToast,
    isRendered,
    stopActiveAnimation,
    translateY,
  ]);

  const getBackgroundColor = () => {
    switch (type) {
      case 'success':
        return theme.colors.success;
      case 'error':
        return theme.colors.error;
      case 'warning':
        return theme.colors.warning;
      case 'info':
      default:
        return theme.colors.info;
    }
  };

  if (!isRendered) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          bottom: insets.bottom + 16,
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={hideToast}
        style={[
          styles.toast,
          {
            backgroundColor: getBackgroundColor(),
            ...theme.shadows.lg,
          },
        ]}
      >
        <Text style={styles.message}>{message}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 9999,
  },
  toast: {
    maxWidth: SCREEN_WIDTH - 32,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  message: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
  },
});
