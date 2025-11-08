/**
 * Legal Documents URLs
 * Links to Privacy Policy, Terms of Service, and Cookie Policy
 */

const GITHUB_ORG = 'PrivFlowHQ';
const GITHUB_REPO = 'PrivFlow';
const GITHUB_BRANCH = 'main';

const GITHUB_BASE_URL = `https://github.com/${GITHUB_ORG}/${GITHUB_REPO}/blob/${GITHUB_BRANCH}`;
const GITHUB_RAW_URL = `https://raw.githubusercontent.com/${GITHUB_ORG}/${GITHUB_REPO}/${GITHUB_BRANCH}`;

/**
 * Legal document URLs for in-app viewing and external linking
 */
export const LEGAL_URLS = {
  /**
   * Privacy Policy - Details how PrivFlow handles personal data
   * Emphasizes local-first architecture and user privacy
   */
  privacyPolicy: {
    // User-friendly GitHub web view (best for sharing)
    web: `${GITHUB_BASE_URL}/docs/legal/PRIVACY_POLICY.md`,
    // Raw markdown content (for in-app rendering)
    raw: `${GITHUB_RAW_URL}/docs/legal/PRIVACY_POLICY.md`,
  },

  /**
   * Terms of Service - Governs use of the PrivFlow application
   * Defines user rights, responsibilities, and limitations
   */
  termsOfService: {
    web: `${GITHUB_BASE_URL}/docs/legal/TERMS_OF_SERVICE.md`,
    raw: `${GITHUB_RAW_URL}/docs/legal/TERMS_OF_SERVICE.md`,
  },

  /**
   * Cookie Policy - Explains cookie usage (primarily for web)
   * Mobile app does not use cookies
   */
  cookiePolicy: {
    web: `${GITHUB_BASE_URL}/docs/legal/COOKIE_POLICY.md`,
    raw: `${GITHUB_RAW_URL}/docs/legal/COOKIE_POLICY.md`,
  },

  /**
   * Legal documents overview and summary
   */
  legalOverview: {
    web: `${GITHUB_BASE_URL}/docs/legal/README.md`,
    raw: `${GITHUB_RAW_URL}/docs/legal/README.md`,
  },
};

/**
 * Contact information for privacy and legal inquiries
 */
export const LEGAL_CONTACT = {
  privacy: 'privacy@privflow.com',
  legal: 'legal@privflow.com',
  support: 'support@privflow.com',
  dpo: 'dpo@privflow.com', // Data Protection Officer (GDPR)
};

/**
 * App Store submission URLs
 * Use these for Apple App Store and Google Play Store submissions
 */
export const APP_STORE_URLS = {
  privacyPolicy: LEGAL_URLS.privacyPolicy.web,
  termsOfService: LEGAL_URLS.termsOfService.web,
  supportUrl: `https://github.com/${GITHUB_ORG}/${GITHUB_REPO}/issues`,
};

/**
 * Legal document metadata
 */
export const LEGAL_METADATA = {
  effectiveDate: '2025-01-01',
  lastUpdated: '2025-01-01',
  version: '1.0.0',
};
