import { defineConfig, devices } from "@playwright/test";

/**
 * Configuration of the end-to-end tests and of the accessibility scan.
 *
 * The page is served from a production build, because the budgets of the constitution
 * are measured on a production build and not on the development server.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry"
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } }
  ],
  webServer: {
    // The build is part of the command of the server, so the scenarios always run
    // against the current source and never against a build that is out of date.
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: false,
    timeout: 180000
  }
});
