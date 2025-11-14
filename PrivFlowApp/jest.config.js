module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.js'],
  testMatch: [
    '**/__tests__/**/*.(test|spec).[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],
  collectCoverage: true,
  coverageReporters: ['text', 'lcov', 'json-summary'],
  coverageDirectory: '<rootDir>/coverage',
  coveragePathIgnorePatterns: [
    // Ignore barrel and types-only files that don't execute at runtime
    '<rootDir>/src/.*/index\\.ts$',
    '<rootDir>/src/.*/types\\.ts$',
    // Specific barrels frequently showing 0% by design
    '<rootDir>/src/navigation/index\\.ts$',
    '<rootDir>/src/theme/index\\.ts$',
    '<rootDir>/src/components/shell/index\\.ts$',
    // Navigation glue files (layout-only): exclude to avoid skewing coverage
    '<rootDir>/src/navigation/MainTabNavigator\\.tsx$',
    '<rootDir>/src/navigation/stacks/.*\\.tsx$',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|realm|@realm|@react-native-async-storage|react-native-base64|@react-navigation)/)',
  ],
  moduleNameMapper: {
    '^realm$': '<rootDir>/__mocks__/realm.js',
    '@react-native-async-storage/async-storage': '<rootDir>/__mocks__/async-storage.js',
    'react-native-biometrics': '<rootDir>/__mocks__/react-native-biometrics.js',
    'react-native-vector-icons/MaterialCommunityIcons': '<rootDir>/__mocks__/react-native-vector-icons.js',
  },
};
