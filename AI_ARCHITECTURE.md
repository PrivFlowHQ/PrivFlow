# PrivFlow AI Architecture

> Privacy-first, offline-capable AI insights for unified digital life management

---

## ðŸŽ¯ Mission-Aligned Design

**Core Principle:** Users maintain **Control** over their data while receiving **Clarity** through AI insights, building **Confidence** in privacy, leading to **Empowerment**.

---

## ðŸ—ï¸ System Architecture

### High-Level Flow

```mermaid
graph TD
    A[ðŸ“± Mobile App - Realm DB] -->|Has Internet?| B{Network Check}
    B -->|Yes| C[Online Mode]
    B -->|No| D[Offline Mode]

    C -->|User Data| E[ðŸ›¡ï¸ Anonymization Layer]
    E -->|Aggregated Data| F[â˜ï¸ Azure Backend API]
    F -->|API Call| G{Provider Selection}

    G -->|Premium| H[ðŸ¤– GPT-4/Claude]
    G -->|Free Tier| I[ðŸ¤– Gemini]
    G -->|All Down| D

    H -->|Insights| F
    I -->|Insights| F
    F -->|Return| A

    D -->|Local Logic| J[ðŸ“Š Smart Templates Engine]
    J -->|Insights| A

    A -->|Display| K[ðŸ‘¤ User]
```

---

## ðŸ”’ Privacy Architecture

### Data Flow Layers

#### Layer 1: Device (100% Private)

```text
Realm Database (AES-256 Encrypted)
â”œâ”€ Raw email content
â”œâ”€ Full calendar details
â”œâ”€ Complete task descriptions
â””â”€ All personal identifiers (names, emails, etc.)

âŒ NEVER leaves device
```

#### Layer 2: Anonymization (On-Device)

```typescript
// Before sending to backend
const anonymizedData = {
  meetings: {
    count: 3,
    times: ['09:00', '14:00', '16:00'],
    durations: [60, 30, 45],
    categories: ['work', 'personal', 'work']
    // âŒ NO: attendees, subjects, locations
  },
  emails: {
    count: 12,
    unreadCount: 5,
    priorityCount: 5,
    categories: ['work', 'personal', 'newsletter']
    // âŒ NO: senders, subjects, bodies
  },
  tasks: {
    count: 7,
    dueToday: 2,
    priorities: ['high', 'medium', 'low', ...],
    // âŒ NO: descriptions, assignees
  }
};
```

#### Layer 3: Backend (Minimal Data)

```text
Azure Backend API
â”œâ”€ Receives: Aggregated counts + timestamps
â”œâ”€ Sends: Anonymized data â†’ LLM
â”œâ”€ Stores: Insights only (no raw data)
â””â”€ Logs: Audit trail (what was requested, when)

âœ… Zero PII storage
âœ… 7-day data retention
âœ… Full audit logs
```

---

## ðŸ§  Hybrid Intelligence System

### Three-Tier Fallback Strategy

#### Tier 1: Online + Premium (Best Quality)

- **Providers:** GPT-4 (OpenAI) or Claude (Anthropic)
- **Quality:** 95% - Natural language, contextual, proactive
- **Cost:** $0.10-0.15 per insight
- **Example Output:**
  > "Your afternoon is packed with back-to-back meetings. Based on your productivity patterns from the last 30 days, you do your best focused work in the morning. Consider blocking 9-11am for the high-priority email you received this morning, and reschedule the 2pm meeting to Thursday when you typically have more flexibility."

#### Tier 2: Online + Free (Good Quality)

- **Provider:** Gemini (Google)
- **Quality:** 80% - Clear, actionable, less contextual
- **Cost:** $0.03-0.05 per insight
- **Limit:** 5 insights per day
- **Example Output:**
  > "You have 3 meetings today taking up most of your afternoon. You also have 12 unread emails with 5 marked as high priority. Consider tackling emails before lunch to clear your mind for the meetings."

#### Tier 3: Offline (Solid Quality)

- **Provider:** Local JavaScript logic + templates
- **Quality:** 70% - Accurate, direct, template-based
- **Cost:** $0 (pure local compute)
- **Speed:** Instant (<100ms)
- **Example Output:**
  > "Your day at a glance:
  > â€¢ 3 meetings (9am, 2pm, 4pm)
  > â€¢ 12 unread emails (5 high priority)
  > â€¢ 7 pending tasks (2 due today)
  >
  > Pattern detected: Your Mondays are typically 40% busier than average. Consider blocking focus time for email before your first meeting."

---

## ðŸŽ›ï¸ Offline Intelligence Engine

### Smart Templates System

**Local Pattern Detection (No AI Required):**

