/**
 * Calendar Event Detail Screen
 * Shows details of a calendar event (placeholder)
 */

import React from 'react';
import type { CalendarStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const CalendarEventDetailScreen: React.FC<
  CalendarStackScreenProps<'CalendarEventDetail'>
> = ({ route }) => {
  const { eventId } = route.params;

  return (
    <PlaceholderScreen
      title="Event Detail"
      description={`Event ID: ${eventId}`}
    />
  );
};
