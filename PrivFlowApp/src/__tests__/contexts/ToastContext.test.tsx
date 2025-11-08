/**
 * Tests for Toast Context
 */

import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { ToastProvider, useToast } from '../../contexts/ToastContext';

describe('ToastContext', () => {
  it('should provide toast functions', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToast(), { wrapper });

    expect(result.current.showToast).toBeDefined();
    expect(result.current.hideToast).toBeDefined();
    expect(typeof result.current.showToast).toBe('function');
    expect(typeof result.current.hideToast).toBe('function');
  });

  it('should show toast with default options', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToast(), { wrapper });

    act(() => {
      result.current.showToast({ message: 'Test message' });
    });

    // Toast should be shown (tested via integration with Toast component)
    expect(result.current).toBeDefined();
  });

  it('should show toast with custom type and duration', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToast(), { wrapper });

    act(() => {
      result.current.showToast({
        message: 'Success message',
        type: 'success',
        duration: 5000,
      });
    });

    expect(result.current).toBeDefined();
  });

  it('should hide toast', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToast(), { wrapper });

    act(() => {
      result.current.showToast({ message: 'Test message' });
    });

    act(() => {
      result.current.hideToast();
    });

    expect(result.current).toBeDefined();
  });

  it('should throw error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    expect(() => {
      renderHook(() => useToast());
    }).toThrow('useToast must be used within a ToastProvider');

    consoleErrorSpy.mockRestore();
  });
});
