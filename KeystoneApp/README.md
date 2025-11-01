# Keystone

This repository contains the mobile application for Keystone.

## Mission

Our mission is to provide a seamless and secure way for users to manage their digital identities and assets. We aim to build a user-centric application that simplifies the complexities of the digital world.

## Flow Diagram

*A flow diagram will be added here soon to illustrate the application's architecture and user journeys.*

## Getting Started

> **Note**: Make sure you have completed the [React Native Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Setup

For a quick setup, run the setup script from the root of the `KeystoneApp` directory:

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
