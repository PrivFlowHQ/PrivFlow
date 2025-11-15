import React from 'react';
import { render } from '@testing-library/react-native';
import { RootNavigator } from '../../navigation/RootNavigator';
import * as navigationUtils from '../../navigation/navigationUtils';
import {
  AppState,
  AppStateStatus,
  AppStateEvent,
  NativeEventSubscription,
} from 'react-native';

// Spyable flush (prefix with mock to allow jest.mock factory access)
const mockFlushSpy = jest.fn();

// Mock debounce to capture flush
jest.mock('../../utils/debounce', () => {
  return {
    __esModule: true,
    default: (fn: (...args: unknown[]) => void) => {
      const debounced = (...args: unknown[]) => fn(...args);
      // Expose flush spy
      (debounced as { flush?: () => void }).flush = mockFlushSpy;
      return debounced;
    },
  };
});

// Mock navigation utils
jest.mock('../../navigation/navigationUtils', () => ({
  linking: { prefixes: ['privflow://'] },
  restoreNavigationState: jest.fn().mockResolvedValue(null),
  saveNavigationState: jest.fn(),
  clearNavigationState: jest.fn(),
}));

// Mock theme
jest.mock('../../theme', () => ({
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
      },
      shadows: { lg: {} },
    },
  }),
}));

// Mock AppState events
let changeHandler: ((state: AppStateStatus) => void) | null = null;
jest
  .spyOn(AppState, 'addEventListener')
  .mockImplementation(
    (type: AppStateEvent, handler: (state: AppStateStatus) => void) => {
      if (type === 'change') {
        changeHandler = handler;
      }
      return {
        remove: () => {
          changeHandler = null;
        },
      } as unknown as NativeEventSubscription;
    },
  );

jest.mock('../../components/shell', () => ({
  LoadingOverlay: ({
    visible,
    message,
  }: {
    visible: boolean;
    message: string;
  }) => (visible ? <>{message}</> : null),
}));

describe('RootNavigator debounce flush', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFlushSpy.mockClear();
    // ensure ready state restore returns null
    (navigationUtils.restoreNavigationState as jest.Mock).mockResolvedValue(
      null,
    );
  });

  it('flushes debounced saves when app backgrounds', async () => {
    const { queryByText, findByText } = render(
      <RootNavigator isAuthenticated={true} />,
    );
    // wait for initialization to complete (loading overlay hidden)
    await expect(findByText('Initializing...')).rejects.toThrow();

    // Simulate app background
    if (changeHandler) {
      changeHandler('background');
    }
    expect(mockFlushSpy).toHaveBeenCalled();
  });

  it('flushes debounced saves on unmount', () => {
    const { unmount } = render(<RootNavigator isAuthenticated={true} />);
    unmount();
    expect(mockFlushSpy).toHaveBeenCalled();
  });
});
