/**
 * Mock for @react-native-community/blur in Jest tests
 * Provides a simple View component for testing
 */

import React from 'react';
import { View } from 'react-native';

export const BlurView = props => {
  return <View {...props} testID="blur-view" />;
};
