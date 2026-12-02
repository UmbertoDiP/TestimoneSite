import { defineConfig } from '@playwright/test';

// E2E della landing e delle pagine legali Testimone.
// Di default gira contro la produzione; `BASE_URL` permette di puntare a un deploy di prova.
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  fullyParallel: false,
  use: {
    baseURL: process.env.BASE_URL || 'https://shiftrecorder.pages.dev',
    channel: 'chrome',
    headless: true,
    colorScheme: 'light',
  },
});
