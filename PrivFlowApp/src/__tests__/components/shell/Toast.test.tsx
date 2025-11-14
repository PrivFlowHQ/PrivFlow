/* eslint-disable prettier/prettier */
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Toast } from '../../../components/shell/Toast';
import { Animated } from 'react-native';

jest.useFakeTimers();

// Make animations complete immediately
type AnimationStartCallback = (result: { finished: boolean }) => void;

jest.spyOn(Animated, 'spring').mockImplementation(
  () =>
    ({
      start: (cb?: AnimationStartCallback) => cb && cb({ finished: true }),
      stop: () => {},
    }) as Animated.CompositeAnimation,
);

jest.spyOn(Animated, 'timing').mockImplementation(
  () =>
    ({
      start: (cb?: AnimationStartCallback) => cb && cb({ finished: true }),
      stop: () => {},
    }) as Animated.CompositeAnimation,
);

// Mock theme and safe area
jest.mock('../../../theme', () => ({
  useTheme: () => ({
    theme: {
      mode: 'light',
      colors: {
        primary: '#007AFF',
        background: '#FFFFFF',
        surface: '#F2F2F7',
        text: '#000000',
        border: '#C6C6C8',
        error: '#FF3B30',
        success: '#34C759',
        warning: '#FFCC00',
        info: '#5856D6',
      },
      shadows: { lg: {} },
    },
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ bottom: 0, top: 0, left: 0, right: 0 }),
}));

describe('Toast', () => {
  it('renders message when visible', () => {
    const { getByText } = render(
      <Toast visible={true} message="Hello" type="info" duration={50} />,
    );
    expect(getByText('Hello')).toBeTruthy();
  });

  it('auto-dismisses after duration and calls onDismiss', () => {
    const onDismiss = jest.fn();
    render(
      <Toast
        visible={true}
        message="Bye"
        duration={10}
        onDismiss={onDismiss}
      />,
    );
    // Fast-forward timers to trigger auto-dismiss
    jest.advanceTimersByTime(20);
    expect(onDismiss).toHaveBeenCalled();
  });

  it('dismisses on press', () => {
    const onDismiss = jest.fn();
    const { getByText } = render(
      <Toast visible={true} message="Tap" onDismiss={onDismiss} />,
    );
    fireEvent.press(getByText('Tap'));
    expect(onDismiss).toHaveBeenCalled();
  });

  it('renders with each type to exercise branches', () => {
    const { rerender, getByText } = render(
      <Toast visible={true} message="Msg" type="info" />,
    );
    expect(getByText('Msg')).toBeTruthy();

    rerender(<Toast visible={true} message="Msg" type="success" />);
    expect(getByText('Msg')).toBeTruthy();

    rerender(<Toast visible={true} message="Msg" type="error" />);
    expect(getByText('Msg')).toBeTruthy();

    rerender(<Toast visible={true} message="Msg" type="warning" />);
    expect(getByText('Msg')).toBeTruthy();
  });

  it('clears previous timer when re-showing and cleans up on unmount', () => {
    const onDismiss = jest.fn();
    const { rerender, unmount } = render(
      <Toast
        visible={true}
        message="Msg"
        duration={100}
        onDismiss={onDismiss}
      />,
    );
    // Re-render visible again to trigger clear of existing timer
    rerender(
      <Toast
        visible={true}
        message="Msg"
        duration={100}
        onDismiss={onDismiss}
      />,
    );
    // Now hide
    rerender(
      <Toast
        visible={false}
        message="Msg"
        duration={100}
        onDismiss={onDismiss}
      />,
    );
    // Unmount should clear timers without throwing
    unmount();
    expect(onDismiss).toBeCalled();
  });
});
