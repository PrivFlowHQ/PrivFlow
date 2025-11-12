import Realm from 'realm';
import { CalendarEvent } from '../models/CalendarEvent';
import { getDatabase } from '../database';

/**
 * Input type for creating a calendar event (plain object, not Realm.Object)
 */
type CalendarEventInput = {
  externalId: string;
  source: 'google' | 'outlook' | 'icloud';
  title: string;
  description?: string;
  location?: string;
  startTime: Date;
  endTime: Date;
  isAllDay: boolean;
  attendees?: string[];
  organizer?: string;
  status: string;
};

/**
 * Service class for Calendar Event CRUD operations
 */
export class CalendarService {
  /**
   * Create a new calendar event
   */
  static createEvent(eventData: CalendarEventInput): CalendarEvent {
    // Basic validation for critical fields
    if (!eventData || typeof eventData !== 'object') {
      throw new Error('Invalid event data');
    }
    const { externalId, title, startTime, endTime } = eventData;
    if (!externalId || !title || !startTime || !endTime) {
      throw new Error('Missing required fields for calendar event');
    }
    if (!(startTime instanceof Date) || isNaN(startTime.getTime())) {
      throw new Error('startTime must be a valid Date');
    }
    if (!(endTime instanceof Date) || isNaN(endTime.getTime())) {
      throw new Error('endTime must be a valid Date');
    }
    if (endTime < startTime) {
      throw new Error('endTime must be after startTime');
    }
    const db = getDatabase();
    let createdEvent: CalendarEvent | null = null;

    db.write(() => {
      createdEvent = db.create<CalendarEvent>('CalendarEvent', {
        _id: new Realm.BSON.ObjectId(),
        ...eventData,
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: new Date(),
      });
    });

    if (!createdEvent) {
      throw new Error('Failed to create calendar event');
    }

    return createdEvent;
  }

  /**
   * Get all calendar events
   */
  static getAllEvents(): Realm.Results<CalendarEvent> {
    const db = getDatabase();
    return db.objects<CalendarEvent>('CalendarEvent');
  }

  /**
   * Get calendar events by date range
   */
  static getEventsByDateRange(startDate: Date, endDate: Date): CalendarEvent[] {
    if (!(startDate instanceof Date) || isNaN(startDate.getTime())) {
      throw new Error('startDate must be a valid Date');
    }
    if (!(endDate instanceof Date) || isNaN(endDate.getTime())) {
      throw new Error('endDate must be a valid Date');
    }
    if (endDate < startDate) {
      throw new Error('endDate must be after startDate');
    }
    const db = getDatabase();
    const allEvents = db.objects<CalendarEvent>('CalendarEvent');

    // Retrieve events whose start falls within range
    const withinRange = allEvents.filtered(
      'startTime >= $0 AND startTime <= $1',
      startDate,
      endDate,
    );
    // Retrieve events overlapping the range (start before range but ends inside OR starts inside and ends after)
    const overlapping = allEvents.filtered(
      '(startTime < $0 AND endTime >= $0) OR (startTime <= $1 AND endTime > $1)',
      startDate,
      endDate,
    );
    // Merge unique events
    const mergedIds = new Set<string>();
    const merged: CalendarEvent[] = [];
    Array.from(withinRange).forEach(ev => {
      const id = ev._id.toHexString();
      if (!mergedIds.has(id)) {
        mergedIds.add(id);
        merged.push(ev);
      }
    });
    Array.from(overlapping).forEach(ev => {
      const id = ev._id.toHexString();
      if (!mergedIds.has(id)) {
        mergedIds.add(id);
        merged.push(ev);
      }
    });
    return merged;
  }

  /**
   * Get calendar events by source
   */
  static getEventsBySource(
    source: 'google' | 'outlook' | 'icloud',
  ): CalendarEvent[] {
    const db = getDatabase();
    const allEvents = db.objects<CalendarEvent>('CalendarEvent');

    return allEvents.filtered('source == $0', source).map(event => event);
  }

