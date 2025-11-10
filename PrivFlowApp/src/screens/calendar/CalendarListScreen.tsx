/**
 * Calendar List Screen
 * Shows calendar events (placeholder)
 */

import React from 'react';
import type { CalendarStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const CalendarListScreen: React.FC<
  CalendarStackScreenProps<'CalendarList'>
> = () => {
  return (
    <PlaceholderScreen
      title="Calendar"
      description="Calendar events and schedule"
    />
  );
};
