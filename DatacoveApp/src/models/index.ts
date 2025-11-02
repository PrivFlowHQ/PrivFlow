/**
 * Datacove Models
 * 
 * This file exports all Realm schemas for easy import throughout the app.
 */

export { CalendarEvent } from './CalendarEvent';
export { Task } from './Task';
export { EmailMetadata } from './EmailMetadata';

// Export all schemas as an array for Realm configuration
import { CalendarEvent } from './CalendarEvent';
import { Task } from './Task';
import { EmailMetadata } from './EmailMetadata';

export const schemas = [
  CalendarEvent.schema,
  Task.schema,
  EmailMetadata.schema,
];
