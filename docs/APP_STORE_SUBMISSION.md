# App Store Submission Guide

This guide provides the necessary information and URLs for submitting PrivFlow to the Apple App Store and Google Play Store.

## Legal Documents for Submission

Both Apple App Store and Google Play Store require publicly accessible URLs for your app's legal documents.

### Required URLs

#### Privacy Policy URL

```
https://github.com/PrivFlowHQ/PrivFlow/blob/main/docs/legal/PRIVACY_POLICY.md
```

Use this URL in:

- **Apple App Store Connect:** App Information > Privacy Policy URL
- **Google Play Console:** Store Presence > Privacy Policy

#### Terms of Service URL

```
https://github.com/PrivFlowHQ/PrivFlow/blob/main/docs/legal/TERMS_OF_SERVICE.md
```

Use this URL in:

- App store descriptions or legal sections
- Optional link in app settings

#### Support URL

```
https://github.com/PrivFlowHQ/PrivFlow/issues
```

Use this URL in:

- **Apple App Store Connect:** App Information > Support URL
- **Google Play Console:** Store Listing > Contact Details

---

## Apple App Store Submission

### Privacy Nutrition Labels (Required)

Apple requires detailed privacy information for the App Store. Here's how to fill out the privacy questionnaire:

#### Data Collection

**Q: Does your app collect data?**

A: **Yes** (for optional crash reporting and analytics)

#### Data Types Collected (If Analytics Enabled)

Select the following data types:

1. **Identifiers**
   - Device ID (for crash reporting only)
   - Not linked to user identity
   - Not used for tracking

2. **Diagnostics**
   - Crash Data
   - Performance Data
   - Not linked to user identity

#### Data Not Collected

- Name, email, phone number
- Physical address
- Location data
- Photos or videos
- Calendar events, emails, or tasks (all stored locally)
- Health data
- Financial information
- Browsing history
- Search history
- User content (stays on device)

#### Data Usage

For each data type selected above:

- **Purpose:** App Functionality, Analytics (if enabled)
- **Linked to User:** No
- **Used for Tracking:** No

#### Important Points to Emphasize

- All personal data (calendar, email, tasks) is stored **locally on the device**
- PrivFlow **cannot access** user's personal data
- Optional analytics are **anonymous** and **can be disabled**
- No data is **sold** to third parties

### App Review Information

When submitting for review, include these notes:

```
PrivFlow is a privacy-first personal data intelligence app.

KEY PRIVACY FEATURES:
- All personal data stored locally on device with AES-256 encryption
- We cannot access user data (no backend server for personal data)
- Optional analytics are anonymous and user-controlled
- No advertising, no tracking, no data selling

TESTING:
- The app works fully offline
- No account creation required for core functionality
- Third-party integrations (Google Calendar, etc.) are optional

Please see our Privacy Policy for full details:
https://github.com/PrivFlowHQ/PrivFlow/blob/main/docs/legal/PRIVACY_POLICY.md
```

### App Store Screenshots

Ensure screenshots highlight:

- Local-first data storage
- Privacy and encryption features
- User control over data

---

## Google Play Store Submission

### Data Safety Section (Required)

Google Play requires a Data Safety declaration. Here's how to complete it:

#### Q: Does your app collect or share user data?

A: **Yes** (for optional analytics and crash reporting)

#### Data Types and Usage

Select the following:

**1. App Activity**

- Crash logs
- Diagnostics
- Collection: Optional (user can opt-out)
- Sharing: No
- Purpose: App functionality, Analytics

**2. Device or Other IDs**

- Device ID
- Collection: Optional (for crash reporting)
- Sharing: No
- Purpose: App functionality, Analytics

#### Data NOT Collected

- Location
- Personal info (name, email, address)
- Financial info
- Photos and videos
- Audio files
- Calendar events (stored locally only)
- Contacts (stored locally only)
- Messages (emails stored locally only)

#### Important Declarations

- **Data is encrypted in transit:** Yes
- **Users can request data deletion:** Yes (via in-app settings)
- **Data is NOT sold to third parties:** Confirmed
- **Data is NOT shared for advertising:** Confirmed

### Privacy Policy Link

In the Google Play Console, under **Store Presence > Privacy Policy**, enter:

```
https://github.com/PrivFlowHQ/PrivFlow/blob/main/docs/legal/PRIVACY_POLICY.md
```

---

## Common Questions & Answers

### Q: Why is the privacy policy on GitHub instead of a dedicated website?

A: GitHub provides publicly accessible, version-controlled documentation that meets app store requirements. It also ensures transparency and allows users to see the history of policy changes.

