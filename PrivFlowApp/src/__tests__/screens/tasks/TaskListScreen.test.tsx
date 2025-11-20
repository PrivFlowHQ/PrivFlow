/**
 * Tests for TaskListScreen
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { TaskListScreen } from '../../../screens/tasks/TaskListScreen';
import { ThemeProvider } from '../../../theme/ThemeProvider';
import { TaskService } from '../../../services/TaskService';
import { InsightsService } from '../../../services/InsightsService';

jest.mock('../../../services/TaskService');
jest.mock('../../../services/InsightsService');

const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
  addListener: jest.fn(() => jest.fn()),
} as any;

const mockRoute = {
  key: 'task-list',
  name: 'TaskList' as const,
  params: undefined,
} as any;

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('TaskListScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (TaskService.getAllTasksLive as jest.Mock).mockReturnValue([]);
    (InsightsService.computeTaskInsights as jest.Mock).mockReturnValue([]);
  });

  it('should render task screen with empty task list', () => {
    const { queryByText } = renderWithTheme(
      <TaskListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    // Should render without crashing (no empty state, just empty FlatList)
    expect(queryByText('Complete project')).toBeNull();
  });

  it('should display tasks', () => {
    const mockTasks = [
      {
        _id: { toHexString: () => '1' } as any,
        id: '1',
        title: 'Complete project',
        isCompleted: false,
        dueDate: new Date('2025-11-20'),
        createdAt: new Date(),
      },
    ];

    (TaskService.getAllTasksLive as jest.Mock).mockReturnValue(mockTasks);

    const { getByText } = renderWithTheme(
      <TaskListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    expect(getByText('Complete project')).toBeTruthy();
  });

  it('should display insights', () => {
    const mockInsights = [
      {
        id: 'insight-1',
        title: '2 tasks due today',
        severity: 'warn' as const,
      },
    ];

    (InsightsService.computeTaskInsights as jest.Mock).mockReturnValue(
      mockInsights,
    );

    const { getByText } = renderWithTheme(
      <TaskListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    expect(getByText('2 tasks due today')).toBeTruthy();
  });

  it('should render empty list when no tasks', () => {
    const { queryByText } = renderWithTheme(
      <TaskListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    // Just checking it renders without error
    expect(queryByText('Complete project')).toBeNull();
  });
});
