# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Visual Regression >> Cakes page matches snapshot
- Location: tests\eclat-patisserie.spec.ts:563:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\cakes-page-chromium-mobile-win32.png, writing actual.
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
        - generic [ref=e21]: Our Complete Collection
        - heading "Discover Your Perfect Cake" [level=1] [ref=e22]
        - paragraph [ref=e23]: From intimate celebrations to grand occasions, find the cake that speaks to your moment.
      - generic [ref=e24]:
        - generic [ref=e25]:
          - combobox [ref=e27]:
            - option "All Cakes" [selected]
            - option "Signature"
            - option "Wedding"
            - option "Birthday"
            - option "Anniversary"
            - option "Graduation"
            - option "Corporate"
          - combobox [ref=e29]:
            - option "Featured First" [selected]
            - 'option "Price: Low to High"'
            - 'option "Price: High to Low"'
            - option "Highest Rated"
            - option "Newest"
        - generic [ref=e30]:
          - button "Grid view" [pressed] [ref=e31]
          - button "List view" [ref=e34]
      - list "Cake collection" [ref=e36]:
        - article [ref=e37]:
          - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e38]:
            - /url: /cake/velvet-dream
            - img "Velvet Dream" [ref=e39]
            - generic [ref=e41]:
              - generic [ref=e43]:
                - generic [ref=e44]:
                  - generic [ref=e45]:
                    - text: signature
                    - heading "Velvet Dream" [level=3] [ref=e46]
                  - generic [ref=e47]: Featured
                - paragraph [ref=e48]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                - generic [ref=e49]:
                  - generic [ref=e50]: Bestseller
                  - generic [ref=e51]: Signature
              - generic [ref=e52]:
                - generic [ref=e53]: $110
                - generic [ref=e54]:
                  - button "Add to Order" [ref=e55]
                  - button "View Details" [ref=e57]
            - generic [ref=e61]:
              - button "Add to favorites" [ref=e62]
              - button [ref=e65]
            - generic [ref=e72]:
              - generic [ref=e73]: ★
              - generic [ref=e74]: "4.9"
              - generic [ref=e75]: (127)
        - article [ref=e76]:
          - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e77]:
            - /url: /cake/midnight-chocolate
            - img "Midnight Chocolate" [ref=e78]
            - generic [ref=e80]:
              - generic [ref=e82]:
                - generic [ref=e83]:
                  - generic [ref=e84]:
                    - text: signature
                    - heading "Midnight Chocolate" [level=3] [ref=e85]
                  - generic [ref=e86]: Featured
                - paragraph [ref=e87]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                - generic [ref=e88]:
                  - generic [ref=e89]: Chocolate Lover
                  - generic [ref=e90]: Luxury
              - generic [ref=e91]:
                - generic [ref=e92]: $135
                - generic [ref=e93]:
                  - button "Add to Order" [ref=e94]
                  - button "View Details" [ref=e96]
            - generic [ref=e100]:
              - button "Add to favorites" [ref=e101]
              - button [ref=e104]
            - generic [ref=e111]:
              - generic [ref=e112]: ★
              - generic [ref=e113]: "4.9"
              - generic [ref=e114]: (98)
        - article [ref=e115]:
          - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e116]:
            - /url: /cake/strawberry-elegance
            - img "Strawberry Elegance" [ref=e117]
            - generic [ref=e119]:
              - generic [ref=e121]:
                - generic [ref=e122]:
                  - generic [ref=e123]:
                    - text: signature
                    - heading "Strawberry Elegance" [level=3] [ref=e124]
                  - generic [ref=e125]: Featured
                - paragraph [ref=e126]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                - generic [ref=e127]:
                  - generic [ref=e128]: Seasonal
                  - generic [ref=e129]: Light
              - generic [ref=e130]:
                - generic [ref=e131]: $120
                - generic [ref=e132]:
                  - button "Add to Order" [ref=e133]
                  - button "View Details" [ref=e135]
            - generic [ref=e139]:
              - button "Add to favorites" [ref=e140]
              - button [ref=e143]
            - generic [ref=e150]:
              - generic [ref=e151]: ★
              - generic [ref=e152]: "4.8"
              - generic [ref=e153]: (112)
        - article [ref=e154]:
          - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e155]:
            - /url: /cake/golden-bloom
            - img "Golden Bloom"
            - generic [ref=e157]:
              - generic [ref=e159]:
                - generic [ref=e160]:
                  - generic [ref=e161]:
                    - text: signature
                    - heading "Golden Bloom" [level=3] [ref=e162]
                  - generic [ref=e163]: Featured
                - paragraph [ref=e164]: Vanilla sponge, edible gold decorations, floral design.
                - generic [ref=e165]:
                  - generic [ref=e166]: Wedding
                  - generic [ref=e167]: Luxury
                  - generic [ref=e168]: Floral
              - generic [ref=e169]:
                - generic [ref=e170]: $170
                - generic [ref=e171]:
                  - button "Add to Order" [ref=e172]
                  - button "View Details" [ref=e174]
            - generic [ref=e178]:
              - button "Add to favorites" [ref=e179]
              - button [ref=e182]
            - generic [ref=e189]:
              - generic [ref=e190]: ★
              - generic [ref=e191]: "4.9"
              - generic [ref=e192]: (76)
        - article [ref=e193]:
          - link "Royal Wedding wedding Royal Wedding Featured Multi-tier wedding cake, elegant white frosting, floral decorations. Wedding Masterpiece Custom $700 Add to Order View Details Add to favorites ★ 5 (43)" [ref=e194]:
            - /url: /cake/royal-wedding
            - img "Royal Wedding"
            - generic [ref=e196]:
              - generic [ref=e198]:
                - generic [ref=e199]:
                  - generic [ref=e200]:
                    - text: wedding
                    - heading "Royal Wedding" [level=3] [ref=e201]
                  - generic [ref=e202]: Featured
                - paragraph [ref=e203]: Multi-tier wedding cake, elegant white frosting, floral decorations.
                - generic [ref=e204]:
                  - generic [ref=e205]: Wedding
                  - generic [ref=e206]: Masterpiece
                  - generic [ref=e207]: Custom
              - generic [ref=e208]:
                - generic [ref=e209]: $700
                - generic [ref=e210]:
                  - button "Add to Order" [ref=e211]
                  - button "View Details" [ref=e213]
            - generic [ref=e217]:
              - button "Add to favorites" [ref=e218]
              - button [ref=e221]
            - generic [ref=e228]:
              - generic [ref=e229]: ★
              - generic [ref=e230]: "5"
              - generic [ref=e231]: (43)
        - article [ref=e232]:
          - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e233]:
            - /url: /cake/pistachio-rose
            - img "Pistachio Rose"
            - generic [ref=e235]:
              - generic [ref=e237]:
                - generic [ref=e238]:
                  - generic [ref=e239]:
                    - text: signature
                    - heading "Pistachio Rose" [level=3] [ref=e240]
                  - generic [ref=e241]: Featured
                - paragraph [ref=e242]: Pistachio dacquoise, rose ganache, exotic elegance.
                - generic [ref=e243]:
                  - generic [ref=e244]: Exotic
                  - generic [ref=e245]: Floral
                  - generic [ref=e246]: Nutty
              - generic [ref=e247]:
                - generic [ref=e248]: $145
                - generic [ref=e249]:
                  - button "Add to Order" [ref=e250]
                  - button "View Details" [ref=e252]
            - generic [ref=e256]:
              - button "Add to favorites" [ref=e257]
              - button [ref=e260]
            - generic [ref=e267]:
              - generic [ref=e268]: ★
              - generic [ref=e269]: "4.9"
              - generic [ref=e270]: (89)
        - article [ref=e271]:
          - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e272]:
            - /url: /cake/raspberry-cloud
            - img "Raspberry Cloud" [ref=e273]
            - generic [ref=e275]:
              - generic [ref=e277]:
                - generic [ref=e279]:
                  - text: signature
                  - heading "Raspberry Cloud" [level=3] [ref=e280]
                - paragraph [ref=e281]: Raspberry mousse, light cream, minimalist appearance.
                - generic [ref=e282]:
                  - generic [ref=e283]: Light
                  - generic [ref=e284]: Fruity
                  - generic [ref=e285]: Modern
              - generic [ref=e286]:
                - generic [ref=e287]: $130
                - generic [ref=e288]:
                  - button "Add to Order" [ref=e289]
                  - button "View Details" [ref=e291]
            - generic [ref=e295]:
              - button "Add to favorites" [ref=e296]
              - button [ref=e299]
            - generic [ref=e306]:
              - generic [ref=e307]: ★
              - generic [ref=e308]: "4.7"
              - generic [ref=e309]: (54)
        - article [ref=e310]:
          - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e311]:
            - /url: /cake/lemon-lavender
            - img "Lemon Lavender Dream" [ref=e312]
            - generic [ref=e314]:
              - generic [ref=e316]:
                - generic [ref=e318]:
                  - text: signature
                  - heading "Lemon Lavender Dream" [level=3] [ref=e319]
                - paragraph [ref=e320]: Lemon sponge, lavender ganache, botanical elegance.
                - generic [ref=e321]:
                  - generic [ref=e322]: Botanical
                  - generic [ref=e323]: Elegant
                  - generic [ref=e324]: Spring
              - generic [ref=e325]:
                - generic [ref=e326]: $115
                - generic [ref=e327]:
                  - button "Add to Order" [ref=e328]
                  - button "View Details" [ref=e330]
            - generic [ref=e334]:
              - button "Add to favorites" [ref=e335]
              - button [ref=e338]
            - generic [ref=e345]:
              - generic [ref=e346]: ★
              - generic [ref=e347]: "4.8"
              - generic [ref=e348]: (67)
        - article [ref=e349]:
          - link "Salted Caramel Praline signature Salted Caramel Praline Salted caramel, hazelnut praline, dark chocolate. Rich Decadent Caramel $125 Add to Order View Details Add to favorites ★ 4.8 (73)" [ref=e350]:
            - /url: /cake/caramel-praline
            - img "Salted Caramel Praline" [ref=e351]
            - generic [ref=e353]:
              - generic [ref=e355]:
                - generic [ref=e357]:
                  - text: signature
                  - heading "Salted Caramel Praline" [level=3] [ref=e358]
                - paragraph [ref=e359]: Salted caramel, hazelnut praline, dark chocolate.
                - generic [ref=e360]:
                  - generic [ref=e361]: Rich
                  - generic [ref=e362]: Decadent
                  - generic [ref=e363]: Caramel
              - generic [ref=e364]:
                - generic [ref=e365]: $125
                - generic [ref=e366]:
                  - button "Add to Order" [ref=e367]
                  - button "View Details" [ref=e369]
            - generic [ref=e373]:
              - button "Add to favorites" [ref=e374]
              - button [ref=e377]
            - generic [ref=e384]:
              - generic [ref=e385]: ★
              - generic [ref=e386]: "4.8"
              - generic [ref=e387]: (73)
      - generic [ref=e388]:
        - paragraph [ref=e389]: Looking for something truly unique? Design your own masterpiece.
        - link "CREATE YOUR CUSTOM CAKE" [ref=e390]:
          - /url: /customizer
```

# Test source

```ts
  468 |   });
  469 | 
  470 |   test('Focus visible on interactive elements', async ({ page }) => {
  471 |     await page.goto('http://localhost:5173/');
  472 |     await waitForPageLoad(page);
  473 |     
  474 |     // Tab through elements
  475 |     await page.keyboard.press('Tab');
  476 |     await page.waitForTimeout(100);
  477 |     
  478 |     // Check focus is visible
  479 |     const focused = await page.evaluate(() => document.activeElement?.tagName);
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
> 568 |     await expect(page).toHaveScreenshot('cakes-page.png', {
      |     ^ Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\cakes-page-chromium-mobile-win32.png, writing actual.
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
  580 |     await expect(page).toHaveScreenshot('customizer-page.png', {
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
```