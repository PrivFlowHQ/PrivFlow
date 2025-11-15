/* eslint-disable prettier/prettier */
type Dict = Record<string, string>;

const en: Dict = {
  'biometric.error.title': 'Authentication Error',
  'biometric.error.message': 'An error occurred. Please try again.',
  'biometric.unavailable.title': 'Biometric Unavailable',
  // Group: availability
  'biometric.unavailable.message':
    'Biometric authentication is not available. Please check your device settings.',

  'biometric.failed.title': 'Authentication Failed',
  'biometric.failed.message':
    'Incorrect biometric. {remaining} attempt(s) remaining.',

  'biometric.locked.title': 'Account Locked',
  'biometric.locked.message':
    'Too many failed attempts. Your account has been locked for security. Please contact support to unlock.',
  ok: 'OK',
  cancel: 'Cancel',
  tryAgain: 'Try Again',
  contactSupport: 'Contact Support',
};

const current = en; // Placeholder for future locales

export function t(key: string, vars?: Record<string, string | number>): string {
  const template = current[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, k) => {
    // If variable is missing, keep the placeholder intact
    return vars[k] !== undefined ? String(vars[k]) : match;
  });
}

export default { t };
