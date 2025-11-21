# Legal Documents

This directory contains PrivFlow's legal documentation, including our Privacy Policy, Terms of Service, and Cookie Policy.

## Available Documents

### [Privacy Policy](./PRIVACY_POLICY.md)

**Last Updated:** January 1, 2025

Our Privacy Policy explains how PrivFlow handles your personal information and data. Key highlights:

- **Local-First Architecture:** All your personal data stays on your device
- **AES-256 Encryption:** Industry-standard encryption protects your data
- **No Data Collection:** We cannot access your calendar, emails, or tasks
- **No Data Selling:** We will never sell your data
- **GDPR & CCPA Compliant:** Full compliance with EU and California privacy laws
- **User Control:** Export or delete your data anytime

**Read the full policy:** [PRIVACY_POLICY.md](./PRIVACY_POLICY.md)

---

### [Terms of Service](./TERMS_OF_SERVICE.md)

**Last Updated:** January 1, 2025

Our Terms of Service govern your use of the PrivFlow mobile application. Key sections:

- **Service Description:** Understanding what PrivFlow provides
- **User Rights:** Your license to use the app
- **Responsibilities:** What we expect from users
- **Privacy Protection:** Reference to our privacy commitments
- **Disclaimers:** Important legal limitations and liabilities
- **Dispute Resolution:** How conflicts are resolved

**Read the full terms:** [TERMS_OF_SERVICE.md](./TERMS_OF_SERVICE.md)

---

### [Cookie Policy](./COOKIE_POLICY.md)

**Last Updated:** January 1, 2025

Our Cookie Policy explains how PrivFlow uses cookies and similar tracking technologies. Key points:

- **Mobile App:** The PrivFlow app does NOT use cookies
- **Website:** Minimal cookie use for essential functions (if/when website launches)
- **No Tracking:** We do not use cookies for advertising or cross-site tracking
- **Your Control:** Full control over cookie preferences

**Read the full policy:** [COOKIE_POLICY.md](./COOKIE_POLICY.md)

---

## For Users

### Accessing These Documents

You can access these legal documents:

1. **In the App:** Navigate to Settings > Legal > Privacy Policy / Terms of Service
2. **On GitHub:** Visit our repository at [github.com/PrivFlowHQ/PrivFlow](https://github.com/PrivFlowHQ/PrivFlow)
3. **On the Web:** Visit [privflow.com/legal](https://privflow.com/legal) (when available)

### Questions or Concerns?

If you have questions about these legal documents:

- **Privacy Questions:** privacy@privflow.com
- **Legal Questions:** legal@privflow.com
- **General Support:** support@privflow.com

---

## For Developers

### App Store Submission

These documents satisfy requirements for:

- **Apple App Store:** Privacy policy and terms of service links required
- **Google Play Store:** Privacy policy URL required
- **GDPR Compliance:** Required for EU distribution
- **CCPA Compliance:** Required for California users

### Linking to Legal Documents

#### In-App Links

To link to these documents from within the app, use the GitHub raw content URLs:

```javascript
const PRIVACY_POLICY_URL = 'https://raw.githubusercontent.com/PrivFlowHQ/PrivFlow/main/docs/legal/PRIVACY_POLICY.md';
const TERMS_OF_SERVICE_URL = 'https://raw.githubusercontent.com/PrivFlowHQ/PrivFlow/main/docs/legal/TERMS_OF_SERVICE.md';
const COOKIE_POLICY_URL = 'https://raw.githubusercontent.com/PrivFlowHQ/PrivFlow/main/docs/legal/COOKIE_POLICY.md';
```

Or use GitHub Pages (if configured):

```javascript
const PRIVACY_POLICY_URL = 'https://privflowhq.github.io/PrivFlow/legal/PRIVACY_POLICY.html';
```

#### App Store Submission URLs

For app store submissions, provide these URLs:

- **Privacy Policy:** `https://github.com/PrivFlowHQ/PrivFlow/blob/main/docs/legal/PRIVACY_POLICY.md`
- **Terms of Service:** `https://github.com/PrivFlowHQ/PrivFlow/blob/main/docs/legal/TERMS_OF_SERVICE.md`

---

## Legal Review

### Current Status

These documents were drafted based on:

- PrivFlow's local-first, privacy-focused architecture
- Industry best practices for mobile app privacy policies
- GDPR and CCPA compliance requirements
- App store submission guidelines

### Recommended Next Steps

While these documents provide a strong foundation, we recommend:

1. **Legal Review:** Have an attorney review these documents before app store submission
2. **Jurisdiction-Specific Updates:** Adjust governing law and dispute resolution sections based on your jurisdiction
3. **Contact Information:** Replace placeholder email addresses with actual contact emails
4. **Regular Updates:** Review and update policies as features evolve

### Notes for Legal Review

Items to confirm with legal counsel:

- Governing law jurisdiction (currently placeholder)
- Arbitration provisions (if applicable in your jurisdiction)
- Class action waiver (validity varies by jurisdiction)
- Specific liability limitations (some jurisdictions have restrictions)
- Export compliance statements
- Age verification for users under 18

---

## Updating Legal Documents

### Process

1. **Make Changes:** Edit the relevant markdown file
2. **Update Date:** Change the "Last Updated" date at the top of the document
3. **Document Changes:** Note what changed in the commit message
4. **Notify Users:** If changes are material, notify users through the app
5. **Grace Period:** Give users time to review changes before they take effect

### Versioning

Consider keeping previous versions of legal documents:

```
docs/legal/archive/
  - PRIVACY_POLICY_2024-01-01.md
  - PRIVACY_POLICY_2025-01-01.md (current)
```

---

## Compliance Checklist

- [x] Privacy Policy created
- [x] Terms of Service created
- [x] Cookie Policy created
- [x] GDPR compliance sections included
- [x] CCPA compliance sections included
- [x] Data protection and encryption details included
- [x] User rights clearly explained (access, deletion, export)
- [x] Third-party integrations disclosed
- [x] Children's privacy addressed (13+ requirement)
- [ ] Legal review completed (recommended before launch)
- [ ] Contact email addresses finalized
- [ ] Governing law jurisdiction finalized
- [ ] In-app access implemented
- [ ] Web hosting configured (if applicable)

---

## License

These legal documents are part of the PrivFlow project and are provided as templates. While the PrivFlow source code is licensed under the MIT License, these legal documents are provided for informational purposes.

**Disclaimer:** These documents do not constitute legal advice. Consult with a qualified attorney before using these documents for your app or business.

---

**Last Updated:** January 1, 2025
