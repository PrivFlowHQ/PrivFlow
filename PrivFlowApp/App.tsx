/**
 * PrivFlow - Privacy-first AI Chief of Staff
 * Main Application Entry Point
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';
import { PrivacyBlur } from './src/components/PrivacyBlur';
import { BiometricPrompt } from './src/components/BiometricPrompt';
import { logScreenProtectionInit } from './src/utils/screenProtection';
import ErrorBoundary from './src/utils/ErrorBoundary';
import { ThemeProvider } from './src/theme';
import { RootNavigator } from './src/navigation';
import seedDevData from './src/dev/seed';

/**
 * Application root component that renders the app shell and primary protection layers.
 *
 * Initializes screen protection on mount, provides theme context, handles authentication state,
 * and renders the navigation structure with biometric protection and privacy blur.
 *
 * @returns The root React element for the application with navigation, theme, and security layers
 */
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Initialize screen protection on app launch
    logScreenProtectionInit();
  }, []);

  // Optional dev data seeding: enable via global flag
  useEffect(() => {
    const seedFlag = (
      globalThis as unknown as { __PRIVFLOW_SEED_DEV__?: unknown }
    ).__PRIVFLOW_SEED_DEV__;
    const shouldSeed = __DEV__ && (seedFlag === true || seedFlag === '1');
    if (shouldSeed) {
      seedDevData();
    }
  }, []);

  // Debug bypass for biometric: set in Metro console with
  // global.__PRIVFLOW_DEBUG_BYPASS_BIOMETRIC__ = true
  const debugBypassFlag = (
    globalThis as unknown as {
      __PRIVFLOW_DEBUG_BYPASS_BIOMETRIC__?: unknown;
    }
  ).__PRIVFLOW_DEBUG_BYPASS_BIOMETRIC__;
  const debugBypass =
    __DEV__ && (debugBypassFlag === true || debugBypassFlag === '1');

  return (
    <SafeAreaProvider>
      <ThemeProvider initialMode={isDarkMode ? 'dark' : 'light'}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <ErrorBoundary fallback={<View style={styles.container} />}>
          {debugBypass ? (
            <RootNavigator isAuthenticated={true} />
          ) : (
            <BiometricPrompt onAuthenticated={() => setIsAuthenticated(true)}>
              <RootNavigator isAuthenticated={isAuthenticated} />
            </BiometricPrompt>
          )}
        </ErrorBoundary>
        <PrivacyBlur />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
