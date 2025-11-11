module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.js'],
  testMatch: [
    '**/__tests__/**/*.(test|spec).[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|realm|@realm|@react-native-async-storage|react-native-base64|@react-navigation)/)',
  ],
  moduleNameMapper: {
    '^realm$': '<rootDir>/__mocks__/realm.js',
    '@react-native-async-storage/async-storage': '<rootDir>/__mocks__/async-storage.js',
    'react-native-biometrics': '<rootDir>/__mocks__/react-native-biometrics.js',
  },
};
