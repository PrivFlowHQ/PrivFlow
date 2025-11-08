/**
 * Navigation Container
 * Main navigation setup with deep linking and state persistence
 */

import React, { useEffect, useState, useRef } from 'react';
import { NavigationContainer, NavigationState } from '@react-navigation/native';
import { RootStackNavigator } from './RootStackNavigator';
import {
  linking,
  saveNavigationState,
  restoreNavigationState,
} from './navigationConfig';

interface AppNavigationProps {
  isAuthenticated: boolean;
}

export function AppNavigation({ isAuthenticated }: AppNavigationProps) {
  const [isReady, setIsReady] = useState(false);
  const [initialState, setInitialState] = useState<
    NavigationState | undefined
  >();
  const routeNameRef = useRef<string | undefined>(undefined);
  const navigationRef = useRef<any>(null);

  useEffect(() => {
    const restoreState = async () => {
      try {
        const savedState = await restoreNavigationState();
        if (savedState) {
          setInitialState(savedState as NavigationState);
        }
      } finally {
        setIsReady(true);
      }
    };

    if (!isReady) {
      restoreState();
    }
  }, [isReady]);

  const handleStateChange = async (state: NavigationState | undefined) => {
    if (state) {
      await saveNavigationState(state);
    }

    // Track screen views (useful for analytics in the future)
    const previousRouteName = routeNameRef.current;
    const currentRouteName = navigationRef.current?.getCurrentRoute?.()?.name;

    if (previousRouteName !== currentRouteName) {
      // You can log screen views here for analytics
      // console.log('Screen changed to:', currentRouteName);
    }

    routeNameRef.current = currentRouteName;
  };

  const handleReady = () => {
    routeNameRef.current = navigationRef.current?.getCurrentRoute?.()?.name;
  };

  if (!isReady) {
    return null; // Or return a splash screen component
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      initialState={initialState}
      onStateChange={handleStateChange}
      onReady={handleReady}
      documentTitle={{
        formatter: (options, route) =>
          `PrivFlow - ${options?.title ?? route?.name ?? 'App'}`,
      }}
    >
      <RootStackNavigator isAuthenticated={isAuthenticated} />
    </NavigationContainer>
  );
}