```typescript
// 1. Time-based patterns
const busyDays = detectBusyDays(calendar, 30);
// "Mondays: 8 meetings avg, Fridays: 2 meetings avg"

// 2. Email patterns
const emailHotSpots = detectEmailPeaks(emails, 30);
// "Most emails arrive 9-11am and 3-5pm"

// 3. Task patterns
const deadlinePatterns = detectDeadlinePatterns(tasks, 90);
// "You complete 80% of tasks the day they're due (procrastination detected)"

// 4. Overload detection
if (meetings.today > 5 && emails.unread > 20 && tasks.dueToday > 10) {
  return templates.overload({
    recommendation:
      "Your day is overloaded. Delegate or reschedule non-critical items.",
  });
}

// 5. Focus time suggestions
if (meetings.today > 3 && firstMeeting.time > 10) {
  return templates.focusTime({
    window: "9-10am",
    reason: "You have a gap before your first meeting",
  });
}
```

**Template Library (100+ Scenarios):**

- High meeting density
- Email overload
- Task deadline clustering
- Calendar conflicts
- Free time opportunities
- Work-life balance alerts
- Productivity pattern insights

---

## â˜ï¸ Azure Backend Architecture

### Infrastructure Components

```text
Azure Resource Group: PrivFlow-prod
â”œâ”€ Azure Functions (Serverless API)
â”‚  â”œâ”€ /insights/generate (POST)
â”‚  â”œâ”€ /insights/history (GET)
â”‚  â”œâ”€ /user/preferences (GET/PUT)
â”‚  â””â”€ /providers/status (GET)
â”‚
â”œâ”€ Azure Cosmos DB
â”‚  â”œâ”€ Users collection (auth + preferences)
â”‚  â”œâ”€ Insights collection (history, 7-day TTL)
â”‚  â””â”€ Analytics collection (usage metrics)
â”‚
â”œâ”€ Azure Key Vault
â”‚  â”œâ”€ OpenAI API key
â”‚  â”œâ”€ Anthropic API key
â”‚  â”œâ”€ Gemini API key
â”‚  â””â”€ JWT signing secret
â”‚
â”œâ”€ Azure Application Insights
â”‚  â”œâ”€ Performance monitoring
â”‚  â”œâ”€ Error tracking
â”‚  â””â”€ Usage analytics
â”‚
â””â”€ Azure Redis Cache
   â”œâ”€ Rate limiting (per-user quotas)
   â”œâ”€ Response caching (reduce LLM costs)
   â””â”€ Session management
```

---

## ðŸ”„ Request Flow (Detailed)

### Online Insight Generation

```text
1. USER ACTION
   â””â”€ User opens app or requests insight

2. LOCAL CHECK
   â”œâ”€ Is internet available?
   â”‚  â”œâ”€ No â†’ Use Offline Engine
   â”‚  â””â”€ Yes â†’ Continue
   â””â”€ Has user enabled AI?
      â”œâ”€ No â†’ Use Offline Engine
      â””â”€ Yes â†’ Continue

3. DATA AGGREGATION (On-Device)
   â””â”€ CalendarService.getToday()
   â””â”€ EmailService.getUnread()
   â””â”€ TaskService.getPending()
   â””â”€ Anonymize() â†’ Strip PII

4. API REQUEST
   POST https://api.PrivFlow.app/insights/generate
   Headers:
     Authorization: Bearer <JWT>
     X-Device-ID: <UUID>
   Body:
     {
       data: { meetings: 3, emails: 12, tasks: 7, ... },
       preferences: { provider: "gpt4", language: "en" }
     }

5. BACKEND PROCESSING
   â”œâ”€ Authenticate user (JWT)
   â”œâ”€ Check quota (free: 5/day, paid: unlimited)
   â”œâ”€ Check cache (Redis - save $$$)
   â”œâ”€ If cache miss:
   â”‚  â”œâ”€ Select provider (user preference + health check)
   â”‚  â”œâ”€ Build prompt (structured, privacy-aware)
   â”‚  â”œâ”€ Call LLM API
   â”‚  â”œâ”€ Parse response
   â”‚  â””â”€ Cache result (30 min TTL)
   â””â”€ Return insight

6. DEVICE DISPLAY
   â””â”€ Show insight with:
      â”œâ”€ Content (natural language)
      â”œâ”€ Confidence score (0-100%)
      â”œâ”€ Data used indicator ("Based on 3 meetings, 12 emails")
      â””â”€ Provider badge (GPT-4/Claude/Gemini)
```

---

## ðŸŽ¯ LLM Provider Strategy

### Multi-Provider Configuration

**Primary Providers (User Choice):**

```typescript
const providers = {
  gpt4: {
    name: "OpenAI GPT-4",
    quality: 95,
    cost: 0.1,
    privacy: "Good",
    speed: "Fast",
    description: "Best quality, highest insight accuracy",
    tier: "paid",
  },
  claude: {
    name: "Anthropic Claude",
    quality: 93,
    cost: 0.08,
    privacy: "Excellent",
    speed: "Fast",
    description: "Privacy-focused, great balance [RECOMMENDED]",
    tier: "paid",
  },
  gemini: {
    name: "Google Gemini",
    quality: 80,
    cost: 0.03,
    privacy: "Good",
    speed: "Very Fast",
    description: "Fast & affordable, good quality",
    tier: "free",
  },
};
```

