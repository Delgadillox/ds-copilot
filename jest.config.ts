import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.base.json', isolatedModules: true }],
  },
  modulePathIgnorePatterns: ['<rootDir>/.*/dist/'],
  collectCoverage: true,
  collectCoverageFrom: ['packages/ds-lib/src/**/*.ts', '!packages/**/index.ts'],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    global: { branches: 60, functions: 60, lines: 65, statements: 65 },
  },
};

export default config;
