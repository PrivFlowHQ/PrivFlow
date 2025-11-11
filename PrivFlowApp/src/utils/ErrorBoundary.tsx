import React from 'react';
import logger from './logger';

type ErrorBoundaryState = { hasError: boolean; error?: Error };

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode | ((error?: Error) => React.ReactNode);
};

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Hook for logging providers like Sentry

    logger.error('ErrorBoundary caught error', { error, info });
  }

  render() {
    if (this.state.hasError) {
      const { fallback } = this.props;
      if (typeof fallback === 'function') {
        return fallback(this.state.error);
      }
      if (fallback) return fallback;
      return null;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
