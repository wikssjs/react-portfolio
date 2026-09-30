const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests', testMatch: '**/*.spec.js', fullyParallel: true, workers: 2,
  use: { baseURL: 'http://127.0.0.1:3100', browserName: 'chromium',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined, args: ['--no-sandbox'] } },
  webServer: { command: process.env.E2E_PRODUCTION ? 'npm start -- --port 3100' : 'npm run dev -- --port 3100', url: 'http://127.0.0.1:3100', reuseExistingServer: !process.env.CI, timeout: 120000 },
});
