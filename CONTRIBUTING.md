# Contributing to PrivFlow 🌊

Thank you for your interest in contributing to PrivFlow! This guide will help you understand our mission, architecture, and how to contribute effectively.

---

## 🎯 Our Mission

**To unlock personal potential by transforming everyday data into a clear, confident, and controlled path to empowerment.**

We empower individuals to make **quicker, more informed, and stress-free decisions** by providing deep AI-powered insights into their personal data.

---

## 🌍 The Problem We're Solving

### The Fragmentation Crisis

Modern life creates a **data overload paradox**: We generate massive amounts of personal data across dozens of apps, yet we have:

- **Zero visibility** into patterns across our calendar, emails, and tasks
- **No intelligence** connecting the dots between our commitments and capacity
- **Constant stress** from feeling overwhelmed and reactive instead of proactive
- **Lost opportunities** because insights are buried in siloed data

### Real-World Impact

**Before PrivFlow:**

> "I have 3 calendar apps, 2 email accounts, tasks in 4 different places, and I still forget important deadlines. I'm constantly reacting instead of planning."

**With PrivFlow:**

> "I see all my commitments in one place. AI tells me when I'm overcommitting, suggests when to tackle my biggest tasks, and helps me actually stay on top of everything."

---

## 🏗️ Core Principles: CCCE

Every feature, every line of code must align with our CCCE principles:

### 🔍 **Clarity**

**What it means:** Gain crystal-clear understanding of your life's patterns and behaviors.

**How we implement it:**

- Clean, intuitive UI showing patterns at a glance
- Plain-language AI insights (no jargon)
- Visual indicators for overcommitment, conflicts, opportunities
- Simple data models that are easy to understand

**Code example:**

```typescript
// ✅ GOOD: Clear, self-documenting
getUpcomingHighPriorityTasks(daysAhead: number): Task[]

// ❌ BAD: Unclear what this returns
getTasks(filter?: any): any[]
```

### 🎯 **Control**

**What it means:** Users maintain absolute control over their data with privacy-first, on-device storage.

**How we implement it:**

- All data stored locally on device (Realm database)
- AES-256 encryption at rest
- No raw personal data sent to cloud
- Users can delete all data instantly
- Clear consent flows for integrations

**Code example:**

```typescript
// ✅ GOOD: Email metadata only (privacy-first)
interface EmailMetadata {
  from: string;
  subject: string;
  timestamp: Date;
  isRead: boolean;
  // NO body content stored!
}

// ❌ BAD: Storing full email content
interface Email {
  from: string;
  subject: string;
  body: string; // ❌ Privacy violation
}
```

### 💪 **Confidence**

**What it means:** Make decisions with confidence from data-driven insights, not guesswork.

**How we implement it:**

- Comprehensive test coverage (aim for 100%)
- TypeScript strict mode (zero `any` types)
- Zero warnings, zero errors before commit
- Production-grade error handling
- Secure logging (Winston, not console.log)
- Regular security audits (npm audit)

**Code example:**

```typescript
// ✅ GOOD: Type-safe, confident code
function calculateOvercommitment(events: CalendarEvent[]): number {
  const hoursScheduled = events.reduce((sum, e) => sum + e.durationHours, 0);
  return Math.max(0, hoursScheduled - 8); // 8-hour workday
}

// ❌ BAD: Untyped, unsafe
function calc(data: any): any {
  return data.reduce((a: any, b: any) => a + b.dur, 0) - 8;
}
```

### 🚀 **Empowerment**

**What it means:** Empower users to make quicker, smarter, stress-free choices every day.

**How we implement it:**

- Proactive AI suggestions (not just reactive data display)
- Actionable insights with clear next steps
- Smart defaults that work out of the box
- Automation where appropriate
- Clear documentation so users understand capabilities

**Code example:**

```typescript
// ✅ GOOD: Actionable insight
interface Insight {
  type: "overcommitment" | "opportunity" | "conflict";
  message: string;
  actionSuggestion: string;
  confidence: number; // 0-1
}

// Example output:
// "You have 3 back-to-back meetings tomorrow.
//  Suggestion: Block 30 minutes after your 2pm meeting for a break."
```

---

## 📋 How to Contribute

### 1. **Find an Issue**

