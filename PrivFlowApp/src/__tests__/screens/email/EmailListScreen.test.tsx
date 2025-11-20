import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { EmailListScreen } from '../../../screens/email/EmailListScreen';
import { EmailService } from '../../../services/EmailService';
import { ThemeProvider } from '../../../theme';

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
});
