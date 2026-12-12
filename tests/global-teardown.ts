/**
 * Global teardown for Playwright tests
 * Runs once after all tests
 */
import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  console.log('🧹 Starting global test teardown...');
  console.log('✅ Global teardown complete');
}

export default globalTeardown;