module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|realm|@realm)/)',
  ],
  moduleNameMapper: {
    '^realm$': '<rootDir>/__mocks__/realm.js',
  },
};
