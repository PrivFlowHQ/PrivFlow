/**
 * Tests for InsightsService
 */

import { InsightsService } from '../../services/InsightsService';
import { CalendarService } from '../../services/CalendarService';
import { EmailService } from '../../services/EmailService';
import { TaskService } from '../../services/TaskService';

jest.mock('../../services/CalendarService');
jest.mock('../../services/EmailService');
jest.mock('../../services/TaskService');

// Declare global for Date mocking
declare const global: typeof globalThis;

describe('InsightsService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('computeCalendarInsights', () => {
    it('should return insights when no events', () => {
      (CalendarService.getAllEventsSnapshot as jest.Mock).mockReturnValue([]);

      const insights = InsightsService.computeCalendarInsights();

      expect(insights.length).toBeGreaterThan(0);
      expect(insights.some(i => i.title.includes('0 meetings'))).toBe(true);
    });

    it('should detect heavy meeting day with 5+ meetings', () => {
      // Mock Date to ensure isToday() works correctly
      const realDate = Date;
      const mockDate = new realDate('2025-11-19T12:00:00');
      global.Date = class extends realDate {
        constructor(...args: any[]) {
          // When no args, behave like "now" fixed at mockDate; otherwise delegate
          if (args.length === 0) {
            super(mockDate.getTime());
          } else {
            // @ts-expect-error forwarding arbitrary ctor args to Date
            super(...args);
          }
        }
        static now() {
          return mockDate.getTime();
        }
      } as DateConstructor;

      // Create events on the mocked "today" to ensure isToday() filter works
      const today = new realDate(mockDate);
      today.setHours(0, 0, 0, 0); // Start of day
      
      const mockEvents = Array.from({ length: 5 }, (_, i) => {
        const startTime = new realDate(today);
        startTime.setHours(9 + i, 0, 0, 0);
        const endTime = new realDate(today);
        endTime.setHours(9 + i, 30, 0, 0);
        return {
          id: `${i}`,
          title: `Meeting ${i}`,
          startTime,
          endTime,
          isAllDay: false,
        };
      });

      (CalendarService.getAllEventsSnapshot as jest.Mock).mockReturnValue(
        mockEvents,
      );

      try {
        const insights = InsightsService.computeCalendarInsights();

        expect(insights.length).toBeGreaterThan(0);
        expect(insights.some(i => i.title.includes('5 meetings today'))).toBe(
          true,
        );
        expect(insights.some(i => i.severity === 'warn')).toBe(true);
      } finally {
        global.Date = realDate;
      }
    });

    it('should detect overlapping meetings', () => {
      // Mock Date to ensure isToday() works correctly
      const realDate = Date;
      const mockDate = new realDate('2025-11-19T12:00:00');
      global.Date = class extends realDate {
        constructor(...args: any[]) {
          // When no args, behave like \"now\" fixed at mockDate; otherwise delegate
          if (args.length === 0) {
            super(mockDate.getTime());
          } else {
            // @ts-expect-error forwarding arbitrary ctor args to Date
            super(...args);
          }
        }
        static now() {
          return mockDate.getTime();
        }
      } as DateConstructor;

      const mockEvents = [
        {
          id: '1',
          title: 'Meeting 1',
          startTime: new realDate('2025-11-19T09:00:00'),
          endTime: new realDate('2025-11-19T10:30:00'),
          isAllDay: false,
        },
        {
          id: '2',
          title: 'Meeting 2',
          startTime: new realDate('2025-11-19T10:00:00'),
          endTime: new realDate('2025-11-19T11:00:00'),
          isAllDay: false,
        },
      ];

      (CalendarService.getAllEventsSnapshot as jest.Mock).mockReturnValue(
        mockEvents,
      );

      try {
        const insights = InsightsService.computeCalendarInsights();

        expect(insights.some(i => i.title.includes('overlap'))).toBe(true);
      } finally {
        global.Date = realDate;
      }
    });
  });

  describe('computeEmailInsights', () => {
    it('should return insights when no emails', () => {
      (EmailService.getAllEmailsSnapshot as jest.Mock).mockReturnValue([]);

      const insights = InsightsService.computeEmailInsights();

      expect(insights.length).toBeGreaterThan(0);
      expect(insights.some(i => i.title.includes('0 unread'))).toBe(true);
    });

    it('should detect high unread count', () => {
      const mockEmails = Array.from({ length: 25 }, (_, i) => ({
        id: `${i}`,
        subject: `Email ${i}`,
        sender: `sender${i}@example.com`,
        isRead: false,
        hasAttachment: false,
        timestamp: new Date(),
      }));

      (EmailService.getAllEmailsSnapshot as jest.Mock).mockReturnValue(
        mockEmails,
      );

      const insights = InsightsService.computeEmailInsights();

      expect(insights.some(i => i.title.includes('unread'))).toBe(true);
    });

    it('should identify top senders', () => {
      const mockEmails = Array.from({ length: 5 }, _ => ({
        id: Math.random().toString(),
        subject: 'Email',
        from: 'alice@example.com',
        isRead: true,
        hasAttachment: false,
        timestamp: new Date(),
      }));

      (EmailService.getAllEmailsSnapshot as jest.Mock).mockReturnValue(
        mockEmails,
      );

      const insights = InsightsService.computeEmailInsights();

      expect(
        insights.some(i => i.subtitle?.includes('alice@example.com')),
      ).toBe(true);
    });

    it('should detect emails with attachments', () => {
      const mockEmails = [
        {
          id: '1',
          subject: 'Document attached',
          from: 'sender@example.com',
          isRead: false,
          hasAttachment: true,
          timestamp: new Date(),
        },
        {
          id: '2',
          subject: 'File attached',
          from: 'sender2@example.com',
          isRead: false,
          hasAttachment: true,
          timestamp: new Date(),
        },
      ];

      (EmailService.getAllEmailsSnapshot as jest.Mock).mockReturnValue(
        mockEmails,
      );

      const insights = InsightsService.computeEmailInsights();

      expect(insights.some(i => i.title.includes('with attachments'))).toBe(
        true,
      );
    });

    it('should not show attachment insight when no attachments', () => {
      const mockEmails = [
        {
          id: '1',
          subject: 'No attachment',
          from: 'sender@example.com',
          isRead: false,
          hasAttachment: false,
          timestamp: new Date(),
        },
      ];

      (EmailService.getAllEmailsSnapshot as jest.Mock).mockReturnValue(
        mockEmails,
      );

      const insights = InsightsService.computeEmailInsights();

      expect(insights.some(i => i.title.includes('with attachments'))).toBe(
        false,
      );
    });
  });

  describe('computeTaskInsights', () => {
    beforeEach(() => {
      // Mock all TaskService methods
      (TaskService.getOverdueTasks as jest.Mock).mockReturnValue([]);
      (TaskService.getTasksDueToday as jest.Mock).mockReturnValue([]);
      (TaskService.getIncompleteTasks as jest.Mock).mockReturnValue([]);
    });

    it('should return insights when no tasks', () => {
      const insights = InsightsService.computeTaskInsights();

      expect(insights.length).toBeGreaterThan(0);
      expect(insights.some(i => i.title.includes('0 due today'))).toBe(true);
    });

    it('should detect overdue tasks', () => {
      const mockTasks = [
        {
          id: '1',
          title: 'Overdue task',
          isCompleted: false,
          dueDate: new Date('2025-11-18T23:59:59'),
          createdAt: new Date(),
        },
        {
          id: '2',
          title: 'Another overdue',
          isCompleted: false,
          dueDate: new Date('2025-11-17T23:59:59'),
          createdAt: new Date(),
        },
      ];

      (TaskService.getOverdueTasks as jest.Mock).mockReturnValue(mockTasks);

      const insights = InsightsService.computeTaskInsights();

      expect(insights.some(i => i.title.includes('2 overdue'))).toBe(true);
      expect(insights.some(i => i.severity === 'warn')).toBe(true);
    });

    it('should detect tasks due today', () => {
      const mockTasks = [
        {
          id: '1',
          title: 'Due today',
          isCompleted: false,
          dueDate: new Date('2025-11-19T23:59:59'),
          createdAt: new Date(),
        },
      ];

      (TaskService.getTasksDueToday as jest.Mock).mockReturnValue(mockTasks);

      const insights = InsightsService.computeTaskInsights();

      expect(insights.some(i => i.title.includes('1 due today'))).toBe(true);
    });

    it('should detect large backlog', () => {
      const mockTasks = Array.from({ length: 25 }, (_, i) => ({
        id: `${i}`,
        title: `Task ${i}`,
        isCompleted: false,
        dueDate: undefined,
        createdAt: new Date(),
      }));

      (TaskService.getIncompleteTasks as jest.Mock).mockReturnValue(mockTasks);

      const insights = InsightsService.computeTaskInsights();

      expect(insights.some(i => i.title.includes('25 open tasks'))).toBe(true);
      expect(insights.some(i => i.severity === 'warn')).toBe(true);
    });
  });
});
