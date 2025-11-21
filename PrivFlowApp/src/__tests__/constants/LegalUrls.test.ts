/**
 * Legal URLs Constants Tests
 */

import {
  LEGAL_URLS,
  LEGAL_CONTACT,
  APP_STORE_URLS,
  LEGAL_METADATA,
} from '../../constants/LegalUrls';

describe('Legal URLs Constants', () => {
  describe('LEGAL_URLS', () => {
    it('should have privacy policy URLs', () => {
      expect(LEGAL_URLS.privacyPolicy).toBeDefined();
      expect(LEGAL_URLS.privacyPolicy.web).toContain('github.com');
      expect(LEGAL_URLS.privacyPolicy.web).toContain('PRIVACY_POLICY.md');
      expect(LEGAL_URLS.privacyPolicy.raw).toContain(
        'raw.githubusercontent.com',
      );
      expect(LEGAL_URLS.privacyPolicy.raw).toContain('PRIVACY_POLICY.md');
    });

    it('should have terms of service URLs', () => {
      expect(LEGAL_URLS.termsOfService).toBeDefined();
      expect(LEGAL_URLS.termsOfService.web).toContain('github.com');
      expect(LEGAL_URLS.termsOfService.web).toContain('TERMS_OF_SERVICE.md');
      expect(LEGAL_URLS.termsOfService.raw).toContain(
        'raw.githubusercontent.com',
      );
      expect(LEGAL_URLS.termsOfService.raw).toContain('TERMS_OF_SERVICE.md');
    });

    it('should have cookie policy URLs', () => {
      expect(LEGAL_URLS.cookiePolicy).toBeDefined();
      expect(LEGAL_URLS.cookiePolicy.web).toContain('github.com');
      expect(LEGAL_URLS.cookiePolicy.web).toContain('COOKIE_POLICY.md');
      expect(LEGAL_URLS.cookiePolicy.raw).toContain(
        'raw.githubusercontent.com',
      );
      expect(LEGAL_URLS.cookiePolicy.raw).toContain('COOKIE_POLICY.md');
    });

    it('should have legal overview URLs', () => {
      expect(LEGAL_URLS.legalOverview).toBeDefined();
      expect(LEGAL_URLS.legalOverview.web).toContain('github.com');
      expect(LEGAL_URLS.legalOverview.web).toContain('docs/legal/README.md');
      expect(LEGAL_URLS.legalOverview.raw).toContain(
        'raw.githubusercontent.com',
      );
      expect(LEGAL_URLS.legalOverview.raw).toContain('docs/legal/README.md');
    });

    it('should point to the correct GitHub organization and repository', () => {
      expect(LEGAL_URLS.privacyPolicy.web).toContain('PrivFlowHQ/PrivFlow');
      expect(LEGAL_URLS.privacyPolicy.raw).toContain('PrivFlowHQ/PrivFlow');
    });

    it('should use the main branch', () => {
      expect(LEGAL_URLS.privacyPolicy.web).toContain('/main/');
      expect(LEGAL_URLS.privacyPolicy.raw).toContain('/main/');
    });

    it('should have consistent URL structure across all documents', () => {
      const allUrls = [
        LEGAL_URLS.privacyPolicy.web,
        LEGAL_URLS.privacyPolicy.raw,
        LEGAL_URLS.termsOfService.web,
        LEGAL_URLS.termsOfService.raw,
        LEGAL_URLS.cookiePolicy.web,
        LEGAL_URLS.cookiePolicy.raw,
        LEGAL_URLS.legalOverview.web,
        LEGAL_URLS.legalOverview.raw,
      ];

      allUrls.forEach(url => {
        expect(url).toContain('PrivFlowHQ/PrivFlow');
        expect(typeof url).toBe('string');
        expect(url.length).toBeGreaterThan(0);
      });
    });
  });

  describe('LEGAL_CONTACT', () => {
    it('should have privacy contact email', () => {
      expect(LEGAL_CONTACT.privacy).toBe('privacy@privflow.com');
    });

    it('should have legal contact email', () => {
      expect(LEGAL_CONTACT.legal).toBe('legal@privflow.com');
    });

    it('should have support contact email', () => {
      expect(LEGAL_CONTACT.support).toBe('support@privflow.com');
    });

    it('should have DPO contact email', () => {
      expect(LEGAL_CONTACT.dpo).toBe('dpo@privflow.com');
    });

    it('should have valid email format for all contacts', () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      expect(LEGAL_CONTACT.privacy).toMatch(emailRegex);
      expect(LEGAL_CONTACT.legal).toMatch(emailRegex);
      expect(LEGAL_CONTACT.support).toMatch(emailRegex);
      expect(LEGAL_CONTACT.dpo).toMatch(emailRegex);
    });
  });

  describe('APP_STORE_URLS', () => {
    it('should have privacy policy URL for app stores', () => {
      expect(APP_STORE_URLS.privacyPolicy).toBe(LEGAL_URLS.privacyPolicy.web);
      expect(APP_STORE_URLS.privacyPolicy).toContain('github.com');
    });

    it('should have terms of service URL for app stores', () => {
      expect(APP_STORE_URLS.termsOfService).toBe(LEGAL_URLS.termsOfService.web);
      expect(APP_STORE_URLS.termsOfService).toContain('github.com');
    });

    it('should have support URL', () => {
      expect(APP_STORE_URLS.supportUrl).toContain('github.com');
      expect(APP_STORE_URLS.supportUrl).toContain('PrivFlowHQ/PrivFlow');
      expect(APP_STORE_URLS.supportUrl).toContain('issues');
    });

    it('should use web URLs for app store submissions', () => {
      // App stores need web-accessible URLs, not raw content URLs
      expect(APP_STORE_URLS.privacyPolicy).not.toContain(
        'raw.githubusercontent.com',
      );
      expect(APP_STORE_URLS.termsOfService).not.toContain(
        'raw.githubusercontent.com',
      );
    });
  });

  describe('LEGAL_METADATA', () => {
    it('should have effective date', () => {
      expect(LEGAL_METADATA.effectiveDate).toBe('2025-01-01');
    });

    it('should have last updated date', () => {
      expect(LEGAL_METADATA.lastUpdated).toBe('2025-01-01');
    });

    it('should have version', () => {
      expect(LEGAL_METADATA.version).toBe('1.0.0');
    });

    it('should have valid date format (YYYY-MM-DD)', () => {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

      expect(LEGAL_METADATA.effectiveDate).toMatch(dateRegex);
      expect(LEGAL_METADATA.lastUpdated).toMatch(dateRegex);
    });

    it('should have valid semantic version format', () => {
      const versionRegex = /^\d+\.\d+\.\d+$/;
      expect(LEGAL_METADATA.version).toMatch(versionRegex);
    });
  });

  describe('URL Accessibility', () => {
    it('should have URLs that are properly encoded', () => {
      const allWebUrls = [
        LEGAL_URLS.privacyPolicy.web,
        LEGAL_URLS.termsOfService.web,
        LEGAL_URLS.cookiePolicy.web,
        LEGAL_URLS.legalOverview.web,
      ];

      allWebUrls.forEach(url => {
        // URLs should not contain spaces
        expect(url).not.toContain(' ');
        // URLs should be valid
        expect(() => new URL(url)).not.toThrow();
      });
    });

    it('should have raw URLs that are properly formatted', () => {
      const allRawUrls = [
        LEGAL_URLS.privacyPolicy.raw,
        LEGAL_URLS.termsOfService.raw,
        LEGAL_URLS.cookiePolicy.raw,
        LEGAL_URLS.legalOverview.raw,
      ];

      allRawUrls.forEach(url => {
        expect(url).toContain('raw.githubusercontent.com');
        expect(() => new URL(url)).not.toThrow();
      });
    });
  });
});
