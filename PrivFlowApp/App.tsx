/**
 * PrivFlow App Entry Point
 * Privacy-first AI Chief of Staff mobile application
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';
import { PrivacyBlur } from './src/components/PrivacyBlur';
import { LoadingOverlay } from './src/components/LoadingOverlay';
import { logScreenProtectionInit } from './src/utils/screenProtection';
import { AppNavigation } from './src/navigation';
import { ToastProvider } from './src/contexts/ToastContext';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize app
    const initializeApp = async () => {
      try {
        // Initialize screen protection on app launch
        logScreenProtectionInit();

        // TODO: Check if user is authenticated
        // For now, we'll start with the auth flow
        // In a real app, check for stored auth token/session
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  return (
    <SafeAreaProvider>
      <ToastProvider>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor="transparent"
          translucent
        />
        <AppNavigation isAuthenticated={isAuthenticated} />
        <PrivacyBlur />
        <LoadingOverlay visible={isLoading} message="Initializing..." />
      </ToastProvider>
    </SafeAreaProvider>
  );
}

export default App;
