import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3000);
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

/**
 * Design tests run in the installed Chrome (no browser download needed).
 * Set PW_CHANNEL="" to use Playwright's own Chromium instead
 * (after `npx playwright install chromium`).
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["list"]],
  timeout: 60_000,
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL ?? "chrome",
    reducedMotion: "reduce",
  },
  webServer: {
    command: `npx next dev -p ${PORT}`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
