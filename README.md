# Privflow

> AI-Powered Personal Data Intelligence Platform

## Mission

**To unlock personal potential by transforming everyday data into a clear, confident, and controlled path to empowerment.**

We're solving the **data fragmentation crisis**: Modern life scatters your calendar, emails, tasks, and activities across dozens of apps, leaving you overwhelmed and reactive. Privflow brings it all together with AI-powered insights that help you make quicker, more informed, and stress-free decisions.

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

This repository contains the source code for Privflow:

- **`/Privflow.Api`** - Backend API for the Privflow ecosystem *(Coming in Phase 2)*
- **`/PrivflowApp`** - React Native mobile app (iOS & Android) - **Phase 1 Active Development**

## Getting Started

### For New Developers

**Quick Onboarding (5-10 minutes):**

```bash
cd PrivflowApp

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

See the [PrivflowApp README](./PrivflowApp/README.md) for setup instructions and the [Contributing Guide](./CONTRIBUTING.md) for our mission, architecture, and how to contribute.

## 📋 Roadmap & Current Status

**Current Focus:** Phase 1 - Database Foundation & Core Integrations

See our [GitHub Issues](https://github.com/PrivflowHQ/Privflow/issues) for detailed roadmap:

- **Phase 0** (Foundation): Issues [#14](https://github.com/PrivflowHQ/Privflow/issues/14) (Encryption), [#38](https://github.com/PrivflowHQ/Privflow/issues/38) (Security Governance), [#24](https://github.com/PrivflowHQ/Privflow/issues/24) (Branding)
- **Phase 1** (MVP): Calendar/Email/Task integrations, UI components, AI insights
- **Priorities**: Tagged with `priority: critical`, `priority: high`, etc.

**Recent Progress:**

- ✅ [#1](https://github.com/PrivflowHQ/Privflow/issues/1) Database setup (Realm + AES-256 encryption)
- ✅ [#12](https://github.com/PrivflowHQ/Privflow/issues/12) CI/CD Pipeline with GitHub Actions
- ✅ Service layer with 60+ CRUD methods
- ✅ 44 unit tests (100% passing)

## � Documentation

- 📖 [Contributing Guide](./CONTRIBUTING.md) - **START HERE!** Mission, CCCE principles, how to contribute
- 🛠️ [PrivflowApp README](./PrivflowApp/README.md) - App setup and installation
- 💻 [Development Guide](./PrivflowApp/DEVELOPMENT.md) - Commands and workflow reference
- 📋 [GitHub Issues](https://github.com/PrivflowHQ/Privflow/issues) - Roadmap, features, bugs

### Legal & Privacy

- 🔒 [Privacy Policy](./docs/legal/PRIVACY_POLICY.md) - How we handle your data
- 📜 [Terms of Service](./docs/legal/TERMS_OF_SERVICE.md) - Terms governing app use
- 🍪 [Cookie Policy](./docs/legal/COOKIE_POLICY.md) - Cookie usage (web component)
- 📱 [App Store Submission Guide](./docs/APP_STORE_SUBMISSION.md) - Guide for app store submissions

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. Read the [Contributing Guide](./CONTRIBUTING.md) to understand our mission and CCCE principles
2. Browse [GitHub Issues](https://github.com/PrivflowHQ/Privflow/issues) for work (look for `good first issue` tag)
3. Set up your environment following [PrivflowApp README](./PrivflowApp/README.md)
4. Make changes and submit a PR following our [development workflow](./CONTRIBUTING.md#how-to-contribute)

**Quality Standards:** We maintain zero warnings, zero errors:

```bash
npm run validate    # Run before every commit!
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## License

MIT License - See [LICENSE](./LICENSE)

---

**Built with ❤️ for people drowning in digital clutter. Let's build something that genuinely helps.** 🌊
