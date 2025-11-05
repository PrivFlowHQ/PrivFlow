# DataCove AI Architecture

> Privacy-first, offline-capable AI insights for unified digital life management

---

## 🎯 Mission-Aligned Design

**Core Principle:** Users maintain **Control** over their data while receiving **Clarity** through AI insights, building **Confidence** in privacy, leading to **Empowerment**.

---

## 🏗️ System Architecture

### High-Level Flow

```mermaid
graph TD
    A[📱 Mobile App - Realm DB] -->|Has Internet?| B{Network Check}
    B -->|Yes| C[Online Mode]
    B -->|No| D[Offline Mode]
    
    C -->|User Data| E[🛡️ Anonymization Layer]
    E -->|Aggregated Data| F[☁️ Azure Backend API]
    F -->|API Call| G{Provider Selection}
    
    G -->|Premium| H[🤖 GPT-4/Claude]
    G -->|Free Tier| I[🤖 Gemini]
    G -->|All Down| D
    
    H -->|Insights| F
    I -->|Insights| F
    F -->|Return| A
    
    D -->|Local Logic| J[📊 Smart Templates Engine]
    J -->|Insights| A
    
    A -->|Display| K[👤 User]
```

---

## 🔒 Privacy Architecture

### Data Flow Layers

#### Layer 1: Device (100% Private)

```text
Realm Database (AES-256 Encrypted)
├─ Raw email content
├─ Full calendar details  
├─ Complete task descriptions
└─ All personal identifiers (names, emails, etc.)

❌ NEVER leaves device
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
    // ❌ NO: attendees, subjects, locations
  },
  emails: {
    count: 12,
    unreadCount: 5,
    priorityCount: 5,
    categories: ['work', 'personal', 'newsletter']
    // ❌ NO: senders, subjects, bodies
  },
  tasks: {
    count: 7,
    dueToday: 2,
    priorities: ['high', 'medium', 'low', ...],
    // ❌ NO: descriptions, assignees
  }
};
```

#### Layer 3: Backend (Minimal Data)

```text
Azure Backend API
├─ Receives: Aggregated counts + timestamps
├─ Sends: Anonymized data → LLM
├─ Stores: Insights only (no raw data)
└─ Logs: Audit trail (what was requested, when)

✅ Zero PII storage
✅ 7-day data retention
✅ Full audit logs
```

---

## 🧠 Hybrid Intelligence System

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
  > • 3 meetings (9am, 2pm, 4pm)
  > • 12 unread emails (5 high priority)
  > • 7 pending tasks (2 due today)
  >
  > Pattern detected: Your Mondays are typically 40% busier than average. Consider blocking focus time for email before your first meeting."

---

## 🎛️ Offline Intelligence Engine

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
    recommendation: "Your day is overloaded. Delegate or reschedule non-critical items."
  });
}

