module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // ui/: the widgets' pure helpers in ui/shared (no React) and the bundle check that the build runs.
  roots: ['<rootDir>/src', '<rootDir>/ui'],
  testMatch: ['**/__tests__/**/*.test.ts', '**/?(*.)+(spec|test).ts'],
  transform: {
    '^.+\\.ts$': 'ts-jest',
    '^.+\\.js$': '<rootDir>/scripts/jest-esm-compat.cjs',
  },
  // Compile real ESM code for Jest; do not mock away the new resource/wire checks.
  transformIgnorePatterns: [
    'node_modules/(?!(?:(?:@fastify/static/node_modules/)?content-disposition|@modelcontextprotocol/ext-apps)/)',
  ],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/mcp.ts',
    '!src/mcp-http-entry.ts',
    '!src/e2e/**',
  ],
  coverageDirectory: 'coverage',
  // json-summary feeds the CI job summary. text-summary keeps the pre-commit output short.
  coverageReporters: ['text-summary', 'json-summary', 'lcov', 'html'],
  // #144: upstream main had 90.68% of lines, 90.16% of statements, 86.56% of functions and
  // 85.37% of branches. This fork adds the modern bridge, the event hub and the workflow
  // surface, so its floor is recalibrated a little below the measured 2026-12-06 values.
  coverageThreshold: {
    global: { lines: 87, statements: 86, functions: 83, branches: 82 },
  },
  setupFiles: ['<rootDir>/jest.setup.cjs'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  verbose: true,
};
