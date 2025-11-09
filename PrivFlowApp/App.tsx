/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useEffect } from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { PrivacyBlur } from './src/components/PrivacyBlur';
import { BiometricPrompt } from './src/components/BiometricPrompt';
import { logScreenProtectionInit } from './src/utils/screenProtection';
import ErrorBoundary from './src/utils/ErrorBoundary';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Initialize screen protection on app launch
    logScreenProtectionInit();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ErrorBoundary fallback={<View style={styles.container} />}>
        {' '}
        {/* Fallback can be improved later */}
        <BiometricPrompt>
          <AppContent />
        </BiometricPrompt>
      </ErrorBoundary>
      <PrivacyBlur />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
