/**
 * Task List Screen
 * Shows list of tasks (placeholder)
 */

import React from 'react';
import type { TaskStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const TaskListScreen: React.FC<
  TaskStackScreenProps<'TaskList'>
> = () => {
  return (
    <PlaceholderScreen title="Tasks" description="Task list and management" />
  );
};
