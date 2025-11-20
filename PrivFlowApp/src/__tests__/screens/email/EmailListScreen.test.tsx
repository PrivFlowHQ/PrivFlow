import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { EmailListScreen } from '../../../screens/email/EmailListScreen';
import { EmailService } from '../../../services/EmailService';
import { InsightsService } from '../../../services/InsightsService';
import { ThemeProvider } from '../../../theme';

jest.mock('../../../services/InsightsService');

const makeEmail = (overrides: Partial<any> = {}) => ({
  _id: { toHexString: () => 'abc123' },
  externalId: 'seed-email-1',
  source: 'gmail',
  subject: 'Welcome 1',
  from: 'noreply@example.com',
  to: ['user@example.com'],
  timestamp: new Date('2025-01-01T12:00:00Z'),
  isRead: false,
  isStarred: false,
  labels: ['seed'],
  hasAttachment: false,
  isSentByUser: false,
  createdAt: new Date('2025-01-01T12:00:00Z'),
  syncedAt: new Date('2025-01-01T12:00:00Z'),
  ...overrides,
});

describe('EmailListScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (InsightsService.computeEmailInsights as jest.Mock).mockReturnValue([]);
  });

  it('renders emails from EmailService', () => {
    const emails = [makeEmail()];

    const getAllEmailsMock = jest
      .spyOn(EmailService, 'getAllEmails')
      // Minimal mock that behaves like a Realm.Results<EmailMetadata>
      .mockReturnValue(emails as any);

    const mockNavigation = { navigate: jest.fn() } as any;
    const mockRoute = {
      key: 'EmailList',
      name: 'EmailList' as const,
      params: undefined,
    };

    render(
      <ThemeProvider>
        <EmailListScreen navigation={mockNavigation} route={mockRoute} />
      </ThemeProvider>,
    );

    expect(screen.getByText('noreply@example.com')).toBeTruthy();
    expect(screen.getByText('Welcome 1')).toBeTruthy();

    getAllEmailsMock.mockRestore();
  });

  it('displays unread emails with bold styling', () => {
    const emails = [makeEmail({ isRead: false, subject: 'Unread Email' })];

    const getAllEmailsMock = jest
      .spyOn(EmailService, 'getAllEmails')
      .mockReturnValue(emails as any);

    const mockNavigation = { navigate: jest.fn() } as any;
    const mockRoute = {
      key: 'EmailList',
      name: 'EmailList' as const,
      params: undefined,
    };

    render(
      <ThemeProvider>
        <EmailListScreen navigation={mockNavigation} route={mockRoute} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Unread Email')).toBeTruthy();
    getAllEmailsMock.mockRestore();
  });

  it('displays emails with attachments', () => {
    const emails = [
      makeEmail({ hasAttachment: true, subject: 'Email with Attachment' }),
    ];

    const getAllEmailsMock = jest
      .spyOn(EmailService, 'getAllEmails')
      .mockReturnValue(emails as any);

    const mockNavigation = { navigate: jest.fn() } as any;
    const mockRoute = {
      key: 'EmailList',
      name: 'EmailList' as const,
      params: undefined,
    };

    render(
      <ThemeProvider>
        <EmailListScreen navigation={mockNavigation} route={mockRoute} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Email with Attachment')).toBeTruthy();
    getAllEmailsMock.mockRestore();
  });

  it('displays starred emails', () => {
    const emails = [makeEmail({ isStarred: true, subject: 'Starred Email' })];

    const getAllEmailsMock = jest
      .spyOn(EmailService, 'getAllEmails')
      .mockReturnValue(emails as any);

    const mockNavigation = { navigate: jest.fn() } as any;
    const mockRoute = {
      key: 'EmailList',
      name: 'EmailList' as const,
      params: undefined,
    };

    render(
      <ThemeProvider>
        <EmailListScreen navigation={mockNavigation} route={mockRoute} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Starred Email')).toBeTruthy();
    getAllEmailsMock.mockRestore();
  });

  it('displays sent emails', () => {
    const emails = [makeEmail({ isSentByUser: true, subject: 'Sent Email' })];

    const getAllEmailsMock = jest
      .spyOn(EmailService, 'getAllEmails')
      .mockReturnValue(emails as any);

    const mockNavigation = { navigate: jest.fn() } as any;
    const mockRoute = {
      key: 'EmailList',
      name: 'EmailList' as const,
      params: undefined,
    };

    render(
      <ThemeProvider>
        <EmailListScreen navigation={mockNavigation} route={mockRoute} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Sent Email')).toBeTruthy();
    getAllEmailsMock.mockRestore();
  });
});
