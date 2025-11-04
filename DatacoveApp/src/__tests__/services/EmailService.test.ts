import Realm from 'realm';
import { EmailService } from '../../services/EmailService';
import {
  initializeDatabase,
  closeDatabase,
  clearDatabase,
} from '../../database';

describe('EmailService', () => {
  beforeAll(async () => {
    await initializeDatabase();
  });

  afterAll(() => {
    closeDatabase();
  });

  beforeEach(() => {
    clearDatabase();
  });

  describe('createEmail', () => {
    it('should create email metadata successfully', () => {
      const emailData = {
        externalId: 'gmail-msg-123',
        source: 'gmail' as const,
        threadId: 'thread-456',
        subject: 'Project Update',
        from: 'john@example.com',
        to: ['me@example.com'],
        cc: ['team@example.com'],
        timestamp: new Date('2025-11-02T09:30:00'),
        isRead: false,
        isStarred: false,
        labels: ['inbox', 'important'],
        hasAttachment: true,
        isSentByUser: false,
      };

      const email = EmailService.createEmail(emailData);

      expect(email).toBeDefined();
      expect(email._id).toBeInstanceOf(Realm.BSON.ObjectId);
      expect(email.subject).toBe('Project Update');
      expect(email.from).toBe('john@example.com');
      expect(email.to).toHaveLength(1);
      expect(email.labels).toHaveLength(2);
      expect(email.hasAttachment).toBe(true);
    });
  });

  describe('getAllEmails', () => {
    it('should return all email metadata', () => {
      EmailService.createEmail({
        externalId: 'email-1',
        source: 'gmail',
        subject: 'Email 1',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'email-2',
        source: 'outlook',
        subject: 'Email 2',
        from: 'another@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const emails = EmailService.getAllEmails();
      expect(emails.length).toBe(2);
    });
  });

  describe('getUnreadEmails', () => {
    it('should return only unread emails', () => {
      EmailService.createEmail({
        externalId: 'unread',
        source: 'gmail',
        subject: 'Unread Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'read',
        source: 'gmail',
        subject: 'Read Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: true,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const unread = EmailService.getUnreadEmails();
      expect(unread.length).toBe(1);
      expect(unread[0].subject).toBe('Unread Email');
    });
  });

  describe('getStarredEmails', () => {
    it('should return only starred emails', () => {
      EmailService.createEmail({
        externalId: 'starred',
        source: 'gmail',
        subject: 'Starred Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: true,
        isStarred: true,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'not-starred',
        source: 'gmail',
        subject: 'Regular Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: true,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const starred = EmailService.getStarredEmails();
      expect(starred.length).toBe(1);
      expect(starred[0].subject).toBe('Starred Email');
    });
  });

  describe('getEmailsByLabel', () => {
    it('should return emails with specific label', () => {
      EmailService.createEmail({
        externalId: 'important',
        source: 'gmail',
        subject: 'Important Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: ['important', 'inbox'],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'regular',
        source: 'gmail',
        subject: 'Regular Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: ['inbox'],
        hasAttachment: false,
        isSentByUser: false,
      });

      const important = EmailService.getEmailsByLabel('important');
      expect(important.length).toBe(1);
      expect(important[0].subject).toBe('Important Email');
    });
  });

  describe('getEmailsFromSender', () => {
    it('should return emails from specific sender', () => {
      EmailService.createEmail({
        externalId: 'from-boss',
        source: 'gmail',
        subject: 'From Boss',
        from: 'boss@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'from-colleague',
        source: 'gmail',
        subject: 'From Colleague',
        from: 'colleague@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const fromBoss = EmailService.getEmailsFromSender('boss@example.com');
      expect(fromBoss.length).toBe(1);
      expect(fromBoss[0].subject).toBe('From Boss');
    });
  });

  describe('getEmailsByDateRange', () => {
    it('should return emails within date range', () => {
      const nov1 = new Date('2025-11-01T10:00:00');
      const nov2 = new Date('2025-11-02T10:00:00');
      const nov3 = new Date('2025-11-03T10:00:00');

      EmailService.createEmail({
        externalId: 'email-nov1',
        source: 'gmail',
        subject: 'Nov 1 Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: nov1,
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'email-nov2',
        source: 'gmail',
        subject: 'Nov 2 Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: nov2,
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'email-nov3',
        source: 'gmail',
        subject: 'Nov 3 Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: nov3,
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const emails = EmailService.getEmailsByDateRange(
        new Date('2025-11-01T00:00:00'),
        new Date('2025-11-02T23:59:59'),
      );

      expect(emails.length).toBe(2);
    });
  });

  describe('getEmailsByThread', () => {
    it('should return emails in specific thread', () => {
      EmailService.createEmail({
        externalId: 'thread1-msg1',
        source: 'gmail',
        subject: 'Re: Project Discussion',
        from: 'sender@example.com',
        to: ['me@example.com'],
        threadId: 'thread-1',
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'thread1-msg2',
        source: 'gmail',
        subject: 'Re: Project Discussion',
        from: 'me@example.com',
        to: ['sender@example.com'],
        threadId: 'thread-1',
        timestamp: new Date(),
        isRead: true,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: true,
      });

      EmailService.createEmail({
        externalId: 'thread2-msg1',
        source: 'gmail',
        subject: 'Different Thread',
        from: 'other@example.com',
        to: ['me@example.com'],
        threadId: 'thread-2',
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const thread1 = EmailService.getEmailsByThread('thread-1');
      expect(thread1.length).toBe(2);
    });
  });

  describe('getSentEmails', () => {
    it('should return only sent emails', () => {
      EmailService.createEmail({
        externalId: 'sent',
        source: 'gmail',
        subject: 'Sent Email',
        from: 'me@example.com',
        to: ['recipient@example.com'],
        timestamp: new Date(),
        isRead: true,
        isStarred: false,
        labels: ['sent'],
        hasAttachment: false,
        isSentByUser: true,
      });

      EmailService.createEmail({
        externalId: 'received',
        source: 'gmail',
        subject: 'Received Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: ['inbox'],
        hasAttachment: false,
        isSentByUser: false,
      });

      const sent = EmailService.getSentEmails();
      expect(sent.length).toBe(1);
      expect(sent[0].subject).toBe('Sent Email');
    });
  });

  describe('getEmailsWithAttachments', () => {
    it('should return only emails with attachments', () => {
      EmailService.createEmail({
        externalId: 'with-attachment',
        source: 'gmail',
        subject: 'Email with Attachment',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: true,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'no-attachment',
        source: 'gmail',
        subject: 'Email without Attachment',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const withAttachments = EmailService.getEmailsWithAttachments();
      expect(withAttachments.length).toBe(1);
      expect(withAttachments[0].subject).toBe('Email with Attachment');
    });
  });

  describe('markAsRead', () => {
    it('should mark email as read', () => {
      const email = EmailService.createEmail({
        externalId: 'mark-read',
        source: 'gmail',
        subject: 'Unread Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const marked = EmailService.markAsRead(email._id);
      expect(marked.isRead).toBe(true);
    });
  });

  describe('toggleStar', () => {
    it('should toggle starred status', () => {
      const email = EmailService.createEmail({
        externalId: 'toggle-star',
        source: 'gmail',
        subject: 'Email to Star',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const starred = EmailService.toggleStar(email._id);
      expect(starred.isStarred).toBe(true);

      const unstarred = EmailService.toggleStar(email._id);
      expect(unstarred.isStarred).toBe(false);
    });
  });

  describe('syncEmail', () => {
    it('should create new email if not exists', () => {
      const synced = EmailService.syncEmail('sync-123', 'gmail', {
        subject: 'Synced Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      expect(synced.externalId).toBe('sync-123');
      expect(synced.subject).toBe('Synced Email');
    });

    it('should update existing email if already exists', () => {
      EmailService.syncEmail('sync-456', 'gmail', {
        subject: 'Original',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const updated = EmailService.syncEmail('sync-456', 'gmail', {
        subject: 'Updated',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: new Date(),
        isRead: true,
        isStarred: true,
        labels: ['important'],
        hasAttachment: false,
        isSentByUser: false,
      });

      expect(updated.subject).toBe('Updated');
      expect(updated.isRead).toBe(true);

      const allEmails = EmailService.getAllEmails();
      expect(allEmails.length).toBe(1);
    });
  });

  describe('getRecentEmails', () => {
    it('should return emails from last N days', () => {
      const fiveDaysAgo = new Date();
      fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

      const tenDaysAgo = new Date();
      tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

      EmailService.createEmail({
        externalId: 'recent',
        source: 'gmail',
        subject: 'Recent Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: fiveDaysAgo,
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      EmailService.createEmail({
        externalId: 'old',
        source: 'gmail',
        subject: 'Old Email',
        from: 'sender@example.com',
        to: ['me@example.com'],
        timestamp: tenDaysAgo,
        isRead: false,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: false,
      });

      const recent = EmailService.getRecentEmails(7);
      expect(recent.length).toBe(1);
      expect(recent[0].subject).toBe('Recent Email');
    });
  });
});
