import { defineConfig } from '@playwright/test'

const appUrl = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './tests',
  use: { baseURL: appUrl, browserName: 'chromium' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: appUrl,
  },
})
