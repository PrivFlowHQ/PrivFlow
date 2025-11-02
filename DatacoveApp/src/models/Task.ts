import Realm from 'realm';

/**
 * Task - Represents a task from Todoist, Notion, Apple Reminders, or other task apps
 * 
 * This schema stores tasks locally for cross-referencing with calendar events
 * and email activity to identify commitments that aren't being met.
 */
export class Task extends Realm.Object<Task> {
  _id!: Realm.BSON.ObjectId; // Primary key
  externalId!: string; // ID from the source task provider
  source!: string; // 'todoist', 'notion', 'apple_reminders', etc.
  title!: string;
  description?: string;
  dueDate?: Date;
  priority!: number; // 1 (highest) to 4 (lowest), standardized across sources
  isCompleted!: boolean;
  completedAt?: Date;
  tags?: string[]; // Labels/tags from the source app
  projectId?: string; // ID of the parent project (if applicable)
  projectName?: string; // Name of the parent project
  createdAt!: Date;
  updatedAt!: Date;
  syncedAt!: Date; // Last time we synced this task from the provider

  static schema: Realm.ObjectSchema = {
    name: 'Task',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      externalId: 'string',
      source: 'string',
      title: 'string',
      description: 'string?',
      dueDate: 'date?',
      priority: 'int',
      isCompleted: 'bool',
      completedAt: 'date?',
      tags: 'string[]',
      projectId: 'string?',
      projectName: 'string?',
      createdAt: 'date',
      updatedAt: 'date',
      syncedAt: 'date',
    },
  };
}
