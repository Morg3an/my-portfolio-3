import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;

// Tests the production build, which `bun run test:e2e` makes first.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${PORT}`,
    // Visitors have seen the opening, except in opening.spec.ts.
    storageState: { cookies: [], origins: [{ origin: `http://localhost:${PORT}`, localStorage: [{ name: 'opening-seen', value: '1' }] }] },
  },
  webServer: { command: `bun run start --port ${PORT}`, port: PORT, reuseExistingServer: false },
});
