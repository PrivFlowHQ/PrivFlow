/**
 * Home Screen
 * Dashboard/Home view (placeholder)
 */

import React from 'react';
import type { HomeStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const HomeScreen: React.FC<HomeStackScreenProps<'Home'>> = () => {
  return (
    <PlaceholderScreen
      title="Home"
      description="Dashboard and overview screen"
    />
  );
};
