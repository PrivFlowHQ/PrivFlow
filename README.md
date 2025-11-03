# Datacove

> AI-Powered Personal Data Intelligence Platform

## Mission

**To unlock personal potential by transforming everyday data into a clear, confident, and controlled path to empowerment.**

We're solving the **data fragmentation crisis**: Modern life scatters your calendar, emails, tasks, and activities across dozens of apps, leaving you overwhelmed and reactive. Datacove brings it all together with AI-powered insights that help you make quicker, more informed, and stress-free decisions.

## The Problem We're Solving

- **Zero visibility** into patterns across your digital life
- **No intelligence** connecting dots between commitments and capacity  
- **Constant stress** from feeling overwhelmed instead of in control
- **Lost opportunities** because insights are buried in siloed data

## Our Approach: CCCE Principles

- **🔍 Clarity** - Crystal-clear understanding of your life's patterns
- **🎯 Control** - Privacy-first, on-device data storage (you own your data)
- **💪 Confidence** - Make decisions backed by data-driven insights
- **🚀 Empowerment** - Take control of your time, priorities, and potential

## Repository Structure

This repository contains the source code for Datacove:

- **`/Datacove.Api`** - Backend API for the Datacove ecosystem *(Coming in Phase 2)*
- **`/DatacoveApp`** - React Native mobile app (iOS & Android) - **Phase 1 Active Development**

## Getting Started

### For New Developers

**Quick Onboarding (5-10 minutes):**

```bash
cd DatacoveApp

# macOS/Linux
./onboard.sh

# Windows
onboard.bat
```

This automated script will:

- ✅ Install all dependencies
- ✅ Run validation checks
- ✅ Guide you through next steps

### For Detailed Setup

See the [DatacoveApp README](./DatacoveApp/README.md) for comprehensive setup instructions and the [Onboarding Guide](./DatacoveApp/docs/ONBOARDING.md) for understanding our mission, architecture, and how to contribute.

## Current Status: Phase 1 Development

**Timeline:** Q1 2026 (Started November 2025)

**Phase 1 Goal:** Build foundational data aggregation with Calendar, Email, and Tasks integrations + AI-powered insights.

**Progress:** 30% complete

- ✅ Database layer with encryption (Realm + AES-256)
- ✅ Service layer with 60+ CRUD methods
- ✅ 44 unit tests (100% passing)
- 🔄 Calendar integration (next)
- ⏳ Email integration
- ⏳ Tasks integration
- ⏳ AI insights engine

See [Phase 1 Progress Tracker](./DatacoveApp/docs/PHASE1_PROGRESS.md) for details.

## Key Documentation

- 📖 [DatacoveApp README](./DatacoveApp/README.md) - Project overview and setup
- 🎓 [Onboarding Guide](./DatacoveApp/docs/ONBOARDING.md) - New developer guide (START HERE!)
- 📊 [Phase 1 Progress](./DatacoveApp/docs/PHASE1_PROGRESS.md) - Current sprint status
- 🗺️ [Rollout Plan](./DatacoveApp/docs/ROLLOUT_PLAN.md) - Full product roadmap
- 💻 [Development Guide](./DatacoveApp/DEVELOPMENT.md) - Commands and workflow

## Contributing

We welcome contributions! To get started:

1. Read the [Onboarding Guide](./DatacoveApp/docs/ONBOARDING.md)
2. Check [GitHub Issues](https://github.com/DataCoveHQ/Datacove/issues) for tasks
3. Follow the development workflow in [DEVELOPMENT.md](./DatacoveApp/DEVELOPMENT.md)

**Quality Standards:** We maintain zero warnings, zero errors:

```bash
npm run validate    # Run before every commit!
```

## License

MIT License - See [LICENSE](./LICENSE)

---

**Built with ❤️ for people drowning in digital clutter. Let's build something that genuinely helps.** 🌊
