/*
 * For a detailed explanation regarding each configuration property and type check, visit:
 * https://jestjs.io/docs/configuration
 */

import type { Config } from 'jest';

const config: Config = {
  // Indicates whether the coverage information should be collected while executing the test
  collectCoverage: true,

  // An array of glob patterns indicating a set of files for which coverage information should be collected
  collectCoverageFrom: ['./src/**/*.ts', '!./src/**/*.test-d.ts'],

  // The directory where Jest should output its coverage files
  coverageDirectory: 'coverage',

  // An array of regexp pattern strings used to skip coverage collection
  coveragePathIgnorePatterns: ['/src/types\\.ts$'],

  // Indicates which provider should be used to instrument code for coverage
  coverageProvider: 'v8',

  // A list of reporter names that Jest uses when writing coverage reports
  coverageReporters: ['text', 'html'],

  // An object that configures minimum threshold enforcement for coverage results
  // TODO: Fix lack of coverage and restore to 100%
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 27.27,
      lines: 55,
      statements: 55,
    },
  },

  // Treat TypeScript files as ES modules
  extensionsToTreatAsEsm: ['.ts'],

  // Allow relative imports to use the `.js` extension that TypeScript requires
  // in ES modules, while resolving to the `.ts` source file
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },

  // A preset that is used as a base for Jest's configuration
  preset: 'ts-jest/presets/default-esm',

  // "resetMocks" resets all mocks, including mocked modules, to jest.fn(),
  // between each test case.
  resetMocks: true,

  // "restoreMocks" restores all mocks created using jest.spyOn to their
  // original implementations, between each test. It does not affect mocked
  // modules.
  restoreMocks: true,

  // Reduce the default test timeout from 5s to 2.5s
  testTimeout: 2500,

  // Use ts-jest's ESM mode
  transform: {
    '^.+\\.ts$': ['ts-jest', { useESM: true }],
  },
};

export default config;
