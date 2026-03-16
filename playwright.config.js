// @ts-check
import { chromium, defineConfig, devices } from "@playwright/test";
import { trace } from "node:console";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: "./tests",
  timeout: 40 * 1000,
  expect: {
    timeout: 5000,
  },

  reporter: "html",

  workers: 4,
  fullyParallel: false,
  retries: 2,

  use: {
    browserName: "chromium",
    headless: false,
    screenshot : 'on',
    trace: 'retain-on-failure',
    viewport: null,
    launchOptions: {
      args: ["--start-maximized"],
      slowMo: 500,
    },
  },
};
module.exports = config;
