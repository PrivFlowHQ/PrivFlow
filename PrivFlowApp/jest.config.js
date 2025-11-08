module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.js'],
  testMatch: [
    '**/__tests__/**/*.(test|spec).[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|realm|@realm|@react-navigation|react-native-gesture-handler|@react-native-async-storage)/)',
  ],
  moduleNameMapper: {
    '^realm$': '<rootDir>/__mocks__/realm.js',
  },
};
