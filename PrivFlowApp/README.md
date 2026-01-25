# PrivFlow

> **Your Data. Your Insights. Your Empowerment.**
>
> *AI-powered clarity for all your data—making life more meaningful, confident, and stress-free.*

This repository contains the mobile application for PrivFlow.

## 🌟 Our Vision

**To unlock personal potential by transforming everyday data into a clear, confident, and controlled path to empowerment.**

PrivFlow uses AI to tackle all your data in one place—calendars, emails, finances, health, and more—giving you a holistic understanding of your life. We're starting with personal users who want to make their daily lives more meaningful and stress-free through data-driven insights. As we grow, we envision extending these capabilities to teams and enterprises, helping organizations understand their collective patterns while maintaining the same unwavering commitment to privacy and control.

## 💡 What We Do

We empower individuals to make quicker, more informed, and stress-free decisions by providing deep insights into their personal data. PrivFlow securely analyzes data from a variety of sources, including calendars, emails, financial institutions (like loans and mortgages), and lifestyle apps (like Strava), to identify patterns and behaviors—all powered by AI, with privacy at the core.

## Core Principles (CCCE)

* **Clarity:** Gain a crystal-clear understanding of your life's patterns and behaviors across all your data sources.
* **Control:** Maintain absolute control over your data with a privacy-first, on-device approach. Your data stays in your hands.
* **Confidence:** Make decisions with the confidence that comes from AI-powered, data-driven insights.
* **Empowerment:** Feel empowered to make quicker, smarter, and more stress-free choices that make your life more meaningful every day.

## Privacy and Data Security

We are committed to user privacy. All personal data is stored locally on the user's device. We only access the cloud for LLM-based analysis of recent data (e.g., the last few weeks or days) to learn user behavior and provide actionable insights, ensuring that the user is always in control of their information.

## 🤝 Built with Partnership

PrivFlow is the result of a unique collaboration between human vision and AI partnership. Created by **Sidharth Sharma** with **GitHub Copilot** as a development partner, this project represents our shared belief that technology should serve humanity by respecting privacy, empowering individuals, and making life more meaningful. Together, we're working to set an example of how AI can be used responsibly to change the world for the better—one person at a time.

## Flow Diagram

```mermaid
graph TD
    subgraph User's Device
        A[Calendar] --> B{PrivFlow App};
        C[Emails] --> B;
        D[Financial Apps] --> B;
        E[Strava] --> B;
        B -- "Analyzes Data Locally" --> F((On-Device Storage));
    end

    subgraph Cloud
        G[LLM Service]
    end

    F -- "Sends Anonymized Recent Data" --> G;
    G -- "Returns Insights" --> B;

    subgraph User Interface
        B -- "Presents Insights" --> H[Dashboard];
    end
```

## Rollout Plan

For details on our phased rollout, please see the [Rollout Plan](./docs/ROLLOUT_PLAN.md).

## Getting Started

> **Note**: Make sure you have completed the [React Native Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Setup

For a quick setup, run the setup script from the root of the `PrivFlowApp` directory:

```sh
./setup.sh
```

This will install all the necessary dependencies for the React Native application.

### Manual Installation

If you prefer to install dependencies manually, follow these steps:

#### 1. Install JavaScript Dependencies

```sh
# Using npm
npm install

# OR using Yarn
yarn install
```

#### 2. Install iOS Dependencies

For iOS, you need to install the CocoaPods dependencies.

```sh
# From the ios directory
cd ios
bundle install
bundle exec pod install
cd ..
```

### Running the Application

With the setup complete, you can run the application.

#### 1. Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

#### 2. Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

##### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

##### iOS

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

## Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page on the official React Native website.

---

## 🤝 Contributing

We welcome contributions! See the [main CONTRIBUTING.md](../CONTRIBUTING.md) for:

- Our CCCE principles (Clarity, Control, Confidence, Empowerment)
- Development best practices
- Code quality standards
- PR submission guidelines

**Quick validation before PR:**

```bash
npm run validate   # Must pass!
```

---

## 📚 More Documentation

- [Main README](../README.md) — Project overview & vision
- [DEVELOPMENT.md](./DEVELOPMENT.md) — Commands & workflow reference
- [AI_ARCHITECTURE.md](../AI_ARCHITECTURE.md) — AI system design
- [SECURITY_ARCHITECTURE.md](../SECURITY_ARCHITECTURE.md) — Security model

---

<p align="center">
  <strong>Part of the PrivFlow ecosystem</strong> 🌊
</p>
