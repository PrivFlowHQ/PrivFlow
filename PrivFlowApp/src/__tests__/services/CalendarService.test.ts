import Realm from 'realm';
import { CalendarService } from '../../services/CalendarService';
import {
  initializeDatabase,
  closeDatabase,
  clearDatabase,
} from '../../database';

describe('CalendarService', () => {
  beforeAll(async () => {
    // Initialize database before all tests
    await initializeDatabase();
  });

  afterAll(() => {
    // Close database after all tests
    closeDatabase();
  });

  beforeEach(() => {
    // Clear database before each test
    clearDatabase();
  });

  describe('createEvent', () => {
    it('should create a calendar event successfully', () => {
      const eventData = {
        externalId: 'google-event-123',
        source: 'google' as const,
        title: 'Team Meeting',
        description: 'Discuss Q4 plans',
        location: 'Conference Room A',
        startTime: new Date('2025-11-05T10:00:00'),
        endTime: new Date('2025-11-05T11:00:00'),
        isAllDay: false,
        attendees: ['john@example.com', 'jane@example.com'],
        organizer: 'boss@example.com',
        status: 'confirmed',
      };

      const event = CalendarService.createEvent(eventData);

      expect(event).toBeDefined();
      expect(event._id).toBeInstanceOf(Realm.BSON.ObjectId);
      expect(event.title).toBe('Team Meeting');
      expect(event.source).toBe('google');
      expect(event.attendees).toHaveLength(2);
      expect(event.createdAt).toBeInstanceOf(Date);
    });

    it('should create an all-day event', () => {
      const eventData = {
        externalId: 'outlook-event-456',
        source: 'outlook' as const,
        title: 'Company Holiday',
        startTime: new Date('2025-12-25T00:00:00'),
        endTime: new Date('2025-12-25T23:59:59'),
        isAllDay: true,
        status: 'confirmed',
      };

      const event = CalendarService.createEvent(eventData);

      expect(event.isAllDay).toBe(true);
      expect(event.title).toBe('Company Holiday');
    });
  });

  describe('getAllEvents', () => {
    it('should return all calendar events', () => {
      // Create multiple events
      CalendarService.createEvent({
        externalId: 'event-1',
        source: 'google',
        title: 'Event 1',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.createEvent({
        externalId: 'event-2',
        source: 'outlook',
        title: 'Event 2',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      const events = CalendarService.getAllEvents();
      expect(events.length).toBe(2);
    });
  });

  describe('getEventsByDateRange', () => {
    it('should return events within date range', () => {
      const nov5 = new Date('2025-11-05T10:00:00');
      const nov6 = new Date('2025-11-06T10:00:00');
      const nov7 = new Date('2025-11-07T10:00:00');

      CalendarService.createEvent({
        externalId: 'event-nov5',
        source: 'google',
        title: 'Nov 5 Event',
        startTime: nov5,
        endTime: nov5,
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.createEvent({
        externalId: 'event-nov6',
        source: 'google',
        title: 'Nov 6 Event',
        startTime: nov6,
        endTime: nov6,
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.createEvent({
        externalId: 'event-nov7',
        source: 'google',
        title: 'Nov 7 Event',
        startTime: nov7,
        endTime: nov7,
        isAllDay: false,
        status: 'confirmed',
      });

      const events = CalendarService.getEventsByDateRange(
        new Date('2025-11-05T00:00:00'),
        new Date('2025-11-06T23:59:59'),
      );

      expect(events.length).toBe(2);
      expect(events.some(e => e.title === 'Nov 5 Event')).toBe(true);
      expect(events.some(e => e.title === 'Nov 6 Event')).toBe(true);
      expect(events.some(e => e.title === 'Nov 7 Event')).toBe(false);
    });
  });

  describe('getEventsBySource', () => {
    it('should return events from specific source', () => {
      CalendarService.createEvent({
        externalId: 'google-1',
        source: 'google',
        title: 'Google Event',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.createEvent({
        externalId: 'outlook-1',
        source: 'outlook',
        title: 'Outlook Event',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      const googleEvents = CalendarService.getEventsBySource('google');
      expect(googleEvents.length).toBe(1);
      expect(googleEvents[0].source).toBe('google');
    });
  });

  describe('updateEvent', () => {
    it('should update an event successfully', () => {
      const event = CalendarService.createEvent({
        externalId: 'update-test',
        source: 'google',
        title: 'Original Title',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      const updated = CalendarService.updateEvent(event._id, {
        title: 'Updated Title',
        description: 'New description',
      });

      expect(updated.title).toBe('Updated Title');
      expect(updated.description).toBe('New description');
      expect(updated.updatedAt.getTime()).toBeGreaterThan(
        event.createdAt.getTime(),
      );
    });

    it('should throw error when updating non-existent event', () => {
      const fakeId = new Realm.BSON.ObjectId();
      expect(() => {
        CalendarService.updateEvent(fakeId, { title: 'Test' });
      }).toThrow();
    });
  });

  describe('deleteEvent', () => {
    it('should delete an event successfully', () => {
      const event = CalendarService.createEvent({
        externalId: 'delete-test',
        source: 'google',
        title: 'To Delete',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.deleteEvent(event._id);

      const allEvents = CalendarService.getAllEvents();
      expect(allEvents.length).toBe(0);
    });
  });

  describe('syncEvent', () => {
    it('should create new event if not exists', () => {
      const synced = CalendarService.syncEvent('sync-123', 'google', {
        title: 'Synced Event',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      expect(synced.externalId).toBe('sync-123');
      expect(synced.title).toBe('Synced Event');
    });

    it('should update existing event if already exists', () => {
      // Create initial event
      CalendarService.syncEvent('sync-456', 'google', {
        title: 'Original',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      // Sync again with updated data
      const updated = CalendarService.syncEvent('sync-456', 'google', {
        title: 'Updated',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      expect(updated.title).toBe('Updated');

      // Verify only one event exists
      const allEvents = CalendarService.getAllEvents();
      expect(allEvents.length).toBe(1);
    });
  });

  describe('getUpcomingEvents', () => {
    it('should return only future events', () => {
      const past = new Date();
      past.setDate(past.getDate() - 1);

      const future = new Date();
      future.setDate(future.getDate() + 1);

      CalendarService.createEvent({
        externalId: 'past-event',
        source: 'google',
        title: 'Past Event',
        startTime: past,
        endTime: past,
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.createEvent({
        externalId: 'future-event',
        source: 'google',
        title: 'Future Event',
        startTime: future,
        endTime: future,
        isAllDay: false,
        status: 'confirmed',
      });

      const upcoming = CalendarService.getUpcomingEvents();
      expect(upcoming.length).toBe(1);
      expect(upcoming[0].title).toBe('Future Event');
    });

    it('respects limit parameter', () => {
      const future1 = new Date();
      future1.setDate(future1.getDate() + 2);
      const future2 = new Date();
      future2.setDate(future2.getDate() + 3);

      CalendarService.createEvent({
        externalId: 'f1',
        source: 'google',
        title: 'F1',
        startTime: future1,
        endTime: future1,
        isAllDay: false,
        status: 'confirmed',
      });
      CalendarService.createEvent({
        externalId: 'f2',
        source: 'google',
        title: 'F2',
        startTime: future2,
        endTime: future2,
        isAllDay: false,
        status: 'confirmed',
      });

      const limited = CalendarService.getUpcomingEvents(1);
      expect(limited.length).toBe(1);
    });
  });

  describe('getTodayEvents', () => {
    it('should return events for today only', () => {
      const today = new Date();
      today.setHours(12, 0, 0, 0);

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(12, 0, 0, 0);

      CalendarService.createEvent({
        externalId: 'today-event',
        source: 'google',
        title: 'Today Event',
        startTime: today,
        endTime: today,
        isAllDay: false,
        status: 'confirmed',
      });

      CalendarService.createEvent({
        externalId: 'tomorrow-event',
        source: 'google',
        title: 'Tomorrow Event',
        startTime: tomorrow,
        endTime: tomorrow,
        isAllDay: false,
        status: 'confirmed',
      });

      const todayEvents = CalendarService.getTodayEvents();
      expect(todayEvents.length).toBe(1);
      expect(todayEvents[0].title).toBe('Today Event');
    });
  });

  describe('additional helpers and error branches', () => {
    it('deletes all events by source and returns count', () => {
      // 2 google, 1 outlook
      CalendarService.createEvent({
        externalId: 'g1',
        source: 'google',
        title: 'G1',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });
      CalendarService.createEvent({
        externalId: 'g2',
        source: 'google',
        title: 'G2',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });
      CalendarService.createEvent({
        externalId: 'o1',
        source: 'outlook',
        title: 'O1',
        startTime: new Date(),
        endTime: new Date(),
        isAllDay: false,
        status: 'confirmed',
      });

      const deleted = CalendarService.deleteEventsBySource('google');
      expect(deleted).toBe(2);
      const remaining = CalendarService.getAllEvents();
      expect(remaining.length).toBe(1);
      expect(remaining[0].source).toBe('outlook');
    });

    it('gets by id and external id and validates temporal error branch', () => {
      const start = new Date();
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const created = CalendarService.createEvent({
        externalId: 'ext-1',
        source: 'google',
        title: 'X',
        startTime: start,
        endTime: end,
        isAllDay: false,
        status: 'confirmed',
      });

      // by id
      const byId = CalendarService.getEventById(created._id);
      expect(byId?._id.toString()).toBe(created._id.toString());
      // by external id
      const byExt = CalendarService.getEventByExternalId('ext-1', 'google');
      expect(byExt?.title).toBe('X');

      // invalid temporal update (end before start)
      const earlier = new Date(start.getTime() - 1000);
      expect(() =>
        CalendarService.updateEvent(created._id, { endTime: earlier }),
      ).toThrow('endTime must be after startTime');
    });
  });
});
