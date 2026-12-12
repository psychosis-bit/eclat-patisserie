# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Visual Regression >> Customizer matches snapshot
- Location: tests\eclat-patisserie.spec.ts:575:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\customizer-page-chromium-mobile-small-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - navigation "Main navigation" [ref=e5]:
      - generic [ref=e6]:
        - link "ÉCLAT PATISSERIE - Home" [ref=e7]:
          - /url: /
          - text: ÉCLAT PATISSERIE
        - generic [ref=e8]:
          - button "Shopping cart" [ref=e9]
          - button "Open menu" [ref=e15]
  - main [ref=e17]:
    - generic [ref=e19]:
      - generic [ref=e20]:
        - generic [ref=e21]: Cake Customizer
        - heading "Design Your Masterpiece" [level=1] [ref=e22]
        - paragraph [ref=e23]: Bring your vision to life. Choose every detail and watch your dream cake take shape in real-time 3D.
      - generic [ref=e24]:
        - generic [ref=e31]:
          - generic [ref=e32]:
            - generic [ref=e33]: Estimated Price
            - generic [ref=e38]: $25.00
            - paragraph [ref=e39]: Includes 16 servings • 1 tier
          - generic [ref=e40]:
            - generic [ref=e41]:
              - generic [ref=e42]: Size & Structure
              - generic [ref=e48]:
                - paragraph [ref=e49]: "Size: Classic (8\") (8\")"
                - paragraph [ref=e50]: "Tiers: 1"
                - paragraph [ref=e51]: "Height: ~4\""
                - paragraph [ref=e52]: "Servings: 16"
            - generic [ref=e53]:
              - button "Reset" [ref=e54]
              - button "Add to Order" [ref=e59]
        - generic [ref=e65]:
          - generic [ref=e66]:
            - heading "Cake Size" [level=3] [ref=e72]
            - combobox [ref=e74]:
              - option "Intimate (6\") - 8 servings"
              - option "Classic (8\") - 16 servings" [selected]
              - option "Grand (10\") - 24 servings"
              - option "Two-Tier - 40 servings"
              - option "Three-Tier - 70 servings"
          - generic [ref=e75]:
            - heading "Number of Tiers" [level=3] [ref=e79]
            - generic [ref=e80]:
              - button "Single Tier" [ref=e81]
              - button "Two Tiers" [ref=e82]
              - button "Three Tiers" [ref=e83]
          - generic [ref=e84]:
            - heading "Cake Flavor" [level=3] [ref=e92]
            - combobox [ref=e94]:
              - option "Vanilla Bean" [selected]
              - option "Chocolate"
              - option "Red Velvet"
              - option "Lemon"
              - option "Strawberry"
              - option "Pistachio"
              - option "Salted Caramel"
              - option "Dark Chocolate 70%"
              - option "White Chocolate"
              - option "Honey Lavender"
          - generic [ref=e95]:
            - heading "Frosting Color" [level=3] [ref=e102]
            - generic [ref=e103]:
              - button "Ivory" [pressed] [ref=e104]
              - button "White" [ref=e108]
              - button "Blush Pink" [ref=e109]
              - button "Soft Peach" [ref=e110]
              - button "Lavender" [ref=e111]
              - button "Mint Green" [ref=e112]
              - button "Pale Blue" [ref=e113]
              - button "Gold" [ref=e114]
              - button "Rose Gold" [ref=e115]
              - button "Chocolate" [ref=e116]
          - generic [ref=e117]:
            - heading "Decoration Style" [level=3] [ref=e124]
            - combobox [ref=e126]:
              - option "Classic Swirls" [selected]
              - option "Fresh Flowers"
              - option "Gold Leaf Accents"
              - option "Minimalist"
              - option "Mirror Glaze"
              - option "Ruffled Fondant"
              - option "Sugar Flowers"
              - option "Geometric"
              - option "Naked/Semi-Naked"
              - option "Watercolor"
          - generic [ref=e127]:
            - heading "Personalized Text" [level=3] [ref=e131]
            - textbox "Happy Birthday Sarah!" [ref=e133]
            - paragraph [ref=e134]: 0/30 characters
          - generic [ref=e135]:
            - heading "Optional Toppings" [level=3] [ref=e140]
            - generic [ref=e141]:
              - button "Fresh Berries" [ref=e142]
              - button "Edible Flowers" [ref=e143]
              - button "Gold Leaf" [ref=e144]
              - button "Chocolate Shards" [ref=e145]
              - button "Macerated Fruit" [ref=e146]
              - button "Candied Citrus" [ref=e147]
              - button "Toasted Nuts" [ref=e148]
              - button "Meringue Kisses" [ref=e149]
              - button "Macarons" [ref=e150]
              - button "Fresh Herbs" [ref=e151]
