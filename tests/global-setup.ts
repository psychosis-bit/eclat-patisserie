/**
 * Global setup for Playwright tests
 * Runs once before all tests
 */
import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting global test setup...');
  
  // Verify dev server is accessible
  const baseURL = config.projects[0]?.use?.baseURL || 'http://localhost:5173';
  
  try {
    const response = await fetch(baseURL, { method: 'HEAD' });
    if (response.ok) {
      console.log(`✅ Dev server is accessible at ${baseURL}`);
    } else {
      console.warn(`⚠️ Dev server returned ${response.status} at ${baseURL}`);
    }
  } catch (error) {
    console.error(`❌ Cannot reach dev server at ${baseURL}:`, error);
    throw new Error('Dev server not accessible. Run `npm run dev` first.');
  }
  
  console.log('✅ Global setup complete');
}

export default globalSetup;