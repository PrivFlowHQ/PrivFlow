module.exports = {
  root: true,
  extends: [
    '@react-native',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'prettier'],
  rules: {
    // Prettier integration
    'prettier/prettier': [
      'error',
      {
        singleQuote: true,
        trailingComma: 'all',
        arrowParens: 'avoid',
        endOfLine: 'auto',
      },
    ],

    // TypeScript specific
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',

    // General code quality
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-debugger': 'error',
    'prefer-const': 'warn',
    'no-var': 'error',
  },
  env: {
    jest: true,
    node: true,
  },
  ignorePatterns: [
    'node_modules/',
    'android/',
    'ios/',
    'coverage/',
    '*.config.js',
  ],
  overrides: [
    {
      files: [
        '**/__tests__/**/*.{ts,tsx,js,jsx}',
        '**/__mocks__/**/*.{ts,tsx,js,jsx}',
      ],
      rules: {
        '@typescript-eslint/no-require-imports': 'off',
        '@typescript-eslint/no-var-requires': 'off',
        // tests often attach fields/mocks dynamically; allow ts comments with expectation
        '@typescript-eslint/ban-ts-comment': [
          'warn',
          {
            'ts-ignore': true,
            'ts-expect-error': true,
            minimumDescriptionLength: 0,
          },
        ],
        // short-circuit expressions can be common in tests, but keep as error elsewhere
        'no-unused-expressions': 'off',
      },
    },
  ],
};
