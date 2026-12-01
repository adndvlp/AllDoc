import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir: './tests/asm-arm-preview',
  timeout: 45_000,
  workers: 2,
  reporter: 'dot',
  outputDir: 'test-results/asm-arm-preview',
  use: {baseURL: process.env.PLAYWRIGHT_BASE_URL, trace: 'retain-on-failure', reducedMotion: 'reduce'},
  projects: [
    {name: 'chromium', use: {browserName: 'chromium', viewport: {width: 1280, height: 800}}},
    {name: 'chromium-estrecho', use: {browserName: 'chromium', viewport: {width: 320, height: 568}}},
    {name: 'firefox', use: {browserName: 'firefox', viewport: {width: 1280, height: 800}}},
    {name: 'webkit', use: {browserName: 'webkit', viewport: {width: 1280, height: 800}}},
  ],
});
