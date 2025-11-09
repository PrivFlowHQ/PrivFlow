# PrivFlow MVP Strategy - Phase 1

**Decision Date:** November 8, 2025
**Timeline:** 8 weeks to beta
**Goal:** Feedback + validation (not revenue initially)

---

## Target Market

**Local Small Business Owners (1-10 employees)**

**Who:**
- Restaurants, cafes, salons, gyms, retail shops
- Realtors, consultants, photographers, coaches
- Solo lawyers, accountants, therapists (private practice)
- Any local business using personal Gmail or self-managed Google Workspace

**Why This Target:**
- ✅ Control their own email (no IT approval needed)
- ✅ High email volume (50-150 emails/day)
- ✅ Time = money (missed email = lost revenue/clients)
- ✅ Tight local networks (viral potential via word-of-mouth)
- ✅ Willing to pay ($10-20/mo is cheap vs hourly rate)

---

## Phase 1 MVP Features

### Core Features (8 weeks)

**1. Email Intelligence (80% of value)**
- Smart email triage (surface urgent from noise)
- Deadline detection (extract due dates from email content)
- Follow-up tracking (no-response reminders)
- Auto-categorization (clients, vendors, customers, personal)
- Priority scoring (high-value vs low-value emails)

**2. Calendar Context (20% of value)**
- Meeting/appointment prep (pull relevant email context)
- Scheduling conflict detection
- No advanced calendar features (keep it simple)

**3. Notes: ❌ CUT**
- Small business owners use CRM or don't use notes systematically
- Adds complexity without clear value
- Can add in Phase 2 if users request

---

## Email Provider Support

**Priority Order:**

1. **Gmail / Google Workspace** (Week 1-4)
   - OAuth 2.0 integration
   - Largest market share
   - Most startups/small businesses use this

2. **Outlook / Microsoft 365** (Week 5-6)
   - Microsoft Graph API
   - Second largest provider
   - Common in small businesses

3. **iCloud Mail** (Week 7-8, if time permits)
   - Apple users
   - Lower priority (can add in Phase 2)

**Calendar:**
- Device Calendar API (iOS/Android native)
- Works with all synced calendars (Google, Outlook, iCloud)

---

## What We're NOT Building (Phase 1)

❌ **Notes integration** - Cut for complexity
❌ **Enterprise features** - No SSO, no admin console
❌ **Student market** - OAuth restrictions, won't pay
❌ **Health/fitness data** - Out of scope
❌ **Banking/finance** - Too sensitive, later phase
❌ **Task management** - Use device reminders
❌ **Multiple calendar providers** - Device API covers all
❌ **Advanced AI features** - Focus on email triage first

---

## Pricing Strategy

### Beta Phase (Months 1-3)
**Free for 20 beta users**
- Goal: Feedback + testimonials
- Success metric: 15/20 say "I'd pay for this"
- Collect use cases, pain points, feature requests

### Post-Beta Launch
**Freemium Model:**

**Free Tier:**
- 10 emails processed/day
- Basic triage
- Taste of value (conversion funnel)

**Pro Tier ($9.99/mo):**
- Unlimited email processing
- All features
- Priority support

**Business Tier ($19.99/mo - Phase 2):**
- Everything in Pro
- Client grouping/tracking
- Custom categories
- Revenue-critical alerts

---

## Go-to-Market Strategy

### Beta Recruitment (Week 8)

**Where to find users:**
1. **Local Facebook Groups** (highest quality)
   - Small business owner groups by city
   - Industry-specific (realtors, photographers, restaurant owners)

2. **LinkedIn**
   - Target: "Owner," "Founder," "Principal" titles
   - Post in small business groups

3. **Reddit**
   - r/smallbusiness
   - r/entrepreneur  
   - r/realestate
   - r/freelance

4. **Local Chambers of Commerce**
   - Networking events
   - Pitch: "Never miss a client email again"

**Beta Recruitment Post:**
> "Building an AI email assistant for local business owners drowning in client/vendor emails.
>
> Free beta for 20 people who:
> - Get 50+ emails/day
> - Use Gmail or Outlook
> - Have missed important emails
> - Want to prevent lost revenue
>
> Privacy-first (all processing on your device). Honest feedback required. Who's in?"

### Success Metrics

**Beta Phase:**
- 15/20 users say "I'd pay for this" after 1 month
- 3+ testimonials with measurable impact ("prevented $5K lost client")
- 10+ feature requests (shows engagement)

**Post-Launch (Month 4-6):**
- 100 paying users ($1K MRR)
- 10% free-to-paid conversion
- NPS > 40

---

## Technical Architecture

### Data Privacy (Core Principle)
- **On-device processing** for sensitive analysis
- Email content never sent to our servers
- Only metadata to backend (timestamps, categories, not content)
- User can export/delete all data anytime

### Infrastructure
- React Native mobile app (iOS + Android)
- Azure Functions backend (minimal - just for AI inference)
- Realm database (local, encrypted AES-256)
- OAuth tokens stored in device keychain

### AI Model Strategy
- Start with GPT-4o-mini for email triage (cheapest)
- Process email headers + snippets (not full content)
- On-device categorization where possible
- Backend only for complex classification

---

## Phase 2 Planning (Month 4+)

**Expand based on user feedback:**

**If small business owners love it:**
- Add CRM-lite features (client tracking)
- Revenue tracking (payment reminders)
- Custom email templates
- Team features (2-5 users)

**If personal life users emerge:**
- Add "Personal" tier ($4.99/mo)
- Focus on household management
- Notes integration (if requested)

**If enterprises inquire:**
- Build SSO/SAML
- Admin console
- Compliance (SOC2)
- Price at $50+/user/mo

**Let usage data guide Phase 2 decisions.**

---

## Why This Will Work

1. **Clear pain:** "I lost a $10K client because I missed their email" - relatable, measurable
2. **No technical blockers:** Personal Gmail/Workspace = no IT approval needed
3. **Fast to validate:** 8 weeks to beta, 12 weeks to paying customers
4. **Viral potential:** Small business owners talk to each other (chambers of commerce, industry groups)
5. **Defensible:** Privacy-first, on-device processing is hard to copy
6. **Natural expansion:** Email → Calendar → Tasks → CRM-lite (logical progression)

---

## Key Risks & Mitigations

**Risk 1: Users won't pay $10/mo**
- Mitigation: Free tier shows value first, conversion funnel
- Backup: Lower to $4.99/mo if needed

**Risk 2: Email triage alone isn't enough value**
- Mitigation: Beta feedback will tell us in 4 weeks
- Backup: Add calendar features faster if needed

**Risk 3: OAuth restrictions we didn't anticipate**
- Mitigation: Target personal Gmail first (zero restrictions)
- Backup: Device-only mode with manual email export

**Risk 4: Competition from big players (Google, Microsoft)**
- Mitigation: They don't care about small business owners, we obsess over them
- Backup: Privacy-first positioning (they can't copy this easily)

---

## Decision: LOCKED ✅

**Target:** Local small business owners
**Features:** Email intelligence + light calendar context
**Providers:** Gmail, Outlook, (iCloud if time)
**Timeline:** 8 weeks to beta
**Pricing:** Free beta → $9.99/mo
**Goal:** Feedback + validation first, revenue second

**Next Steps:**
1. Finish current PR (biometric auth + CodeRabbit fixes)
2. Update sprint plan with MVP focus
3. Start email integration (Gmail OAuth)
4. Beta recruitment post draft

---

*This strategy was developed through ruthless elimination of complexity and focus on a single, well-defined target market with clear pain and ability to pay.*
