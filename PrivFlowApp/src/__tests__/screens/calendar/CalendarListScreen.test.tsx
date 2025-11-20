/**
 * Tests for CalendarListScreen
 */

import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { CalendarListScreen } from '../../../screens/calendar/CalendarListScreen';
import { ThemeProvider } from '../../../theme/ThemeProvider';
import { CalendarService } from '../../../services/CalendarService';
import { InsightsService } from '../../../services/InsightsService';

jest.mock('../../../services/CalendarService');
jest.mock('../../../services/InsightsService');

const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
  addListener: jest.fn(() => jest.fn()),
} as any;

const mockRoute = {
  key: 'calendar-list',
  name: 'CalendarList' as const,
  params: undefined,
} as any;

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('CalendarListScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (CalendarService.getAllEventsLive as jest.Mock).mockReturnValue([]);
    (InsightsService.computeCalendarInsights as jest.Mock).mockReturnValue([]);
  });

  it('should render calendar screen with empty state', async () => {
    const { getByText } = renderWithTheme(
      <CalendarListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    await waitFor(() => {
      expect(getByText('No calendar events yet')).toBeTruthy();
    });
  });

  it('should display calendar events', async () => {
    const mockEvents = [
      {
        _id: { toHexString: () => '1' } as any,
        id: '1',
        title: 'Team Meeting',
        startTime: new Date('2025-11-19T10:00:00'),
        endTime: new Date('2025-11-19T11:00:00'),
        isAllDay: false,
      },
    ];

    (CalendarService.getAllEventsLive as jest.Mock).mockReturnValue(mockEvents);

    const { getByText } = renderWithTheme(
      <CalendarListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    await waitFor(() => {
      expect(getByText('Team Meeting')).toBeTruthy();
    });
  });

  it('should display insights when available', async () => {
    const mockEvents = [
      {
        _id: { toHexString: () => '1' } as any,
        id: '1',
        title: 'Some Event',
        startTime: new Date('2025-11-19T10:00:00'),
        endTime: new Date('2025-11-19T11:00:00'),
        isAllDay: false,
      },
    ];

    const mockInsights = [
      {
        id: 'insight-1',
        title: 'Heavy meeting day',
        severity: 'warn' as const,
      },
    ];

    // Mock both methods - getAllEventsLive for the screen, getAllEventsSnapshot for insights
    (CalendarService.getAllEventsLive as jest.Mock).mockReturnValue(mockEvents);
    (CalendarService.getAllEventsSnapshot as jest.Mock).mockReturnValue(
      mockEvents,
    );
    (InsightsService.computeCalendarInsights as jest.Mock).mockReturnValue(
      mockInsights,
    );

    const { getByText } = renderWithTheme(
      <CalendarListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    await waitFor(() => {
      expect(getByText('Heavy meeting day')).toBeTruthy();
    });
  });

  it('should show empty state message', async () => {
    const { getByText } = renderWithTheme(
      <CalendarListScreen navigation={mockNavigation} route={mockRoute} />,
    );

    await waitFor(() => {
      expect(getByText('No calendar events yet')).toBeTruthy();
    });
  });
});