### Q: Can we update the privacy policy after app submission?

A: Yes. Update the markdown file on GitHub and notify users through the app. For major changes, you may need to resubmit the app for review.

### Q: What if the privacy policy URL changes?

A: Keep the same GitHub URL. If you must change it, update:

1. `PrivFlowApp/src/constants/LegalUrls.ts`
2. App Store Connect / Google Play Console
3. In-app links

### Q: Do we need a GDPR representative?

A: If you're not based in the EU but have EU users, consult with a legal advisor. The privacy policy includes GDPR-compliant language, but specific representation requirements depend on your business structure.

### Q: Do we need to register with California for CCPA?

A: CCPA applies if you meet certain thresholds (revenue, user count, or data sales). Since PrivFlow doesn't sell data and has minimal data collection, compliance is simpler. Consult a legal advisor if you have concerns.

---

## Pre-Submission Checklist

Before submitting to app stores, verify:

### Legal Documents

- [ ] Privacy Policy is accessible at GitHub URL
- [ ] Terms of Service is accessible at GitHub URL
- [ ] Cookie Policy is accessible at GitHub URL (optional but recommended)
- [ ] All documents have correct effective dates
- [ ] All placeholder email addresses are updated (privacy@privflow.com, legal@privflow.com, etc.)

### In-App Implementation

- [ ] Privacy Policy can be accessed from app settings
- [ ] Terms of Service can be accessed from app settings
- [ ] User can opt-in/opt-out of analytics
- [ ] User can delete all data
- [ ] User can export data

### App Store Metadata

- [ ] Privacy Policy URL added to App Store Connect
- [ ] Support URL added to App Store Connect
- [ ] Privacy Nutrition Labels completed accurately
- [ ] Privacy Policy URL added to Google Play Console
- [ ] Data Safety section completed accurately

### Testing

- [ ] Privacy Policy link opens correctly in browser
- [ ] Terms of Service link opens correctly in browser
- [ ] Opt-out of analytics is functional
- [ ] Data deletion works as expected
- [ ] Data export works as expected

---

## Post-Submission Updates

### When Legal Documents Change

1. Update the markdown files in `/docs/legal/`
2. Update the "Last Updated" date at the top
3. Commit and push changes to GitHub
4. If changes are material:
   - Notify users through in-app notification
   - Consider whether app store re-submission is needed

### When to Re-Submit to App Stores

Re-submission may be required if:

- You add new data collection practices
- You start sharing data with third parties
- You change fundamental privacy practices
- App store guidelines change

---

## Alternative: Hosting on a Website

If you prefer to host legal documents on a website instead of GitHub:

1. Convert markdown to HTML
2. Host on a web server (e.g., GitHub Pages, Netlify, Vercel)
3. Ensure HTTPS is enabled
4. Update URLs in:
   - `PrivFlowApp/src/constants/LegalUrls.ts`
   - App Store Connect
   - Google Play Console

### GitHub Pages Setup (Optional)

To host legal documents on GitHub Pages:

```bash
# Enable GitHub Pages for the repository
# Settings > Pages > Source: main branch > /docs folder

# URLs will be:
https://privflowhq.github.io/PrivFlow/legal/PRIVACY_POLICY.html
https://privflowhq.github.io/PrivFlow/legal/TERMS_OF_SERVICE.html
```

Note: You'll need to create HTML versions of the markdown files or use a static site generator.

---

## Support and Questions

If you have questions about app store submission:

- **Technical Questions:** Create an issue on [GitHub](https://github.com/PrivFlowHQ/PrivFlow/issues)
- **Legal Questions:** Consult with a qualified attorney
- **Privacy Questions:** privacy@privflow.com

---

## Resources

### Apple App Store

- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Privacy and Your App](https://developer.apple.com/documentation/uikit/protecting_the_user_s_privacy)
- [App Privacy Details](https://developer.apple.com/app-store/app-privacy-details/)

### Google Play Store

- [Google Play Console Help](https://support.google.com/googleplay/android-developer/)
- [Data Safety Section](https://support.google.com/googleplay/android-developer/answer/10787469)
- [User Data Policy](https://support.google.com/googleplay/android-developer/answer/9888076)

### Privacy Regulations

- [GDPR Official Text](https://gdpr-info.eu/)
- [CCPA Official Text](https://oag.ca.gov/privacy/ccpa)
- [COPPA (Children's Privacy)](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business)

---

**Last Updated:** January 1, 2025

**Note:** This guide is for informational purposes and does not constitute legal advice. Always consult with a qualified attorney before submitting your app to app stores, especially regarding privacy compliance.
