/**
 * useAndroidBackButton Hook
 *
 * Handles Android hardware back button with React Navigation
 */

import { useEffect } from 'react';
import { BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';

/**
 * Hook to handle Android back button
 * Automatically integrates with React Navigation
 */
export const useAndroidBackButton = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
          return true; // Prevent default behavior
        }
        return false; // Allow default behavior (exit app)
      },
    );

    return () => backHandler.remove();
  }, [navigation]);
};
