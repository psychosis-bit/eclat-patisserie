/**
 * Test utilities and helpers for Playwright tests
 */

import { Page, Locator, expect } from '@playwright/test';

/**
 * Wait for page to be fully loaded
 */
export async function waitForPageLoad(page: Page, timeout = 5000): Promise<void> {
  await Promise.all([
    page.waitForLoadState('networkidle', { timeout }),
    page.waitForLoadState('domcontentloaded', { timeout }),
  });
  // Small buffer for animations
  await new Promise(resolve => setTimeout(resolve, 500));
}

/**
 * Wait for element to be visible and stable
 */
export async function waitForStable(
  locator: Locator,
  options: { timeout?: number; state?: 'visible' | 'hidden' | 'attached' | 'detached' } = {}
): Promise<void> {
  const { timeout = 5000, state = 'visible' } = options;
  await expect(locator).toBeVisible({ timeout });
}

/**
 * Wait for element and click
 */
export async function clickElement(locator: Locator, options: { timeout?: number } = {}): Promise<void> {
  const { timeout = 5000 } = options;
  await expect(locator).toBeVisible({ timeout });
  await locator.click({ timeout });
}

/**
 * Fill form field with validation
 */
export async function fillField(
  locator: Locator,
  value: string,
  options: { timeout?: number; clear?: boolean } = {}
): Promise<void> {
  const { timeout = 5000, clear = true } = options;
  await expect(locator).toBeVisible({ timeout });
  if (clear) {
    await locator.clear({ timeout });
  }
  await locator.fill(value, { timeout });
}

/**
 * Select option from dropdown
 */
export async function selectOption(
  locator: Locator,
  value: string | { label?: string; value?: string; index?: number },
  options: { timeout?: number } = {}
): Promise<void> {
  const { timeout = 5000 } = options;
  await expect(locator).toBeVisible({ timeout });
  await locator.selectOption(value, { timeout });
}

/**
 * Wait for toast/notification to appear
 */
export async function waitForToast(
  page: Page,
  options: { timeout?: number; text?: string } = {}
): Promise<void> {
  const { timeout = 5000 } = options;
  const toast = page.locator('[role="status"], [role="alert"], [class*="toast"], [class*="Toast"]');
  await expect(toast.first()).toBeVisible({ timeout });
}

/**
 * Scroll to element
 */
export async function scrollToElement(page: Page, locator: Locator): Promise<void> {
  await locator.scrollIntoViewIfNeeded();
  await new Promise(resolve => setTimeout(resolve, 300));
}

/**
 * Scroll page by amount
 */
export async function scrollPage(page: Page, x: number = 0, y: number = 500): Promise<void> {
  await page.mouse.wheel(x, y);
  await new Promise(resolve => setTimeout(resolve, 300));
}

/**
 * Take full page screenshot with timestamp
 */
export async function takeScreenshot(page: any, name: string): Promise<void> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({
    path: `tests/snapshots/${name}-${timestamp}.png`,
    fullPage: true,
  });
}

/**
 * Wait for element to be detached
 */
export async function waitForDetached(locator: Locator, timeout = 5000): Promise<void> {
  await expect(locator).toBeDetached({ timeout });
}

/**
 * Wait for network request to complete
 */
export async function waitForRequest(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 10000
): Promise<any> {
  return page.waitForResponse(
    response => typeof urlPattern === 'string' 
      ? response.url().includes(urlPattern)
      : urlPattern.test(response.url()),
    { timeout }
  );
}

/**
 * Wait for network request to finish
 */
export async function waitForResponse(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 10000
): Promise<any> {
  return page.waitForResponse(
    response => typeof urlPattern === 'string'
      ? response.url().includes(urlPattern)
      : urlPattern.test(response.url()),
    { timeout }
  );
}

/**
 * Get console errors
 */
export function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', error => {
    errors.push(error.message);
  });
  return errors;
}

/**
 * Get page errors
 */
export function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', error => {
    errors.push(error.message);
  });
  return errors;
}

/**
 * Filter console errors to only critical ones
 */
export function filterCriticalErrors(errors: string[]): string[] {
  return errors.filter(e => 
    !e.includes('favicon') &&
    !e.includes('favicon.ico') &&
    !e.includes('ResizeObserver') &&
    !e.includes('non-passive') &&
    !e.includes('ResizeObserver loop') &&
    !e.includes('Extension') &&
    !e.includes('cently:rd:site')
  );
}

/**
 * Fill form fields from object
 */
export async function fillForm(
  page: Page,
  formData: Record<string, string>,
  options: { timeout?: number } = {}
): Promise<void> {
  const { timeout = 5000 } = options;
  for (const [name, value] of Object.entries(formData)) {
    const locator = page.locator(`input[name="${name}"], textarea[name="${name}"], select[name="${name}"]`).first();
    if (await locator.isVisible({ timeout: 1000 }).catch(() => false)) {
      await locator.fill(value, { timeout });
    }
  }
}

/**
 * Click and wait for navigation
 */
export async function clickAndWaitForNavigation(
  page: Page,
  locator: Locator,
  options: { timeout?: number; waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' } = {}
): Promise<void> {
  const { timeout = 10000, waitUntil = 'networkidle' } = options;
  await Promise.all([
    page.waitForNavigation({ waitUntil, timeout }),
    locator.click({ timeout }),
  ]);
}

/**
 * Check if element is in viewport
 */
export async function isInViewport(page: Page, locator: Locator): Promise<boolean> {
  return locator.isVisible();
}

/**
 * Hover over element
 */
export async function hoverElement(locator: Locator, timeout = 5000): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await locator.hover({ timeout });
}

/**
 * Double click element
 */
export async function doubleClick(locator: Locator, timeout = 5000): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await locator.dblclick({ timeout });
}

/**
 * Right click element
 */
export async function rightClick(locator: Locator, timeout = 5000): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await locator.click({ button: 'right', timeout });
}

/**
 * Drag and drop
 */
export async function dragAndDrop(
  page: Page,
  source: Locator,
  target: Locator,
  timeout = 5000
): Promise<void> {
  await expect(source).toBeVisible({ timeout });
  await expect(target).toBeVisible({ timeout });
  await source.dragTo(target, { timeout });
}

/**
 * Wait for animation to complete
 */
export async function waitForAnimation(page: Page, selector: string, timeout = 5000): Promise<void> {
  await page.waitForFunction(
    (sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      const style = getComputedStyle(el);
      return style.animationPlayState !== 'running' && style.transitionProperty === 'none';
    },
    selector,
    { timeout }
  );
}

/**
 * Check if element is visible in viewport
 */
export async function isInViewport(page: Page, locator: Locator): Promise<boolean> {
  return page.evaluate((loc) => {
    const rect = loc.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }, await locator.elementHandle());
}

/**
 * Measure element dimensions
 */
export async function getElementDimensions(locator: Locator): Promise<{ width: number; height: number; x: number; y: number }> {
  return locator.evaluate((el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
      x: rect.x,
      y: rect.y,
    };
  });
}

/**
 * Generate test report summary
 */
export function generateTestSummary(results: {
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
}): string {
  const total = results.passed + results.failed + results.skipped;
  const passRate = total > 0 ? ((results.passed / total) * 100).toFixed(1) : '0';
  
  return `
Test Summary
============
Total: ${total}
Passed: ${results.passed}
Failed: ${results.failed}
Skipped: ${results.skipped}
Pass Rate: ${passRate}%
Duration: ${(results.duration / 1000).toFixed(2)}s
`;
}