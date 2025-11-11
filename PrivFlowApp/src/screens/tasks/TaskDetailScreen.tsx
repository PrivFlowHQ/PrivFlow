/**
 * Task Detail Screen
 * Shows details of a task (placeholder)
 */

import React from 'react';
import type { TaskStackScreenProps } from '../../navigation/types';
import { PlaceholderScreen } from '../PlaceholderScreen';

export const TaskDetailScreen: React.FC<TaskStackScreenProps<'TaskDetail'>> = ({
  route,
}) => {
  const { taskId } = route.params;

  return (
    <PlaceholderScreen title="Task Detail" description={`Task ID: ${taskId}`} />
  );
};
