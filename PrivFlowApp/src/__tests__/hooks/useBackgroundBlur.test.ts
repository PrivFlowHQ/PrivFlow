/**
 * Tests for useBackgroundBlur Hook
 */

import { renderHook, act } from '@testing-library/react-native';
import { AppState, AppStateStatus } from 'react-native';
import { useBackgroundBlur } from '../../hooks/useBackgroundBlur';

describe('useBackgroundBlur', () => {
  let listeners: Array<(state: AppStateStatus) => void>;
  let mockRemove: jest.Mock;
  let currentState: AppStateStatus;

  beforeEach(() => {
    listeners = [];
    mockRemove = jest.fn();
    currentState = 'active';

    // Mock currentState getter
    Object.defineProperty(AppState, 'currentState', {
      get: jest.fn(() => currentState),
      configurable: true,
    });

    // Mock addEventListener
    jest
      .spyOn(AppState, 'addEventListener')
      .mockImplementation(
        (event: string, listener: (state: AppStateStatus) => void) => {
          listeners.push(listener);
          return { remove: mockRemove };
        },
      );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should return false on initial mount (regardless of AppState.currentState)', () => {
    currentState = 'active';

    const { result } = renderHook(() => useBackgroundBlur());

    expect(result.current).toBe(false);
  });

  it('should return false on initial mount even when AppState is background', () => {
    // This prevents black screen on Android emulator launch
    currentState = 'background';

    const { result } = renderHook(() => useBackgroundBlur());

    expect(result.current).toBe(false);
  });

  it('should return false on initial mount even when AppState is inactive', () => {
    // This prevents black screen on Android emulator launch
    currentState = 'inactive';

    const { result } = renderHook(() => useBackgroundBlur());

    expect(result.current).toBe(false);
  });

  it('should update when app state changes to background', () => {
    currentState = 'active';

    const { result } = renderHook(() => useBackgroundBlur());

    expect(result.current).toBe(false);

    // Simulate app going to background
    act(() => {
      listeners.forEach(listener => listener('background'));
    });

    expect(result.current).toBe(true);
  });

  it('should update when app state changes to active', () => {
    // Start in active state (always false initially)
    currentState = 'active';

    const { result } = renderHook(() => useBackgroundBlur());

    expect(result.current).toBe(false);

    // Simulate app going to background first
    act(() => {
      listeners.forEach(listener => listener('background'));
    });

    expect(result.current).toBe(true);

    // Simulate app becoming active
    act(() => {
      listeners.forEach(listener => listener('active'));
    });

    expect(result.current).toBe(false);
  });

  it('should register AppState listener on mount', () => {
    renderHook(() => useBackgroundBlur());

    expect(AppState.addEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('should remove AppState listener on unmount', () => {
    const { unmount } = renderHook(() => useBackgroundBlur());

    unmount();

    expect(mockRemove).toHaveBeenCalled();
  });

  it('should handle multiple state transitions', () => {
    currentState = 'active';

    const { result } = renderHook(() => useBackgroundBlur());

    expect(result.current).toBe(false);

    // Active -> Inactive
    act(() => {
      listeners.forEach(listener => listener('inactive'));
    });
    expect(result.current).toBe(true);

    // Inactive -> Background
    act(() => {
      listeners.forEach(listener => listener('background'));
    });
    expect(result.current).toBe(true);

    // Background -> Active
    act(() => {
      listeners.forEach(listener => listener('active'));
    });
    expect(result.current).toBe(false);
  });
});