Browse our [GitHub Issues](https://github.com/PrivFlowHQ/PrivFlow/issues) for work:

- **Good First Issues:** Tagged `good first issue`
- **Phase 1 (Current):** Tagged `phase-1`
- **Priority:** `priority: critical`, `priority: high`, etc.
- **By Feature:** `security`, `ui/ux`, `enhancement`, `testing`

### 2. **Set Up Your Environment**

```bash
# Clone the repo
git clone https://github.com/PrivFlowHQ/PrivFlow.git
cd PrivFlow/PrivFlowApp

# Run automated onboarding
./onboard.sh       # macOS/Linux
# or
onboard.bat        # Windows

# Verify setup
npm run validate   # Should pass all checks
```

See [PrivFlowApp/README.md](./PrivFlowApp/README.md) for detailed setup instructions.

### 3. **Create a Feature Branch**

```bash
git checkout -b feature/your-name/brief-description
# Example: feature/john/google-calendar-oauth
```

### 4. **Write Code Following Our Standards**

See [Development Best Practices](#-development-best-practices) below.

### 5. **Test Thoroughly**

```bash
# Run tests
npm test

# Check coverage
npm run test:coverage

# Full validation
npm run validate   # type-check + lint + test
```

**Aim for 100% test coverage** for new code.

### 6. **Commit with Clear Messages**

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: add Google Calendar OAuth flow"
git commit -m "fix: resolve task completion sync issue"
git commit -m "docs: update CONTRIBUTING with CCCE examples"
git commit -m "test: add unit tests for EmailService"
```

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `perf`

### 7. **Create a Pull Request**

```bash
git push origin feature/your-name/brief-description
```

Then create a PR on GitHub with:

- **Clear title** (what was changed)
- **Description** (why it was changed, what problem it solves)
- **Testing** (how you tested it)
- **Screenshots** (if UI changes)
- **Related issues** (Closes #123)

---

## 💻 Development Best Practices

### Code Quality Standards

**We maintain ZERO warnings, ZERO errors:**

```bash
# Before EVERY commit:
npm run validate   # NON-NEGOTIABLE ✅
```

This runs:

- ✅ TypeScript type-check (strict mode)
- ✅ ESLint (with security rules)
- ✅ Jest tests (must pass 100%)
- ✅ Security audit (npm audit)

### Architecture Patterns

**Service Layer Pattern:**

```text
UI Layer (React Native)
       ↓
Service Layer (Business Logic)
       ↓
Database Layer (Realm - On-Device)
       ↓
Data Models (Schemas)
```

**Key Files:**

- `src/database.ts` - Realm configuration
- `src/models/` - Data schemas (CalendarEvent, Task, EmailMetadata)
- `src/services/` - Business logic (CalendarService, TaskService, EmailService)
- `src/__tests__/services/` - Unit tests

### Security & Privacy Requirements

**1. On-Device First:**

```typescript
// ✅ GOOD: Store locally
database.write(() => {
  database.create("Task", taskData);
});

// ❌ BAD: Send to cloud
await api.createTask(taskData);
```

**2. Email Metadata Only:**

```typescript
// ✅ GOOD: Privacy-first
interface EmailMetadata {
  from: string;
  subject: string;
  timestamp: Date;
  labels: string[];
  isRead: boolean;
}

// ❌ BAD: Privacy violation
interface Email {
  body: string; // Never store body content!
}
```

**3. Secure Logging:**

```typescript
// ✅ GOOD: Winston logger
import { logger } from "../utils/logger";
logger.info("Task created", { taskId: task.id });

// ❌ BAD: console.log
console.log("Task created:", task); // Leaks data in production
```

**4. Encryption:**

```typescript
// ✅ GOOD: Encrypted database
const config = {
  schema: [CalendarEvent, Task, EmailMetadata],
  encryptionKey: getEncryptionKey(), // AES-256
};
```

### Testing Philosophy

**Every feature needs:**

1. **Unit tests** - Test service methods in isolation
2. **Integration tests** - Test service + database interaction
3. **E2E tests** (Phase 2) - Test full user flows

**Example test structure:**

```typescript
describe("CalendarService", () => {
  beforeEach(() => {
    // Setup mock database
  });

  it("should create calendar event with all fields", () => {
    const event = calendarService.createEvent({
      /* ... */
    });
    expect(event.title).toBe("Team Meeting");
    expect(event.startTime).toBeDefined();
  });

  it("should throw error for invalid date range", () => {
    expect(() => {
      calendarService.createEvent({ startTime: future, endTime: past });
    }).toThrow("Invalid date range");
  });
});
```

### TypeScript Guidelines

**Use strict typing:**

```typescript
// ✅ GOOD: Explicit types
function getTasks(filter: TaskFilter): Task[] {
  return database
    .objects<Task>("Task")
    .filtered(filter.query)
    .sorted(filter.sortBy);
}

// ❌ BAD: Implicit any
function getTasks(filter?: any): any {
  return database.objects("Task").filtered(filter?.query);
}
```

**Avoid `any`:**

```typescript
// ✅ GOOD: Proper typing
interface TaskFilter {
  status?: "active" | "completed";
  priority?: "high" | "medium" | "low";
  dueDate?: Date;
}

// ❌ BAD: any type
function filterTasks(filter: any) {
  /* ... */
}
```

---

## 🏛️ Architecture Philosophy

### Privacy-First Design

**Every feature must answer:**

1. What data do we NEED? (Minimize!)
2. Where is it stored? (On-device!)
3. Who can access it? (Only the user!)
4. How long do we keep it? (User configurable!)

### AI Without Privacy Compromise

**How we use AI:**

- ✅ Anonymized patterns only (e.g., "meetings typically last 30 min")
- ✅ Aggregated statistics (e.g., "average email response time: 4 hours")
- ✅ No raw personal data sent to LLM
- ❌ Never: email bodies, calendar details, task content

### Performance Considerations

**Optimize for:**

- Fast app startup (<2 seconds)
- Smooth scrolling (60fps)
- Quick sync (background, non-blocking)
- Low memory footprint (<200MB)
- Battery efficiency

---

## 📚 Resources

### Documentation

- [Project README](./README.md) - Overview
- [PrivFlowApp README](./PrivFlowApp/README.md) - Setup
- [Development Guide](./PrivFlowApp/DEVELOPMENT.md) - Commands

### External APIs

- [React Native Docs](https://reactnative.dev/)
- [Realm Database](https://www.mongodb.com/docs/realm/)
- [Google Calendar API](https://developers.google.com/calendar)
- [Gmail API](https://developers.google.com/gmail/api)

### Communication

- **GitHub Issues** - Bug reports, feature requests
- **GitHub Discussions** - Architecture questions, ideas
- **Pull Requests** - Code reviews

---

## 🤖 Agentic Development Vision

### The Future We're Building

PrivFlow is pioneering a **fully autonomous development architecture** where AI agents handle end-to-end workflows while humans provide strategic oversight:

```
┌─────────────────────────────────────────────────────────────────┐
│                   Agentic Development Flow                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  📋 Issue Created                                                │
│       ↓                                                         │
│  🤖 AI Agent: Analyzes requirements, designs solution           │
│       ↓                                                         │
│  🔧 AI Agent: Implements code, writes tests                     │
│       ↓                                                         │
│  ✅ AI Agent: Runs validation, creates PR                       │
│       ↓                                                         │
│  👤 Human: Reviews for security, architecture, strategy         │
│       ↓                                                         │
│  🚀 Merged & Deployed                                           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Human Collaboration Focus

In this model, humans contribute where they add the most value:

| Human Role | Description |
|------------|-------------|
| 🎯 **Strategic Direction** | Product vision, feature prioritization |
| 🔒 **Security Oversight** | Audit encryption, review threat models |
| 🏗️ **Architecture Decisions** | System design, scalability planning |
| 🎨 **UX/Design Review** | User experience, accessibility |
| ✅ **Final Approval** | Merge decisions, release gates |

### Why This Matters for Contributors

- **Learn cutting-edge workflows** — Experience the future of software development
- **Higher-impact contributions** — Focus on the work that matters most
- **Faster iteration cycles** — AI handles the repetitive parts
- **Better code quality** — AI maintains consistency, humans ensure correctness

---

## ❓ FAQ

### Q: Why on-device storage instead of cloud?

**A:** User trust and privacy. We're solving the "I don't trust apps with my data" problem. By keeping everything local and only sending anonymized insights to AI, we build confidence and control (CCCE!).

### Q: How do we handle data sync across devices?

**A:** Phase 2 feature. Phase 1 is single-device focused. When we add sync, it'll be end-to-end encrypted with zero-knowledge architecture.

### Q: What if a user has years of data?

**A:** We focus on **recent, actionable data**:

- Default: Last 30 days
- User configurable: 7/30/90 days
- AI analyzes patterns, not individual items

### Q: Why React Native instead of native?

**A:** Speed to market + code reuse. We need to iterate fast in Phase 1. Native performance optimization comes later if needed.

### Q: What is "agentic development"?

**A:** It's our vision for the future of this project. AI agents will handle routine development tasks (implementation, testing, documentation) while human contributors focus on high-value oversight (security, architecture, strategy). This makes contributions more impactful and the development cycle faster.

---

## 🎉 Welcome to the Team

You're now part of building something that will genuinely help people take control of their digital lives. Every line of code you write contributes to:

- **Reducing stress** for people drowning in commitments
- **Saving time** by surfacing what truly matters
- **Empowering decisions** with data-driven insights
- **Protecting privacy** with our on-device approach
- **Pioneering the future** of AI-assisted development

**Let's build something amazing together!** 🚀

---

_Questions? Open a [GitHub Discussion](https://github.com/PrivFlowHQ/PrivFlow/discussions) or comment on a related issue._
