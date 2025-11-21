/**
 * Legal Document Utilities
 * Helper functions for accessing privacy policy, terms of service, and other legal documents
 */

import { Linking, Alert, Platform } from 'react-native';
import { LEGAL_URLS, LEGAL_CONTACT } from '../constants';

/**
 * Opens a URL in the device's default browser
 * @param url - The URL to open
 * @param fallbackMessage - Optional message to show if the URL cannot be opened
 */
const openURL = async (
  url: string,
  fallbackMessage?: string,
): Promise<void> => {
  try {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert(
        'Cannot Open Link',
        fallbackMessage ||
          `Unable to open this link: ${url}. Please visit GitHub to view the document.`,
        [{ text: 'OK' }],
      );
    }
  } catch (error) {
    console.error('Error opening URL:', error);
    Alert.alert(
      'Error',
      'An error occurred while trying to open the link. Please try again.',
      [{ text: 'OK' }],
    );
  }
};

/**
 * Opens the Privacy Policy in the device's default browser
 */
export const openPrivacyPolicy = async (): Promise<void> => {
  await openURL(
    LEGAL_URLS.privacyPolicy.web,
    'Please visit our GitHub repository to view the Privacy Policy.',
  );
};

/**
 * Opens the Terms of Service in the device's default browser
 */
export const openTermsOfService = async (): Promise<void> => {
  await openURL(
    LEGAL_URLS.termsOfService.web,
    'Please visit our GitHub repository to view the Terms of Service.',
  );
};

/**
 * Opens the Cookie Policy in the device's default browser
 */
export const openCookiePolicy = async (): Promise<void> => {
  await openURL(
    LEGAL_URLS.cookiePolicy.web,
    'Please visit our GitHub repository to view the Cookie Policy.',
  );
};

/**
 * Opens the Legal Documents overview in the device's default browser
 */
export const openLegalOverview = async (): Promise<void> => {
  await openURL(
    LEGAL_URLS.legalOverview.web,
    'Please visit our GitHub repository to view all legal documents.',
  );
};

/**
 * Opens an email client to contact privacy support
 */
export const contactPrivacySupport = async (): Promise<void> => {
  const subject = 'Privacy Inquiry - PrivFlow';
  const emailUrl = `mailto:${LEGAL_CONTACT.privacy}?subject=${encodeURIComponent(subject)}`;

  await openURL(
    emailUrl,
    `Please email us at ${LEGAL_CONTACT.privacy} for privacy inquiries.`,
  );
};

/**
 * Opens an email client to contact legal support
 */
export const contactLegalSupport = async (): Promise<void> => {
  const subject = 'Legal Inquiry - PrivFlow';
  const emailUrl = `mailto:${LEGAL_CONTACT.legal}?subject=${encodeURIComponent(subject)}`;

  await openURL(
    emailUrl,
    `Please email us at ${LEGAL_CONTACT.legal} for legal inquiries.`,
  );
};

/**
 * Shows a dialog with legal document options
 */
export const showLegalDocumentsDialog = (): void => {
  Alert.alert(
    'Legal Documents',
    'Select a document to view:',
    [
      {
        text: 'Privacy Policy',
        onPress: openPrivacyPolicy,
      },
      {
        text: 'Terms of Service',
        onPress: openTermsOfService,
      },
      {
        text: 'Cookie Policy',
        onPress: openCookiePolicy,
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ],
    { cancelable: true },
  );
};

/**
 * Shows data privacy information and actions
 */
export const showPrivacyInfo = (): void => {
  Alert.alert(
    'Your Privacy Matters',
    'PrivFlow stores all your personal data locally on your device using AES-256 encryption. We cannot access your data.\n\nKey Privacy Features:\n• Local-first storage\n• End-to-end encryption\n• No data selling\n• Full user control',
    [
      {
        text: 'View Privacy Policy',
        onPress: openPrivacyPolicy,
      },
      {
        text: 'Contact Privacy Team',
        onPress: contactPrivacySupport,
      },
      {
        text: 'Close',
        style: 'cancel',
      },
    ],
    { cancelable: true },
  );
};

/**
 * Gets the appropriate legal document URL based on the platform
 * @param documentType - Type of legal document
 * @param preferRaw - Whether to prefer raw markdown URL (for in-app rendering)
 */
export const getLegalDocumentUrl = (
  documentType: 'privacy' | 'terms' | 'cookies' | 'overview',
  preferRaw = false,
): string => {
  const urlKey = preferRaw ? 'raw' : 'web';

  switch (documentType) {
    case 'privacy':
      return LEGAL_URLS.privacyPolicy[urlKey];
    case 'terms':
      return LEGAL_URLS.termsOfService[urlKey];
    case 'cookies':
      return LEGAL_URLS.cookiePolicy[urlKey];
    case 'overview':
      return LEGAL_URLS.legalOverview[urlKey];
    default:
      return LEGAL_URLS.legalOverview[urlKey];
  }
};

/**
 * Platform-specific helper to determine if we're on iOS or Android
 */
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