  /**
   * Get a calendar event by ID
   */
  static getEventById(id: Realm.BSON.ObjectId): CalendarEvent | null {
    const db = getDatabase();
    return db.objectForPrimaryKey<CalendarEvent>('CalendarEvent', id);
  }

  /**
   * Get a calendar event by external ID
   */
  static getEventByExternalId(
    externalId: string,
    source: string,
  ): CalendarEvent | null {
    const db = getDatabase();
    const events = db.objects<CalendarEvent>('CalendarEvent');
    const filtered = events.filtered(
      'externalId == $0 AND source == $1',
      externalId,
      source,
    );

    return filtered.length > 0 ? filtered[0] : null;
  }

  /**
   * Update a calendar event
   */
  static updateEvent(
    id: Realm.BSON.ObjectId,
    updates: Partial<CalendarEventInput> & { syncedAt?: Date },
  ): CalendarEvent {
    const db = getDatabase();
    const event = db.objectForPrimaryKey<CalendarEvent>('CalendarEvent', id);

    if (!event) {
      throw new Error(`Calendar event with ID ${id} not found`);
    }

    // Validate temporal fields if provided
    if (
      updates.startTime &&
      (!(updates.startTime instanceof Date) ||
        isNaN(updates.startTime.getTime()))
    ) {
      throw new Error('startTime must be a valid Date');
    }
    if (
      updates.endTime &&
      (!(updates.endTime instanceof Date) || isNaN(updates.endTime.getTime()))
    ) {
      throw new Error('endTime must be a valid Date');
    }
    if (
      updates.startTime &&
      updates.endTime &&
      updates.endTime < updates.startTime
    ) {
      throw new Error('endTime must be after startTime');
    }

    // Check temporal consistency when updating single field
    const finalStartTime = updates.startTime ?? event.startTime;
    const finalEndTime = updates.endTime ?? event.endTime;
    if (finalEndTime < finalStartTime) {
      throw new Error('endTime must be after startTime');
    }

    db.write(() => {
      Object.assign(event, {
        ...updates,
        updatedAt: new Date(),
      });
    });

    return event;
  }

  /**
   * Delete a calendar event
   */
  static deleteEvent(id: Realm.BSON.ObjectId): void {
    const db = getDatabase();
    const event = db.objectForPrimaryKey<CalendarEvent>('CalendarEvent', id);

    if (!event) {
      throw new Error(`Calendar event with ID ${id} not found`);
    }

    db.write(() => {
      db.delete(event);
    });
  }

  /**
   * Delete all calendar events from a specific source
   */
  static deleteEventsBySource(source: 'google' | 'outlook' | 'icloud'): number {
    const db = getDatabase();
    const events = db
      .objects<CalendarEvent>('CalendarEvent')
      .filtered('source == $0', source);
    const count = events.length;

    db.write(() => {
      db.delete(events);
    });

    return count;
  }

  /**
   * Sync or update an event from external source
   * Creates new if doesn't exist, updates if it does
   */
  static syncEvent(
    externalId: string,
    source: 'google' | 'outlook' | 'icloud',
    eventData: Omit<CalendarEventInput, 'externalId' | 'source'>,
  ): CalendarEvent {
    const existingEvent = this.getEventByExternalId(externalId, source);

    if (existingEvent) {
      // Update existing event
      return this.updateEvent(existingEvent._id, {
        ...eventData,
        syncedAt: new Date(),
      });
    } else {
      // Create new event
      return this.createEvent({
        externalId,
        source,
        ...eventData,
      });
    }
  }

  /**
   * Get upcoming events (events starting after now)
   */
  static getUpcomingEvents(limit?: number): CalendarEvent[] {
    const db = getDatabase();
    const now = new Date();
    const events = db
      .objects<CalendarEvent>('CalendarEvent')
      .filtered('startTime > $0', now)
      .sorted('startTime', false);

    const result = Array.from(events);
    return limit ? result.slice(0, limit) : result;
  }

  /**
   * Get events for today
   */
  static getTodayEvents(): CalendarEvent[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return this.getEventsByDateRange(today, tomorrow);
  }
}
