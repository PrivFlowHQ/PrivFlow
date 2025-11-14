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
});
