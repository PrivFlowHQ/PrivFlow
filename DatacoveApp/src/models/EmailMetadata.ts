import Realm from 'realm';

/**
 * EmailMetadata - Represents metadata from emails (Gmail, Outlook)
 * 
 * IMPORTANT: We store only metadata (subject, sender, timestamp), NOT the full email body.
 * This minimizes privacy risk while still allowing us to identify communication patterns
 * (e.g., "You haven't responded to your boss's email from 3 days ago").
 */
export class EmailMetadata extends Realm.Object<EmailMetadata> {
  _id!: Realm.BSON.ObjectId; // Primary key
  externalId!: string; // ID from the email provider (Gmail message ID, etc.)
  source!: string; // 'gmail', 'outlook'
  threadId?: string; // ID of the email thread (for grouping conversations)
  subject!: string;
  from!: string; // Sender's email address
  to!: string[]; // Array of recipient email addresses
  cc?: string[]; // CC'd email addresses
  timestamp!: Date; // When the email was received/sent
  isRead!: boolean;
  isStarred!: boolean;
  labels?: string[]; // Labels/categories (Gmail labels, Outlook categories)
  hasAttachment!: boolean;
  isSentByUser!: boolean; // true if this is an email the user sent, false if received
  createdAt!: Date;
  syncedAt!: Date; // Last time we synced this email from the provider

  static schema: Realm.ObjectSchema = {
    name: 'EmailMetadata',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      externalId: 'string',
      source: 'string',
      threadId: 'string?',
      subject: 'string',
      from: 'string',
      to: 'string[]',
      cc: 'string[]',
      timestamp: 'date',
      isRead: 'bool',
      isStarred: 'bool',
      labels: 'string[]',
      hasAttachment: 'bool',
      isSentByUser: 'bool',
      createdAt: 'date',
      syncedAt: 'date',
    },
  };
}
