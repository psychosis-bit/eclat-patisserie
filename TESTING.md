# Playwright Testing Setup for ÉCLAT PATISSERIE

This document explains how to run and maintain the Playwright E2E test suite for the ÉCLAT PATISSERIE website.

## 📋 Overview

The test suite provides comprehensive end-to-end testing for the ÉCLAT PATISSERIE website including:

- **Functional Tests**: Navigation, buttons, forms, cart, checkout
- **Visual Regression**: Screenshot comparison across browsers
- **Responsive Testing**: Desktop, tablet, mobile (320px - 1920px)
- **Accessibility**: ARIA labels, heading hierarchy, alt text
- **Performance**: Page load times, 3D scene loading
- **Console Errors**: Automatic detection of browser console errors
- **Visual Regression**: Screenshot comparison with threshold

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- npm 9+
- Git

### Installation

```bash
# Install dependencies (includes Playwright)
npm install

# Install Playwright browsers
npx playwright install --with-deps
```

### Running Tests

```bash
# Start dev server (in separate terminal)
npm run dev

# Run all tests
npx playwright test

# Run specific browser
npx playwright test --project=chromium-desktop

# Run with UI mode (interactive)
npx playwright test --ui

# Run headed (visible browser)
npx playwright test --headed

# Run specific test file
npx playwright test tests/eclat-patisserie.spec.ts

# Run specific test
npx playwright test -g "Home page loads successfully"
```

---

## 🎭 Available Test Projects

| Project | Browser | Viewport | Device |
|---------|---------|----------|--------|
| `chromium-desktop` | Chromium | 1920×1080 | Desktop |
| `firefox-desktop` | Firefox | 1920×1080 | Desktop |
| `webkit-desktop` | WebKit | 1920×1080 | Desktop |
| `chromium-tablet` | Chromium | 1024×1366 | iPad Pro |
| `webkit-tablet` | WebKit | 1024×1366 | iPad Pro |
| `chromium-mobile` | Chromium | 393×852 | iPhone 15 Pro |
| `chromium-mobile-se` | Chromium | 375×667 | iPhone SE |
| `webkit-mobile` | WebKit | 393×852 | iPhone 15 Pro |
| `chromium-mobile-small` | Chromium | 320×568 | iPhone SE (small) |

### Run Specific Project

```bash
# Test specific viewport
npx playwright test --project=chromium-mobile

# Test multiple viewports
npx playwright test --project=chromium-desktop --project=chromium-mobile

# Test all desktop browsers
npx playwright test --project=chromium-desktop --project=firefox-desktop --project=webkit-desktop
```

---

## 🎯 Test Categories

### Core Functionality Tests
- Home page loads and displays correctly
- Navigation works (desktop + mobile menu)
- Cake cards display with images, prices, ratings
- Product detail pages load correctly
- Customizer 3D preview loads
- Shopping cart operations
- Checkout form validation
- Contact form submission

### Responsive Design Tests
- Desktop (1920×1080)
- Tablet (1024×1366)
- Mobile (393×852, 375×667)
- Small mobile (320×568)

### Accessibility Tests
- Heading hierarchy (h1 → h2 → h3)
- Image alt text presence
- Button accessible names
- Focus visible states
- Form labels and associations

### Visual Regression
- Home page snapshot
- Cakes page snapshot
- Customizer page snapshot
- Threshold: 0.2 (20% pixel difference allowed)

### Console Error Detection
- Monitors `console.error` and `pageerror` events
- Filters benign errors (favicon, ResizeObserver, extensions)
- Fails on critical JavaScript errors

### Performance Tests
- Home page load < 5s
- Cakes page load < 5s
- Customizer 3D load < 10s

### Form Interactions
- Contact form submission
- Customizer form interactions (size, tiers, flavor, color, text, toppings)
- Quantity selectors
- Form validation

---

## 🛠 Available Scripts

```bash
# Run all tests
npm run test

# Run with UI mode (interactive)
npm run test:ui

# Run headed (visible browser)
npm run test:headed

# Debug mode (step through)
npm run test:debug

# Generate report
npm run test:report

# Install/update browsers
npm run test:install
```

Add these to your `package.json` scripts:

```json
{
  "scripts": {
    "test": "playwright test",
    "test:ui": "playwright test --ui",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:report": "playwright show-report",
    "test:install": "playwright install --with-deps"
  }
}
```

---

## 📊 Reports & Artifacts

### HTML Report
```bash
npx playwright show-report
```
Opens interactive HTML report with:
- Test results by browser/viewport
- Screenshots on failure
- Trace viewer for debugging
- Timeline of test execution

### Artifacts Generated
| Artifact | Location | Description |
|----------|----------|-------------|
| HTML Report | `playwright-report/` | Interactive HTML report |
| JSON Results | `test-results/results.json` | Machine-readable results |
| JUnit XML | `test-results/results.xml` | CI/CD integration |
| Screenshots | `tests/snapshots/` | Visual regression baselines |
| Traces | `test-results/` | Debug traces on failure |

### Generated Reports
- **HTML Report**: `playwright-report/index.html`
- **JSON Summary**: `test-report/summary.json`
- **JUnit XML**: `test-report/junit.xml` (for CI/CD)
- **HTML Report**: `test-report/index.html` (custom styled)

