import Realm from 'realm';
import { EmailMetadata } from '../models/EmailMetadata';
import { getDatabase } from '../database';
import logger from '../utils/logger';

/**
 * Input type for creating email metadata (plain object, not Realm.Object)
 */
type EmailMetadataInput = {
  externalId: string;
  source: 'gmail' | 'outlook';
  threadId?: string;
  subject: string;
  from: string;
  to: string[];
  cc?: string[];
  timestamp: Date;
  isRead: boolean;
  isStarred: boolean;
  labels: string[];
  hasAttachment: boolean;
  isSentByUser: boolean;
};

/**
 * Service class for Email Metadata CRUD operations
 * Note: We only store metadata, not email body content (privacy protection)
 */
export class EmailService {
  /**
   * Create a new email metadata entry
   */
  static createEmail(emailData: EmailMetadataInput): EmailMetadata {
    if (!emailData || typeof emailData !== 'object') {
      throw new Error('Invalid email metadata');
    }
    const { externalId, subject, from, to, timestamp } = emailData;
    if (!externalId || !subject || !from || !to || !timestamp) {
      throw new Error('Missing required fields for email metadata');
    }
    if (!(timestamp instanceof Date) || isNaN(timestamp.getTime())) {
      throw new Error('timestamp must be a valid Date');
    }
    if (!Array.isArray(to) || to.length === 0) {
      throw new Error('"to" must be a non-empty array');
    }
    const db = getDatabase();
    let createdEmail: EmailMetadata | null = null;

    db.write(() => {
      createdEmail = db.create<EmailMetadata>('EmailMetadata', {
        _id: new Realm.BSON.ObjectId(),
        ...emailData,
        createdAt: new Date(),
        syncedAt: new Date(),
      });
    });

    if (!createdEmail) {
      throw new Error('Failed to create email metadata');
    }

    return createdEmail;
  }

  /**
   * Get all email metadata
   */
  static getAllEmails(): Realm.Results<EmailMetadata> {
    const db = getDatabase();
    const results = db.objects<EmailMetadata>('EmailMetadata');
    logger.debug('EmailService.getAllEmails called', {
      count: results.length,
    });
    return results;
  }

  /** Live alias */
  static getAllEmailsLive(): Realm.Results<EmailMetadata> {
    return this.getAllEmails();
  }

  /** Snapshot array */
  static getAllEmailsSnapshot(): EmailMetadata[] {
    const db = getDatabase();
    return Array.from(db.objects<EmailMetadata>('EmailMetadata'));
  }

  /**
   * Get email metadata by ID
   */
  static getEmailById(id: Realm.BSON.ObjectId): EmailMetadata | null {
    const db = getDatabase();
    return db.objectForPrimaryKey<EmailMetadata>('EmailMetadata', id);
  }

  /**
   * Get email metadata by external ID
   */
  static getEmailByExternalId(
    externalId: string,
    source: string,
  ): EmailMetadata | null {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');
    const filtered = emails.filtered(
      'externalId == $0 AND source == $1',
      externalId,
      source,
    );

    return filtered.length > 0 ? filtered[0] : null;
  }

