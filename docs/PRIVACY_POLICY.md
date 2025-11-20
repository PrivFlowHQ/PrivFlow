# PrivFlow Privacy Policy (MVP)

Last Updated: November 19, 2025

## 1. Our Privacy Commitment
PrivFlow is built so your personal information stays under your control. We do not sell, rent, or monetize user data. The app is designed with zero-knowledge principles: in this MVP, your data is stored only on your device and never leaves it unless you explicitly export or back it up using your own tooling.

## 2. What Data the App Handles
During normal use the app may handle these categories locally on your device:
- Calendar events, tasks, notes or reminders you enter
- Optional tags, categories, or scheduling metadata
- Minimal technical state (e.g. timestamp of last sync attempt – cloud sync not yet active)
- Error messages shown to you (not transmitted externally)

We do NOT collect or transmit:
- Advertising identifiers
- Analytics events or behavioral tracking
- Raw email content (future integrations will remain encrypted by design)
- Location history beyond what you manually store inside an item

## 3. Data Storage & Encryption
- All user content is encrypted at rest using AES-256 (on-device key material stored in the OS secure key store / keychain).
- No plaintext copies are written intentionally to disk.
- Screenshot / screen recording protections reduce display leakage on supported platforms.
- No cloud service holds decryption keys in this MVP.

## 4. Legal Basis (If Applicable)
For jurisdictions requiring a legal basis (e.g. GDPR), processing is based on: (a) your explicit input (consent) when you add data; (b) legitimate interest to operate a secure personal productivity application without external profiling.

## 5. Your Controls & Rights
You can:
- Add, edit, and delete your data at any time.
- Completely remove all data by uninstalling the app (data resides only locally) or using the in-app data wipe (planned).
- Export (planned feature) your encrypted dataset for personal backup.
- Decline future optional analytics/telemetry—none exists in MVP.

## 6. Retention
Data persists only on your device until you delete it. We do not maintain server-side backups or replicas. Temporary operational variables (e.g., in-memory caches) are discarded automatically when the app closes.

## 7. Security Measures
- Multi-layer defense (encryption at rest, secure key storage, UI capture protection, auto-lock/blur on background).
- Separation of concerns: cryptographic keys never leave secure OS facilities.
- Planned enhancements (not yet active): cloud zero-knowledge sync, duress/panic modes, root/jailbreak detection.

## 8. Subpoenas & Law Enforcement
Because the MVP stores data solely on your device and we do not run a server containing your decrypted content, we hold no readable user data to disclose. If a lawful request is received for future cloud features, we will disclose only encrypted blobs we cannot decrypt and (where legally allowed) notify the user.

## 9. Children
PrivFlow is not directed at children under 13 and is intended for general productivity use. We do not knowingly collect data from children. All data remains local unless device owner shares it.

## 10. International Transfers
None in MVP: no server storage, hence no cross-border data transfer.

## 11. Changes to This Policy
Material changes will be versioned and dated. For MVP, updates appear in this file; post-cloud launch we may provide in-app notices.

## 12. Contact
Questions or requests: <privacy@privflow.app> (placeholder). Do not send sensitive content in plain email; we will publish a PGP key before cloud launch.

## 13. MVP Limitations & Roadmap Transparency
Missing (planned) features that may affect privacy posture:
- Cloud backup / multi-device sync (zero-knowledge design forthcoming).
- Encrypted export/import UX.
- Advanced threat responses (duress password, panic mode).
- Root/jailbreak environment warnings.

We publish these to remain transparent: absence today does not imply disinterest—only staged rollout to avoid compromising baseline security.

## 14. Summary (Plain Language)
All your content stays on your device, encrypted. We do not see it, we do not sell it, and we do not analyze it. Delete the app = data gone. Future sync will preserve zero-knowledge principles.

---
This MVP policy is intentionally concise while covering core user expectations: what we handle, where it lives, protections, rights, and future commitments.
