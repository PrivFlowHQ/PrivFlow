import Realm from 'realm';
import { EmailService } from '../../services/EmailService';
import {
  initializeDatabase,
  clearDatabase,
  closeDatabase,
} from '../../database';

describe('EmailService extras', () => {
  beforeAll(async () => {
    await initializeDatabase();
  });
  afterAll(() => closeDatabase());
  beforeEach(() => clearDatabase());

  it('supports getById and getByExternalId', () => {
    const created = EmailService.createEmail({
      externalId: 'ex-1',
      source: 'gmail',
      subject: 'S',
      from: 'a@b.com',
      to: ['c@d.com'],
      timestamp: new Date(),
      isRead: false,
      isStarred: false,
      labels: [],
      hasAttachment: false,
      isSentByUser: false,
    });

    const byId = EmailService.getEmailById(created._id);
    expect(byId?._id.toString()).toBe(created._id.toString());

    const byExternal = EmailService.getEmailByExternalId('ex-1', 'gmail');
    expect(byExternal?._id.toString()).toBe(created._id.toString());

    expect(EmailService.getEmailByExternalId('missing', 'gmail')).toBeNull();
  });

  it('returns by source, received emails, snapshot, live alias and pages', () => {
    // seed
    for (let i = 0; i < 10; i++) {
      EmailService.createEmail({
        externalId: `ex-${i}`,
        source: i % 2 === 0 ? 'gmail' : 'outlook',
        subject: `S${i}`,
        from: 'a@b.com',
        to: ['c@d.com'],
        timestamp: new Date(Date.now() - i * 1000),
        isRead: i % 3 === 0,
        isStarred: false,
        labels: [],
        hasAttachment: false,
        isSentByUser: i % 4 === 0,
      });
    }

    expect(EmailService.getEmailsBySource('gmail').length).toBeGreaterThan(0);
    expect(EmailService.getReceivedEmails().every(e => !e.isSentByUser)).toBe(
      true,
    );
    expect(EmailService.getAllEmailsSnapshot().length).toBe(10);
    expect(EmailService.getAllEmailsLive().length).toBe(10);

    const page = EmailService.getEmailsPage({ offset: 2, limit: 3 });
    expect(page.length).toBe(3);
  });

  it('updateEmail validations and helpers', () => {
    const e = EmailService.createEmail({
      externalId: 'ex',
      source: 'gmail',
      subject: 'S',
      from: 'a@b.com',
      to: ['c@d.com'],
      timestamp: new Date(),
      isRead: false,
      isStarred: false,
      labels: [],
      hasAttachment: false,
      isSentByUser: false,
    });

    // markAsUnread
    EmailService.markAsRead(e._id);
    const unread = EmailService.markAsUnread(e._id);
    expect(unread.isRead).toBe(false);

    // invalid timestamp
    expect(() =>
      EmailService.updateEmail(e._id, {
        // force an invalid date while avoiding `any`
        timestamp: new Date('invalid') as unknown as Date,
      }),
    ).toThrow('timestamp must be a valid Date');

    // invalid to array
    expect(() =>
      EmailService.updateEmail(e._id, {
        to: [] as unknown as string[],
      }),
    ).toThrow('"to" must be a non-empty array');
  });

  it('deleteEmail and delete by source', () => {
    const e1 = EmailService.createEmail({
      externalId: 'ex',
      source: 'gmail',
      subject: 'S',
      from: 'a@b.com',
      to: ['c@d.com'],
      timestamp: new Date(),
      isRead: false,
      isStarred: false,
      labels: [],
      hasAttachment: false,
      isSentByUser: false,
    });

    EmailService.createEmail({
      externalId: 'ex2',
      source: 'outlook',
      subject: 'S',
      from: 'a@b.com',
      to: ['c@d.com'],
      timestamp: new Date(),
      isRead: false,
      isStarred: false,
      labels: [],
      hasAttachment: false,
      isSentByUser: false,
    });

    // delete by id
    EmailService.deleteEmail(e1._id);
    expect(EmailService.getEmailById(e1._id)).toBeNull();

    // delete by source
    const count = EmailService.deleteEmailsBySource('outlook');
    expect(count).toBe(1);

    // delete not found
    expect(() => EmailService.deleteEmail(new Realm.BSON.ObjectId())).toThrow(
      'not found',
    );
  });
});