  /**
   * Get emails by source
   */
  static getEmailsBySource(source: 'gmail' | 'outlook'): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails.filtered('source == $0', source).map(email => email);
  }

  /**
   * Get unread emails
   */
  static getUnreadEmails(): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('isRead == false')
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Get starred emails
   */
  static getStarredEmails(): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('isStarred == true')
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Get emails by label
   */
  static getEmailsByLabel(label: string): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails.filtered('labels CONTAINS[c] $0', label).map(email => email);
  }

  /**
   * Get emails from a specific sender
   */
  static getEmailsFromSender(sender: string): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('from CONTAINS[c] $0', sender)
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Get emails by date range
   */
  static getEmailsByDateRange(startDate: Date, endDate: Date): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('timestamp >= $0 AND timestamp <= $1', startDate, endDate)
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Paginated snapshot retrieval for large lists
   */
  static getEmailsPage(params: {
    offset?: number;
    limit?: number;
  }): EmailMetadata[] {
    const { offset = 0, limit = 50 } = params;
    const db = getDatabase();
    const emails = db
      .objects<EmailMetadata>('EmailMetadata')
      .sorted('timestamp', true);
    return Array.from(emails).slice(offset, offset + limit);
  }

  /**
   * Get emails by thread
   */
  static getEmailsByThread(threadId: string): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('threadId == $0', threadId)
      .sorted('timestamp', false)
      .map(email => email);
  }

  /**
   * Get sent emails (emails sent by the user)
   */
  static getSentEmails(): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('isSentByUser == true')
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Get received emails (emails not sent by the user)
   */
  static getReceivedEmails(): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('isSentByUser == false')
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Get emails with attachments
   */
  static getEmailsWithAttachments(): EmailMetadata[] {
    const db = getDatabase();
    const emails = db.objects<EmailMetadata>('EmailMetadata');

    return emails
      .filtered('hasAttachment == true')
      .sorted('timestamp', true)
      .map(email => email);
  }

  /**
   * Update email metadata
   */
  static updateEmail(
    id: Realm.BSON.ObjectId,
    updates: Partial<EmailMetadataInput> & { syncedAt?: Date },
  ): EmailMetadata {
    const db = getDatabase();
    const email = db.objectForPrimaryKey<EmailMetadata>('EmailMetadata', id);

    if (!email) {
      throw new Error(`Email metadata with ID ${id} not found`);
    }

    if (
      updates.timestamp &&
      (!(updates.timestamp instanceof Date) ||
        isNaN(updates.timestamp.getTime()))
    ) {
      throw new Error('timestamp must be a valid Date');
    }
    if (updates.to && (!Array.isArray(updates.to) || updates.to.length === 0)) {
      throw new Error('"to" must be a non-empty array');
    }
    db.write(() => {
      Object.assign(email, updates);
    });

    return email;
  }

  /**
   * Mark email as read
   */
  static markAsRead(id: Realm.BSON.ObjectId): EmailMetadata {
    return this.updateEmail(id, { isRead: true });
  }

  /**
   * Mark email as unread
   */
  static markAsUnread(id: Realm.BSON.ObjectId): EmailMetadata {
    return this.updateEmail(id, { isRead: false });
  }

  /**
   * Toggle starred status
   */
  static toggleStar(id: Realm.BSON.ObjectId): EmailMetadata {
    const email = this.getEmailById(id);
    if (!email) {
      throw new Error(`Email metadata with ID ${id} not found`);
    }
    return this.updateEmail(id, { isStarred: !email.isStarred });
  }

  /**
   * Delete email metadata
   */
  static deleteEmail(id: Realm.BSON.ObjectId): void {
    const db = getDatabase();
    const email = db.objectForPrimaryKey<EmailMetadata>('EmailMetadata', id);

    if (!email) {
      throw new Error(`Email metadata with ID ${id} not found`);
    }

    db.write(() => {
      db.delete(email);
    });
  }

  /**
   * Delete all emails from a specific source
   */
  static deleteEmailsBySource(source: 'gmail' | 'outlook'): number {
    const db = getDatabase();
    const emails = db
      .objects<EmailMetadata>('EmailMetadata')
      .filtered('source == $0', source);
    const count = emails.length;

    db.write(() => {
      db.delete(emails);
    });

    return count;
  }

  /**
   * Sync or update email metadata from external source
   * Creates new if doesn't exist, updates if it does
   */
  static syncEmail(
    externalId: string,
    source: 'gmail' | 'outlook',
    emailData: Omit<EmailMetadataInput, 'externalId' | 'source'>,
  ): EmailMetadata {
    const existingEmail = this.getEmailByExternalId(externalId, source);

    if (existingEmail) {
      // Update existing email
      return this.updateEmail(existingEmail._id, {
        ...(emailData as Partial<EmailMetadataInput>),
        syncedAt: new Date(),
      });
    } else {
      // Create new email - provide defaults for required fields if not present
      return this.createEmail({
        externalId,
        source,
        ...emailData,
        labels: emailData.labels || [],
      });
    }
  }

  /**
   * Get recent emails (last N days)
   */
  static getRecentEmails(days: number = 7): EmailMetadata[] {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    const endDate = new Date();

    return this.getEmailsByDateRange(startDate, endDate);
  }
}
