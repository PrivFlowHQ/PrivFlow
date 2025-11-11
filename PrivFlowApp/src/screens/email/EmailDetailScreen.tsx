/**
 * Email Detail Screen
 * Shows details of an email (placeholder)
 */

import React from 'react';
import type { EmailStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const EmailDetailScreen: React.FC<
  EmailStackScreenProps<'EmailDetail'>
> = ({ route }) => {
  const { emailId } = route.params;

  return (
    <PlaceholderScreen
      title="Email Detail"
      description={`Email ID: ${emailId}`}
    />
  );
};
