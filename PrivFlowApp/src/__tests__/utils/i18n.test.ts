import { t } from '../../utils/i18n';

describe('i18n.t', () => {
  it('returns key when missing', () => {
    expect(t('missing.key')).toBe('missing.key');
  });

  it('performs variable substitution', () => {
    const out = t('biometric.failed.message', { remaining: 2 });
    expect(out).toContain('2');
  });

  it('handles missing vars gracefully', () => {
    const out = t('biometric.failed.message');
    expect(out).toContain('remaining');
  });

  it('preserves placeholder when variable is missing', () => {
    const out = t('biometric.failed.message', {});
    expect(out).toBe('Incorrect biometric. {remaining} attempt(s) remaining.');
  });

  it('preserves placeholder for missing variable, substitutes provided ones', () => {
    const out = t('biometric.failed.message', { other: 'value' });
    expect(out).toContain('{remaining}');
  });
});