**Fallback Chain:**

```text
User's Chosen Provider
  â†“ (if unavailable)
Fallback Provider (next best)
  â†“ (if unavailable)
Offline Engine (always works)
```

**Health Monitoring:**

- Real-time provider status dashboard
- Auto-failover (< 1 second)
- User notification if provider degraded

---

## ðŸ“Š Freemium Model Implementation

### Tier Comparison

| Feature                     | Free Forever         | PrivFlow Pro             |
| --------------------------- | -------------------- | ------------------------ |
| **Offline Insights**        | ✅ Unlimited         | ✅ Unlimited             |
| **Online AI Insights**      | 5 per day (Gemini)   | Unlimited (GPT-4/Claude) |
| **Provider Choice**         | Gemini only          | All providers            |
| **Conversational AI**       | ❌                   | ✅                       |
| **Proactive Notifications** | ❌                   | ✅                       |
| **Insights History**        | 7 days               | Unlimited                |
| **Pattern Detection**       | Basic                | Advanced                 |
| **Priority Support**        | ❌                   | ✅                       |
| **Price**                   | $0                   | $4.99/month or $49/year  |

### Usage Tracking

```typescript
interface UserQuota {
  userId: string;
  tier: "free" | "pro";
  insightsUsed: number;
  insightsLimit: number; // 5 for free, -1 (unlimited) for pro
  resetDate: Date; // Daily reset
  lastInsightAt: Date;
}

// Rate limiting logic
async function checkQuota(userId: string): Promise<boolean> {
  const quota = await getQuota(userId);

  if (quota.tier === "pro") return true; // Unlimited

  if (isNewDay(quota.resetDate)) {
    await resetQuota(userId);
    return true;
  }

  return quota.insightsUsed < quota.insightsLimit;
}
```

---

## ðŸ” Security & Compliance

### Data Protection Measures

**Encryption:**

- âœ… At rest: AES-256 (Realm DB on device)
- âœ… In transit: TLS 1.3 (HTTPS)
- âœ… Backups: Encrypted (Azure Storage)

**Authentication:**

- âœ… Device-level: PIN/Biometric
- âœ… API-level: JWT tokens (15min expiry)
- âœ… Refresh tokens: Secure storage (Keychain/Keystore)

**Compliance:**

- âœ… GDPR: Data export, deletion, consent
- âœ… CCPA: Do not sell, opt-out
- âœ… SOC 2 Type II: Audit trail, access controls

**Audit Logging:**

```typescript
interface AuditLog {
  timestamp: Date;
  userId: string;
  action: "insight_generated" | "data_exported" | "account_deleted";
  dataUsed: string[]; // ["meetings_count", "emails_count"]
  provider: string; // "gpt4", "claude", "gemini", "offline"
  result: "success" | "error";
  ipAddress: string; // Anonymized (last octet masked)
}
```

---

## ðŸ“ˆ Performance & Optimization

### Caching Strategy

**Multi-Level Cache:**

```text
Level 1: Device Cache (5 min TTL)
  â””â”€ Most recent insight for instant display

Level 2: Redis Cache (30 min TTL)
  â””â”€ Similar queries from other users
  â””â”€ Saves LLM costs (huge!)

Level 3: Cosmos DB (7 days)
  â””â”€ Historical insights for trends
```

**Cost Optimization:**

```typescript
// Before calling expensive GPT-4
const cacheKey = hashInsightRequest(anonymizedData);
const cached = await redis.get(cacheKey);

if (cached) {
  return cached; // $0 cost!
}

// Check if similar recent query
const similar = await findSimilarInsight(anonymizedData, (threshold = 0.9));
if (similar) {
  return adaptInsight(similar); // $0.01 cost vs $0.10
}

// Only now call LLM
const insight = await callLLM(anonymizedData);
await redis.set(cacheKey, insight, (ttl = 1800));
```

---

## ðŸ”® Future Enhancements

### Phase 2+

**Conversational AI:**

- Chat interface for follow-up questions
- Context retention across conversation
- Clarification requests

**Proactive Notifications:**

- "You have 30 min free before your next meeting"
- "High-priority email from [PERSON] needs response"
- "Task deadline approaching, no calendar time blocked"

**Advanced Pattern Detection:**

- Multi-dimensional correlations
- Predictive analytics
- Personalized productivity coaching

**Enterprise SDK:**

- Open-source core engine
- Pluggable data connectors
- White-label UI components
- Self-hosted option

---

## ðŸ“š References

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic Claude API](https://docs.anthropic.com)
- [Google Gemini API](https://ai.google.dev/docs)
- [Azure Functions Best Practices](https://docs.microsoft.com/azure/azure-functions/functions-best-practices)
- [GDPR Compliance Guide](https://gdpr.eu)

---

**Last Updated:** November 5, 2025  
**Version:** 1.0  
**Maintained by:** PrivFlow Engineering Team
