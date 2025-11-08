/**
 * Legal Documents Utility Tests
 */

import { Linking, Alert } from 'react-native';
import {
  openPrivacyPolicy,
  openTermsOfService,
  openCookiePolicy,
  openLegalOverview,
  contactPrivacySupport,
  contactLegalSupport,
  showLegalDocumentsDialog,
  showPrivacyInfo,
  getLegalDocumentUrl,
  isIOS,
  isAndroid,
} from '../../utils/legalDocuments';
import { LEGAL_URLS, LEGAL_CONTACT } from '../../constants/LegalUrls';

// Mock React Native modules
jest.mock('react-native', () => ({
  Linking: {
    canOpenURL: jest.fn(),
    openURL: jest.fn(),
  },
  Alert: {
    alert: jest.fn(),
  },
  Platform: {
    OS: 'ios',
  },
}));

describe('Legal Documents Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('openPrivacyPolicy', () => {
    it('should open privacy policy URL when supported', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);
      (Linking.openURL as jest.Mock).mockResolvedValue(undefined);

      await openPrivacyPolicy();

      expect(Linking.canOpenURL).toHaveBeenCalledWith(
        LEGAL_URLS.privacyPolicy.web,
      );
      expect(Linking.openURL).toHaveBeenCalledWith(
        LEGAL_URLS.privacyPolicy.web,
      );
      expect(Alert.alert).not.toHaveBeenCalled();
    });

    it('should show alert when URL is not supported', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(false);

      await openPrivacyPolicy();

      expect(Linking.canOpenURL).toHaveBeenCalledWith(
        LEGAL_URLS.privacyPolicy.web,
      );
      expect(Linking.openURL).not.toHaveBeenCalled();
      expect(Alert.alert).toHaveBeenCalledWith(
        'Cannot Open Link',
        expect.stringContaining('Privacy Policy'),
        expect.any(Array),
      );
    });

    it('should handle errors gracefully', async () => {
      (Linking.canOpenURL as jest.Mock).mockRejectedValue(
        new Error('Network error'),
      );

      await openPrivacyPolicy();

      expect(Alert.alert).toHaveBeenCalledWith(
        'Error',
        expect.stringContaining('error occurred'),
        expect.any(Array),
      );
    });
  });

  describe('openTermsOfService', () => {
    it('should open terms of service URL', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);
      (Linking.openURL as jest.Mock).mockResolvedValue(undefined);

      await openTermsOfService();

      expect(Linking.openURL).toHaveBeenCalledWith(
        LEGAL_URLS.termsOfService.web,
      );
    });
  });

  describe('openCookiePolicy', () => {
    it('should open cookie policy URL', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);
      (Linking.openURL as jest.Mock).mockResolvedValue(undefined);

      await openCookiePolicy();

      expect(Linking.openURL).toHaveBeenCalledWith(LEGAL_URLS.cookiePolicy.web);
    });
  });

  describe('openLegalOverview', () => {
    it('should open legal overview URL', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);
      (Linking.openURL as jest.Mock).mockResolvedValue(undefined);

      await openLegalOverview();

      expect(Linking.openURL).toHaveBeenCalledWith(
        LEGAL_URLS.legalOverview.web,
      );
    });
  });

  describe('contactPrivacySupport', () => {
    it('should open email client with privacy support address', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);
      (Linking.openURL as jest.Mock).mockResolvedValue(undefined);

      await contactPrivacySupport();

      expect(Linking.openURL).toHaveBeenCalledWith(
        expect.stringContaining(`mailto:${LEGAL_CONTACT.privacy}`),
      );
      expect(Linking.openURL).toHaveBeenCalledWith(
        expect.stringContaining('Privacy%20Inquiry'),
      );
    });
  });

  describe('contactLegalSupport', () => {
    it('should open email client with legal support address', async () => {
      (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);
      (Linking.openURL as jest.Mock).mockResolvedValue(undefined);

      await contactLegalSupport();

      expect(Linking.openURL).toHaveBeenCalledWith(
        expect.stringContaining(`mailto:${LEGAL_CONTACT.legal}`),
      );
      expect(Linking.openURL).toHaveBeenCalledWith(
        expect.stringContaining('Legal%20Inquiry'),
      );
    });
  });

  describe('showLegalDocumentsDialog', () => {
    it('should show alert with legal document options', () => {
      showLegalDocumentsDialog();

      expect(Alert.alert).toHaveBeenCalledWith(
        'Legal Documents',
        expect.stringContaining('Select a document'),
        expect.arrayContaining([
          expect.objectContaining({ text: 'Privacy Policy' }),
          expect.objectContaining({ text: 'Terms of Service' }),
          expect.objectContaining({ text: 'Cookie Policy' }),
          expect.objectContaining({ text: 'Cancel', style: 'cancel' }),
        ]),
        expect.objectContaining({ cancelable: true }),
      );
    });
  });

  describe('showPrivacyInfo', () => {
    it('should show privacy information alert', () => {
      showPrivacyInfo();

      expect(Alert.alert).toHaveBeenCalledWith(
        'Your Privacy Matters',
        expect.stringContaining('AES-256 encryption'),
        expect.arrayContaining([
          expect.objectContaining({ text: 'View Privacy Policy' }),
          expect.objectContaining({ text: 'Contact Privacy Team' }),
          expect.objectContaining({ text: 'Close', style: 'cancel' }),
        ]),
        expect.objectContaining({ cancelable: true }),
      );
    });

    it('should include key privacy features in message', () => {
      showPrivacyInfo();

      const alertCall = (Alert.alert as jest.Mock).mock.calls[0];
      const message = alertCall[1];

      expect(message).toContain('Local-first storage');
      expect(message).toContain('End-to-end encryption');
      expect(message).toContain('No data selling');
      expect(message).toContain('Full user control');
    });
  });

  describe('getLegalDocumentUrl', () => {
    it('should return web URL for privacy policy by default', () => {
      const url = getLegalDocumentUrl('privacy');
      expect(url).toBe(LEGAL_URLS.privacyPolicy.web);
    });

    it('should return raw URL for privacy policy when preferRaw is true', () => {
      const url = getLegalDocumentUrl('privacy', true);
      expect(url).toBe(LEGAL_URLS.privacyPolicy.raw);
    });

    it('should return web URL for terms of service', () => {
      const url = getLegalDocumentUrl('terms');
      expect(url).toBe(LEGAL_URLS.termsOfService.web);
    });

    it('should return raw URL for terms of service when preferRaw is true', () => {
      const url = getLegalDocumentUrl('terms', true);
      expect(url).toBe(LEGAL_URLS.termsOfService.raw);
    });

    it('should return web URL for cookie policy', () => {
      const url = getLegalDocumentUrl('cookies');
      expect(url).toBe(LEGAL_URLS.cookiePolicy.web);
    });

    it('should return web URL for legal overview', () => {
      const url = getLegalDocumentUrl('overview');
      expect(url).toBe(LEGAL_URLS.legalOverview.web);
    });

    it('should default to legal overview for unknown document type', () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const url = getLegalDocumentUrl('unknown' as any);
      expect(url).toBe(LEGAL_URLS.legalOverview.web);
    });
  });

  describe('Platform Detection', () => {
    it('should correctly identify iOS platform', () => {
      expect(isIOS).toBe(true);
      expect(isAndroid).toBe(false);
    });
  });
});
