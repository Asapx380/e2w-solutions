import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 30000,
  use: { baseURL: 'http://127.0.0.1:8772', headless: true },
  reporter: 'list',
  webServer: {
    command: 'node scripts/serve.mjs',
    url: 'http://127.0.0.1:8772',
    reuseExistingServer: !process.env.CI,
  },
});
