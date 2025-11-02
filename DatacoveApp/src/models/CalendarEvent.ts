import Realm from 'realm';

/**
 * CalendarEvent - Represents a calendar event from Google Calendar, Outlook, or iCloud
 * 
 * This schema stores calendar events locally for analysis by our AI Chief of Staff.
 * Only anonymized data from recent events is sent to the LLM for insights.
 */
export class CalendarEvent extends Realm.Object<CalendarEvent> {
  _id!: Realm.BSON.ObjectId; // Primary key
  externalId!: string; // ID from the source calendar provider (Google, Outlook, etc.)
  source!: string; // 'google', 'outlook', 'icloud'
  title!: string;
  description?: string;
  location?: string;
  startTime!: Date;
  endTime!: Date;
  isAllDay!: boolean;
  attendees?: string[]; // Array of email addresses
  organizer?: string; // Email address of the organizer
  status!: string; // 'confirmed', 'tentative', 'cancelled'
  createdAt!: Date;
  updatedAt!: Date;
  syncedAt!: Date; // Last time we synced this event from the provider

  static schema: Realm.ObjectSchema = {
    name: 'CalendarEvent',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      externalId: 'string',
      source: 'string',
      title: 'string',
      description: 'string?',
      location: 'string?',
      startTime: 'date',
      endTime: 'date',
      isAllDay: 'bool',
      attendees: 'string[]',
      organizer: 'string?',
      status: 'string',
      createdAt: 'date',
      updatedAt: 'date',
      syncedAt: 'date',
    },
  };
}