```

# Test source

```ts
  480 |     expect(focused).toBeTruthy();
  481 |   });
  482 | });
  483 | 
  484 | test.describe('Console Error Detection', () => {
  485 |   test('No console errors on home page', async ({ page }) => {
  486 |     const errors: string[] = [];
  487 |     page.on('console', msg => {
  488 |       if (msg.type() === 'error') {
  489 |         errors.push(msg.text());
  490 |       }
  491 |     });
  492 |     page.on('pageerror', error => {
  493 |       errors.push(error.message);
  494 |     });
  495 |     
  496 |     await page.goto('http://localhost:5173/');
  497 |     await waitForPageLoad(page);
  498 |     
  499 |     // Filter out known benign errors
  500 |     const filteredErrors = errors.filter(e => 
  501 |       !e.includes('favicon') && 
  502 |       !e.includes('favicon.ico') &&
  503 |       !e.includes('Extension') &&
  504 |       !e.includes('cently:rd:site') &&
  505 |       !e.includes('defaultValue') &&
  506 |       !e.includes('selected') &&
  507 |       !e.includes('THREE.Clock') &&
  508 |       !e.includes('deprecated')
  509 |     );
  510 |     
  511 |     if (filteredErrors.length > 0) {
  512 |       console.log('Console errors found:', filteredErrors);
  513 |     }
  514 |     
  515 |     // Allow some known benign errors but fail on critical ones
  516 |     const criticalErrors = filteredErrors.filter(e => 
  517 |       !e.includes('favicon') && 
  518 |       !e.includes('ResizeObserver') &&
  519 |       !e.includes('non-passive')
  520 |     );
  521 |     
  522 |     expect(criticalErrors.length).toBe(0);
  523 |   });
  524 | 
  525 |   test('No console errors on cakes page', async ({ page }) => {
  526 |     const errors: string[] = [];
  527 |     page.on('console', msg => {
  528 |       if (msg.type() === 'error') errors.push(msg.text());
  529 |     });
  530 |     page.on('pageerror', error => errors.push(error.message));
  531 |     
  532 |     await page.goto('http://localhost:5173/cakes');
  533 |     await waitForPageLoad(page);
  534 |     
  535 |     const filteredErrors = errors.filter(e => 
  536 |       !e.includes('favicon') && 
  537 |       !e.includes('ResizeObserver') &&
  538 |       !e.includes('non-passive') &&
  539 |       !e.includes('defaultValue') &&
  540 |       !e.includes('selected') &&
  541 |       !e.includes('THREE.Clock') &&
  542 |       !e.includes('deprecated')
  543 |     );
  544 |     
  545 |     expect(filteredErrors.length).toBe(0);
  546 |   });
  547 | });
  548 | 
  549 | test.describe('Visual Regression', () => {
  550 |   test('Home page matches snapshot', async ({ page }) => {
  551 |     await page.goto('http://localhost:5173/');
  552 |     await waitForPageLoad(page);
  553 |     await page.waitForTimeout(2000); // Wait longer for animations to settle
  554 |     
  555 |     await expect(page).toHaveScreenshot('home-page.png', {
  556 |       fullPage: true,
  557 |       animations: 'disabled',
  558 |       threshold: 0.3, // Slightly higher threshold
  559 |       maxDiffPixels: 5000,
  560 |     });
  561 |   });
  562 | 
  563 |   test('Cakes page matches snapshot', async ({ page }) => {
  564 |     await page.goto('http://localhost:5173/cakes');
  565 |     await waitForPageLoad(page);
  566 |     await page.waitForTimeout(1000); // Wait for animations to settle
  567 |     
  568 |     await expect(page).toHaveScreenshot('cakes-page.png', {
  569 |       fullPage: true,
  570 |       animations: 'disabled',
  571 |       threshold: 0.2,
  572 |     });
  573 |   });
  574 | 
  575 |   test('Customizer matches snapshot', async ({ page }) => {
  576 |     await page.goto('http://localhost:5173/customizer');
  577 |     await waitForPageLoad(page);
  578 |     await page.waitForTimeout(3000); // Wait longer for animations to settle
  579 |     
> 580 |     await expect(page).toHaveScreenshot('customizer-page.png', {
      |     ^ Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\customizer-page-chromium-mobile-small-win32.png, writing actual.
  581 |       fullPage: true,
  582 |       animations: 'disabled',
  583 |       threshold: 0.3, // Slightly higher threshold
  584 |       maxDiffPixels: 500,
  585 |     });
  586 |   });
  587 | });
  588 | 
  589 | test.describe('Form Interactions', () => {
  590 |   test('Contact form submission', async ({ page }) => {
  591 |     await page.goto('http://localhost:5173/#contact');
  592 |     await waitForPageLoad(page);
  593 |     
  594 |     // Fill form with longer timeout - use correct IDs from Input component
  595 |     await page.fill('#full-name', 'Test User', { timeout: 30000 });
  596 |     await page.fill('#email-address', 'test@example.com', { timeout: 25000 });
  597 |     await page.fill('#message', 'Test message from automated test', { timeout: 25000 });
  598 |     
  599 |     // Submit
  600 |     await page.locator('button:has-text("Send Message")').first().click({ timeout: 30000 });
  601 |     await page.waitForTimeout(3000);
  602 |     
  603 |     // Check for success message (toast) - look for the message text
  604 |     await expect(page.locator('text=Thank you for your message')).toBeVisible({ timeout: 5000 });
  605 |   });
  606 | 
  607 |   test('Customizer form interactions', async ({ page }) => {
  608 |     await page.goto('http://localhost:5173/customizer');
  609 |     await waitForPageLoad(page);
  610 |     
  611 |     // Test size selector
  612 |     await page.selectOption('select:has-text("Select size")', { index: 1 });
  613 |     await page.waitForTimeout(500);
  614 |     
  615 |     // Test tier selector - use first() to avoid strict mode violation
  616 |     await page.locator('button:has-text("Two Tiers")').first().click({ timeout: 15000 });
  617 |     await page.waitForTimeout(500);
  618 |     
  619 |     // Test flavor selector
  620 |     await page.selectOption('select:has-text("Select flavor")', { index: 1 });
  621 |     await page.waitForTimeout(500);
  622 |     
  623 |     // Test frosting color - use aria-label since buttons have no text content
  624 |     await page.locator('button[aria-label="Blush Pink"]').first().click({ timeout: 15000 });
  625 |     await page.waitForTimeout(500);
  626 |     
  627 |     // Test decoration style
  628 |     await page.selectOption('select:has-text("Select style")', { index: 1 });
  629 |     await page.waitForTimeout(500);
  630 |     
  631 |     // Test personalized text
  632 |     await page.fill('input[placeholder*="Happy Birthday"]', 'Happy Birthday Sarah!', { timeout: 10000 });
  633 |     await page.waitForTimeout(500);
  634 |     
  635 |     // Test topping selection - use first() to avoid strict mode violation
  636 |     await page.locator('button:has-text("Fresh Berries")').first().click({ timeout: 15000 });
  637 |     await page.waitForTimeout(500);
  638 |     
  639 |     // Verify price updated - use correct selector
  640 |     const price = page.locator('span:has-text("Estimated Price")').first().locator('..').locator('..').locator('div.font-serif').first();
  641 |     await expect(price).toBeVisible({ timeout: 30000 });
  642 |   });
  643 | });
  644 | 
  645 | test.describe('Performance', () => {
  646 |   test('Home page loads within acceptable time', async ({ page }) => {
  647 |     const start = Date.now();
  648 |     await page.goto('http://localhost:5173/');
  649 |     await waitForPageLoad(page);
  650 |     const loadTime = Date.now() - start;
  651 |     
  652 |     // Should load within 10 seconds (3D hero cake takes time)
  653 |     expect(loadTime).toBeLessThan(10000);
  654 |   });
  655 | 
  656 |   test('Cakes page loads within acceptable time', async ({ page }) => {
  657 |     const start = Date.now();
  658 |     await page.goto('http://localhost:5173/cakes');
  659 |     await waitForPageLoad(page);
  660 |     const loadTime = Date.now() - start;
  661 |     
  662 |     expect(loadTime).toBeLessThan(10000);
  663 |   });
  664 | 
  665 |   test('Customizer loads 3D scene within acceptable time', async ({ page }) => {
  666 |     const start = Date.now();
  667 |     await page.goto('http://localhost:5173/customizer');
  668 |     await waitForPageLoad(page);
  669 |     const loadTime = Date.now() - start;
  670 |     
  671 |     // 3D scene might take longer
  672 |     expect(loadTime).toBeLessThan(15000);
  673 |   });
  674 | });
```