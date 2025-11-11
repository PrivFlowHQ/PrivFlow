/**
 * Settings Screen
 * Main settings screen (placeholder)
 */

import React from 'react';
import type { SettingsStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const SettingsScreen: React.FC<
  SettingsStackScreenProps<'Settings'>
> = () => {
  return (
    <PlaceholderScreen
      title="Settings"
      description="App settings and preferences"
    />
  );
};
