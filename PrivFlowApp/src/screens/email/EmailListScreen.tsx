/**
 * Email List Screen
 * Shows list of emails/inbox (placeholder)
 */

import React from 'react';
import type { EmailStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const EmailListScreen: React.FC<
  EmailStackScreenProps<'EmailList'>
> = () => {
  return (
    <PlaceholderScreen title="Email" description="Email inbox and messages" />
  );
};
