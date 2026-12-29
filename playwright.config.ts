import { defineConfig, devices } from "@playwright/test";

const desktop = { viewport: { width: 1440, height: 900 } };

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : 6,
  use: { baseURL: "http://localhost:4173", locale: "id-ID", trace: "retain-on-failure" },
  webServer: {
    command: "pnpm build && pnpm preview --port 4173 --strictPort",
    url: "http://localhost:4173",
    reuseExistingServer: false,
  },
  projects: [
    { name: "chrome", use: { ...devices["Desktop Chrome"], ...desktop } },
    {
      name: "firefox",
      testMatch: "browsers.*",
      use: { ...devices["Desktop Firefox"], ...desktop },
    },
    { name: "iphone", testMatch: "browsers.*", use: devices["iPhone 14"] },
  ],
});