---

## 🔧 Configuration

### Playwright Config (`playwright.config.ts`)

Key settings:
```typescript
{
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 30000,
  expect: { timeout: 10000 },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    // 9 projects across 3 browsers × 4 viewports
  ]
}
```

### Custom Test Utilities (`tests/utils.ts`)

Reusable helpers:
- `waitForPageLoad(page)`
- `clickElement(locator)`
- `fillField(locator, value)`
- `waitForToast(page)`
- `takeScreenshot(page, name)`
- `collectConsoleErrors(page)`
- `filterCriticalErrors(errors)`
- `fillForm(page, formData)`
- And more...

---

## 🔧 CI/CD Integration

### GitHub Actions (`.github/workflows/playwright.yml`)

Runs on:
- Push to `main`/`develop`
- Pull requests to `main`/`develop`
- Manual trigger (`workflow_dispatch`)

Jobs:
1. **test** - Matrix across 9 browser/viewport combinations
2. **visual-regression** - Runs on main branch only
3. **deploy-preview** - Deploys PR preview to Vercel
4. **deploy-production** - Deploys to production on main branch

### Required Secrets (Vercel)
```
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

### Optional Secrets
```
SLACK_WEBHOOK_URL (for failure notifications)
```

---

## 🎯 Writing New Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { waitForPageLoad, takeScreenshot } from '../utils';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/page-url');
    await waitForPageLoad(page);
  });

  test('should do something', async ({ page }) => {
    // Test implementation
    await expect(page.locator('selector')).toBeVisible();
    await takeScreenshot(page, 'test-name');
  });
});
```

### Best Practices

1. **Use `waitForPageLoad()`** after navigation
2. **Use `data-testid`** for reliable selectors
3. **Use `auto-waiting`** - Playwright auto-waits for elements
4. **Take screenshots** on important steps
3. **Use `test.step()`** for readable test output
4. **Group related tests** with `test.describe()`
4. **Clean up** with `test.afterEach()` if needed

### Selector Best Practices

```typescript
// Good - stable, semantic
page.locator('[data-testid="add-to-cart"]')
page.locator('button:has-text("Add to Order")')
page.locator('text=Add to Order')

// Avoid - brittle
page.locator('div > div > button:nth-child(3)')
page.locator('.css-1x2y3z4') // CSS modules/classes
```

---

## 🐛 Debugging

### Interactive Mode
```bash
npx playwright test --ui
```
Opens Playwright UI with test explorer, timeline, and live DOM inspection.

### Debug Mode
```bash
npx playwright test --debug
```
Opens browser with inspector, pauses at each step.

### Trace Viewer
```bash
npx playwright show-trace trace.zip
```
View complete trace with timeline, DOM snapshots, network, console.

### Debug Specific Test
```bash
npx playwright test --debug -g "test name"
```

### Headed Mode (visible browser)
```bash
npx playwright test --headed
```

### Slow Motion
```bash
npx playwright test --slow-mo=1000
```

---

## 📸 Visual Regression

### Updating Snapshots
```bash
# Update all snapshots
npx playwright test --update-snapshots

# Update specific test
npx playwright test --update-snapshots -g "Home page"
```

### Threshold Configuration
In `playwright.config.ts`:
```typescript
expect: {
  toHaveScreenshot: {
    maxDiffPixels: 100,
    threshold: 0.2,  // 20% pixel difference allowed
  },
}
```

---

## 🐛 Common Issues & Solutions

### Dev Server Not Starting
```bash
# Kill existing processes
taskkill /F /IM node.exe

# Restart
npm run dev
```

### Browser Not Found
```bash
npx playwright install --with-deps
```

### Tests Timing Out
- Increase timeout in `playwright.config.ts`
- Add `await page.waitForLoadState('networkidle')`
- Check for infinite loops in app code

### Flaky Tests
- Add `await page.waitForLoadState('networkidle')`
- Use `expect(locator).toBeVisible()` instead of manual waits
- Increase retry count in CI: `retries: 2`

### Screenshot Differences
- Check for dynamic content (dates, animations)
- Use `animations: 'disabled'` in screenshot options
- Mask dynamic areas with `mask: [locator]`

---

## 📁 File Structure

```
eclat-patisserie/
├── .github/workflows/playwright.yml  # CI/CD pipeline
├── playwright.config.ts              # Playwright configuration
├── tests/
│   ├── global-setup.ts              # Pre-test setup
│   ├── global-teardown.ts           # Post-test cleanup
│   ├── utils.ts                     # Test utilities
│   ├── eclat-patisserie.spec.ts     # Main test suite
│   ├── report-generator.ts          # Report generator
│   └── snapshots/                   # Visual regression baselines
├── TESTING.md                       # This file
└── package.json                     # Scripts & dependencies
```

---

## 📞 Support

For issues with the test suite:
1. Check `playwright-report/` for detailed failure info
2. Run with `--debug` flag for step-by-step debugging
3. Check GitHub Actions logs for CI failures
3. Review `test-results/results.json` for raw data

---

## 📄 License

Part of ÉCLAT PATISSERIE project. Internal use only.