// 5. Focus time suggestions
if (meetings.today > 3 && firstMeeting.time > 10) {
  return templates.focusTime({
    window: "9-10am",
    reason: "You have a gap before your first meeting"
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

## ☁️ Azure Backend Architecture

### Infrastructure Components

```text
Azure Resource Group: datacove-prod
├─ Azure Functions (Serverless API)
│  ├─ /insights/generate (POST)
│  ├─ /insights/history (GET)
│  ├─ /user/preferences (GET/PUT)
│  └─ /providers/status (GET)
│
├─ Azure Cosmos DB
│  ├─ Users collection (auth + preferences)
│  ├─ Insights collection (history, 7-day TTL)
│  └─ Analytics collection (usage metrics)
│
├─ Azure Key Vault
│  ├─ OpenAI API key
│  ├─ Anthropic API key
│  ├─ Gemini API key
│  └─ JWT signing secret
│
├─ Azure Application Insights
│  ├─ Performance monitoring
│  ├─ Error tracking
│  └─ Usage analytics
│
└─ Azure Redis Cache
   ├─ Rate limiting (per-user quotas)
   ├─ Response caching (reduce LLM costs)
   └─ Session management
```

---

## 🔄 Request Flow (Detailed)

### Online Insight Generation

```text
1. USER ACTION
   └─ User opens app or requests insight

2. LOCAL CHECK
   ├─ Is internet available?
   │  ├─ No → Use Offline Engine
   │  └─ Yes → Continue
   └─ Has user enabled AI?
      ├─ No → Use Offline Engine
      └─ Yes → Continue

3. DATA AGGREGATION (On-Device)
   └─ CalendarService.getToday()
   └─ EmailService.getUnread()
   └─ TaskService.getPending()
   └─ Anonymize() → Strip PII

4. API REQUEST
   POST https://api.datacove.app/insights/generate
   Headers:
     Authorization: Bearer <JWT>
     X-Device-ID: <UUID>
   Body:
     {
       data: { meetings: 3, emails: 12, tasks: 7, ... },
       preferences: { provider: "gpt4", language: "en" }
     }

5. BACKEND PROCESSING
   ├─ Authenticate user (JWT)
   ├─ Check quota (free: 5/day, paid: unlimited)
   ├─ Check cache (Redis - save $$$)
   ├─ If cache miss:
   │  ├─ Select provider (user preference + health check)
   │  ├─ Build prompt (structured, privacy-aware)
   │  ├─ Call LLM API
   │  ├─ Parse response
   │  └─ Cache result (30 min TTL)
   └─ Return insight

6. DEVICE DISPLAY
   └─ Show insight with:
      ├─ Content (natural language)
      ├─ Confidence score (0-100%)
      ├─ Data used indicator ("Based on 3 meetings, 12 emails")
      └─ Provider badge (GPT-4/Claude/Gemini)
```

---

## 🎯 LLM Provider Strategy

### Multi-Provider Configuration

**Primary Providers (User Choice):**

```typescript
const providers = {
  gpt4: {
    name: "OpenAI GPT-4",
    quality: 95,
    cost: 0.10,
    privacy: "Good",
    speed: "Fast",
    description: "Best quality, highest insight accuracy",
    tier: "paid"
  },
  claude: {
    name: "Anthropic Claude",
    quality: 93,
    cost: 0.08,
    privacy: "Excellent",
    speed: "Fast",
    description: "Privacy-focused, great balance [RECOMMENDED]",
    tier: "paid"
  },
  gemini: {
    name: "Google Gemini",
    quality: 80,
    cost: 0.03,
    privacy: "Good",
    speed: "Very Fast",
    description: "Fast & affordable, good quality",
    tier: "free"
  }
};
```

**Fallback Chain:**

```text
User's Chosen Provider
  ↓ (if unavailable)
Fallback Provider (next best)
  ↓ (if unavailable)
Offline Engine (always works)
```

**Health Monitoring:**

- Real-time provider status dashboard
- Auto-failover (< 1 second)
- User notification if provider degraded

---

## 📊 Freemium Model Implementation

### Tier Comparison

| Feature | Free Forever | DataCove Pro |
|---------|--------------|--------------|
| **Offline Insights** | ✅ Unlimited | ✅ Unlimited |
| **Online AI Insights** | 5 per day (Gemini) | Unlimited (GPT-4/Claude) |
| **Provider Choice** | Gemini only | All providers |
| **Conversational AI** | ❌ | ✅ |
| **Proactive Notifications** | ❌ | ✅ |
| **Insights History** | 7 days | Unlimited |
| **Pattern Detection** | Basic | Advanced |
| **Priority Support** | ❌ | ✅ |
| **Price** | $0 | $4.99/month or $49/year |

### Usage Tracking

```typescript
interface UserQuota {
  userId: string;
  tier: 'free' | 'pro';
  insightsUsed: number;
  insightsLimit: number; // 5 for free, -1 (unlimited) for pro
  resetDate: Date; // Daily reset
  lastInsightAt: Date;
}

// Rate limiting logic
async function checkQuota(userId: string): Promise<boolean> {
  const quota = await getQuota(userId);
  
  if (quota.tier === 'pro') return true; // Unlimited
  
  if (isNewDay(quota.resetDate)) {
    await resetQuota(userId);
    return true;
  }
  
  return quota.insightsUsed < quota.insightsLimit;
}
```

---

## 🔐 Security & Compliance

### Data Protection Measures

**Encryption:**

- ✅ At rest: AES-256 (Realm DB on device)
- ✅ In transit: TLS 1.3 (HTTPS)
- ✅ Backups: Encrypted (Azure Storage)

**Authentication:**

- ✅ Device-level: PIN/Biometric
- ✅ API-level: JWT tokens (15min expiry)
- ✅ Refresh tokens: Secure storage (Keychain/Keystore)

**Compliance:**

- ✅ GDPR: Data export, deletion, consent
- ✅ CCPA: Do not sell, opt-out
- ✅ SOC 2 Type II: Audit trail, access controls

**Audit Logging:**

```typescript
interface AuditLog {
  timestamp: Date;
  userId: string;
  action: 'insight_generated' | 'data_exported' | 'account_deleted';
  dataUsed: string[]; // ["meetings_count", "emails_count"]
  provider: string; // "gpt4", "claude", "gemini", "offline"
  result: 'success' | 'error';
  ipAddress: string; // Anonymized (last octet masked)
}
```

---

## 📈 Performance & Optimization

### Caching Strategy

**Multi-Level Cache:**

```text
Level 1: Device Cache (5 min TTL)
  └─ Most recent insight for instant display

Level 2: Redis Cache (30 min TTL)
  └─ Similar queries from other users
  └─ Saves LLM costs (huge!)

Level 3: Cosmos DB (7 days)
  └─ Historical insights for trends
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
const similar = await findSimilarInsight(anonymizedData, threshold=0.9);
if (similar) {
  return adaptInsight(similar); // $0.01 cost vs $0.10
}

// Only now call LLM
const insight = await callLLM(anonymizedData);
await redis.set(cacheKey, insight, ttl=1800);
```

---

## 🔮 Future Enhancements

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

## 📚 References

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic Claude API](https://docs.anthropic.com)
- [Google Gemini API](https://ai.google.dev/docs)
- [Azure Functions Best Practices](https://docs.microsoft.com/azure/azure-functions/functions-best-practices)
- [GDPR Compliance Guide](https://gdpr.eu)

---

**Last Updated:** November 5, 2025  
**Version:** 1.0  
**Maintained by:** DataCove Engineering Team
