import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for ÉCLAT PATISSERIE
 * Tests run against local dev server (http://localhost:5173)
 * or preview build (http://localhost:4173)
 */
export default defineConfig({
  // Test directory
  testDir: './tests',
  
  // Base URL for tests
  baseURL: 'http://localhost:5173',
  
  // Run tests in parallel
  fullyParallel: true,
  
  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,
  
  // Retry on CI only
  retries: process.env.CI ? 2 : 0,
  
  // Opt out of parallel tests on CI
  workers: process.env.CI ? 1 : undefined,
  
  // Reporter
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['line']
  ],
  
  // Global test timeout
  timeout: 30000,
  
  // Expect timeout
  expect: {
    timeout: 10000,
    toHaveScreenshot: {
      maxDiffPixels: 100,
      threshold: 0.2,
    },
  },
  
  // Global setup/teardown
  globalSetup: './tests/global-setup.ts',
  globalTeardown: './tests/global-teardown.ts',
  
  // Projects - test across browsers and viewports
  projects: [
    // Desktop browsers
    {
      name: 'chromium-desktop',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'firefox-desktop',
      use: { 
        ...devices['Desktop Firefox'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'webkit-desktop',
      use: { 
        ...devices['Desktop Safari'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    
    // Tablet viewports
    {
      name: 'chromium-tablet',
      use: { 
        ...devices['iPad Pro'],
        viewport: { width: 1024, height: 1366 },
      },
    },
    {
      name: 'webkit-tablet',
      use: { 
        ...devices['iPad Pro'],
        viewport: { width: 1024, height: 1366 },
      },
    },
    
    // Mobile viewports
    {
      name: 'chromium-mobile',
      use: { 
        ...devices['iPhone 15 Pro'],
        viewport: { width: 393, height: 852 },
      },
    },
    {
      name: 'chromium-mobile-se',
      use: { 
        ...devices['iPhone SE'],
        viewport: { width: 375, height: 667 },
      },
    },
    {
      name: 'webkit-mobile',
      use: { 
        ...devices['iPhone 15 Pro'],
        viewport: { width: 393, height: 852 },
      },
    },
    
    // Small mobile (320px)
    {
      name: 'chromium-mobile-small',
      use: { 
        ...devices['iPhone SE'],
        viewport: { width: 320, height: 568 },
      },
    },
  ],
  
  // Test against local dev server
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
    stdout: 'pipe',
    stderr: 'pipe',
    env: {
      ...process.env,
      NODE_ENV: 'development',
    },
  },
  
  // Screenshot directory
  snapshotDir: './tests/snapshots',
  
  // Output directory for test artifacts
  outputDir: 'test-results/',
});