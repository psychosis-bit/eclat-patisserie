# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Visual Regression >> Customizer matches snapshot
- Location: tests\eclat-patisserie.spec.ts:575:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\customizer-page-firefox-desktop-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - navigation "Main navigation" [ref=e5]:
      - generic [ref=e6]:
        - link "ÉCLAT PATISSERIE - Home" [ref=e7] [cursor=pointer]:
          - /url: /
          - text: ÉCLAT PATISSERIE
        - generic [ref=e8]:
          - link "Home" [ref=e9] [cursor=pointer]:
            - /url: /
          - link "Our Cakes" [ref=e10] [cursor=pointer]:
            - /url: /cakes
          - link "Custom Orders" [ref=e11] [cursor=pointer]:
            - /url: ""
          - link "Our Story" [ref=e12] [cursor=pointer]:
            - /url: /#story
          - link "Contact" [ref=e13] [cursor=pointer]:
            - /url: /#contact
        - button "Shopping cart" [ref=e15]
  - main [ref=e21]:
    - generic [ref=e23]:
      - generic [ref=e24]:
        - generic [ref=e25]: Cake Customizer
        - heading "Design Your Masterpiece" [level=1] [ref=e26]
        - paragraph [ref=e27]: Bring your vision to life. Choose every detail and watch your dream cake take shape in real-time 3D.
      - generic [ref=e28]:
        - generic [ref=e35]:
          - generic [ref=e36]:
            - generic [ref=e37]: Estimated Price
            - generic [ref=e44]: $25.00
            - paragraph [ref=e45]: Includes 16 servings • 1 tier
          - generic [ref=e46]:
            - generic [ref=e47]:
              - generic [ref=e48]: Size & Structure
              - generic [ref=e54]:
                - paragraph [ref=e55]: "Size: Classic (8\") (8\")"
                - paragraph [ref=e56]: "Tiers: 1"
                - paragraph [ref=e57]: "Height: ~4\""
                - paragraph [ref=e58]: "Servings: 16"
            - generic [ref=e59]:
              - button "Reset" [ref=e60]
              - button "Add to Order" [ref=e65]
        - generic [ref=e71]:
          - generic [ref=e72]:
            - heading "Cake Size" [level=3] [ref=e78]
            - combobox [ref=e80]:
              - option "Intimate (6\") - 8 servings"
              - option "Classic (8\") - 16 servings" [selected]
              - option "Grand (10\") - 24 servings"
              - option "Two-Tier - 40 servings"
              - option "Three-Tier - 70 servings"
          - generic [ref=e81]:
            - heading "Number of Tiers" [level=3] [ref=e85]
            - generic [ref=e86]:
              - button "Single Tier" [ref=e87]
              - button "Two Tiers" [ref=e88]
              - button "Three Tiers" [ref=e89]
          - generic [ref=e90]:
            - heading "Cake Flavor" [level=3] [ref=e98]
            - combobox [ref=e100]:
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
          - generic [ref=e101]:
            - heading "Frosting Color" [level=3] [ref=e109]
            - generic [ref=e110]:
              - button "Ivory" [pressed] [ref=e111]
              - button "White" [ref=e115]
              - button "Blush Pink" [ref=e116]
              - button "Soft Peach" [ref=e117]
              - button "Lavender" [ref=e118]
              - button "Mint Green" [ref=e119]
              - button "Pale Blue" [ref=e120]
              - button "Gold" [ref=e121]
              - button "Rose Gold" [ref=e122]
              - button "Chocolate" [ref=e123]
          - generic [ref=e124]:
            - heading "Decoration Style" [level=3] [ref=e132]
            - combobox [ref=e134]:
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
          - generic [ref=e135]:
            - heading "Personalized Text" [level=3] [ref=e141]
            - textbox "Happy Birthday Sarah!" [ref=e143]
            - paragraph [ref=e144]: 0/30 characters
          - generic [ref=e145]:
            - heading "Optional Toppings" [level=3] [ref=e152]
            - generic [ref=e153]:
              - button "Fresh Berries" [ref=e154]
              - button "Edible Flowers" [ref=e155]
              - button "Gold Leaf" [ref=e156]
              - button "Chocolate Shards" [ref=e157]
              - button "Macerated Fruit" [ref=e158]
              - button "Candied Citrus" [ref=e159]
              - button "Toasted Nuts" [ref=e160]
              - button "Meringue Kisses" [ref=e161]
              - button "Macarons" [ref=e162]
              - button "Fresh Herbs" [ref=e163]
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
      |     ^ Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\customizer-page-firefox-desktop-win32.png, writing actual.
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