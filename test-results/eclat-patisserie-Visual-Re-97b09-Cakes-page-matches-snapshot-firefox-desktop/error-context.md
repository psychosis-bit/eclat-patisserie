# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Visual Regression >> Cakes page matches snapshot
- Location: tests\eclat-patisserie.spec.ts:563:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\cakes-page-firefox-desktop-win32.png, writing actual.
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
            - /url: ""
          - link "Custom Orders" [ref=e11] [cursor=pointer]:
            - /url: /customizer
          - link "Our Story" [ref=e12] [cursor=pointer]:
            - /url: /#story
          - link "Contact" [ref=e13] [cursor=pointer]:
            - /url: /#contact
        - button "Shopping cart" [ref=e15]
  - main [ref=e21]:
    - generic [ref=e23]:
      - generic [ref=e24]:
        - generic [ref=e25]: Our Complete Collection
        - heading "Discover Your Perfect Cake" [level=1] [ref=e26]
        - paragraph [ref=e27]: From intimate celebrations to grand occasions, find the cake that speaks to your moment.
      - generic [ref=e28]:
        - generic [ref=e29]:
          - combobox [ref=e31]:
            - option "All Cakes" [selected]
            - option "Signature"
            - option "Wedding"
            - option "Birthday"
            - option "Anniversary"
            - option "Graduation"
            - option "Corporate"
          - combobox [ref=e33]:
            - option "Featured First" [selected]
            - 'option "Price: Low to High"'
            - 'option "Price: High to Low"'
            - option "Highest Rated"
            - option "Newest"
        - generic [ref=e34]:
          - button "Grid view" [pressed] [ref=e35]
          - button "List view" [ref=e42]
      - list "Cake collection" [ref=e50]:
        - article [ref=e51]:
          - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e52] [cursor=pointer]:
            - /url: /cake/velvet-dream
            - img "Velvet Dream" [ref=e53]
            - generic [ref=e55]:
              - generic [ref=e57]:
                - generic [ref=e58]:
                  - generic [ref=e59]:
                    - text: signature
                    - heading "Velvet Dream" [level=3] [ref=e60]
                  - generic [ref=e61]: Featured
                - paragraph [ref=e62]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                - generic [ref=e63]:
                  - generic [ref=e64]: Bestseller
                  - generic [ref=e65]: Signature
              - generic [ref=e66]:
                - generic [ref=e67]: $110
                - generic [ref=e68]:
                  - button "Add to Order" [ref=e69]
                  - button "View Details" [ref=e71]
            - generic [ref=e75]:
              - button "Add to favorites" [ref=e76]
              - button [ref=e79]
            - generic [ref=e86]:
              - generic [ref=e87]: ★
              - generic [ref=e88]: "4.9"
              - generic [ref=e89]: (127)
        - article [ref=e90]:
          - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e91] [cursor=pointer]:
            - /url: /cake/midnight-chocolate
            - img "Midnight Chocolate" [ref=e92]
            - generic [ref=e94]:
              - generic [ref=e96]:
                - generic [ref=e97]:
                  - generic [ref=e98]:
                    - text: signature
                    - heading "Midnight Chocolate" [level=3] [ref=e99]
                  - generic [ref=e100]: Featured
                - paragraph [ref=e101]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                - generic [ref=e102]:
                  - generic [ref=e103]: Chocolate Lover
                  - generic [ref=e104]: Luxury
              - generic [ref=e105]:
                - generic [ref=e106]: $135
                - generic [ref=e107]:
                  - button "Add to Order" [ref=e108]
                  - button "View Details" [ref=e110]
            - generic [ref=e114]:
              - button "Add to favorites" [ref=e115]
              - button [ref=e118]
            - generic [ref=e125]:
              - generic [ref=e126]: ★
              - generic [ref=e127]: "4.9"
              - generic [ref=e128]: (98)
        - article [ref=e129]:
          - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e130] [cursor=pointer]:
            - /url: /cake/strawberry-elegance
            - img "Strawberry Elegance" [ref=e131]
            - generic [ref=e133]:
              - generic [ref=e135]:
                - generic [ref=e136]:
                  - generic [ref=e137]:
                    - text: signature
                    - heading "Strawberry Elegance" [level=3] [ref=e138]
                  - generic [ref=e139]: Featured
                - paragraph [ref=e140]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                - generic [ref=e141]:
                  - generic [ref=e142]: Seasonal
                  - generic [ref=e143]: Light
              - generic [ref=e144]:
                - generic [ref=e145]: $120
                - generic [ref=e146]:
                  - button "Add to Order" [ref=e147]
                  - button "View Details" [ref=e149]
            - generic [ref=e153]:
              - button "Add to favorites" [ref=e154]
              - button [ref=e157]
            - generic [ref=e164]:
              - generic [ref=e165]: ★
              - generic [ref=e166]: "4.8"
              - generic [ref=e167]: (112)
        - article [ref=e168]:
          - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e169] [cursor=pointer]:
            - /url: /cake/golden-bloom
            - img "Golden Bloom" [ref=e170]
            - generic [ref=e172]:
              - generic [ref=e174]:
                - generic [ref=e175]:
                  - generic [ref=e176]:
                    - text: signature
                    - heading "Golden Bloom" [level=3] [ref=e177]
                  - generic [ref=e178]: Featured
                - paragraph [ref=e179]: Vanilla sponge, edible gold decorations, floral design.
                - generic [ref=e180]:
                  - generic [ref=e181]: Wedding
                  - generic [ref=e182]: Luxury
                  - generic [ref=e183]: Floral
              - generic [ref=e184]:
                - generic [ref=e185]: $170
                - generic [ref=e186]:
                  - button "Add to Order" [ref=e187]
                  - button "View Details" [ref=e189]
            - generic [ref=e193]:
              - button "Add to favorites" [ref=e194]
              - button [ref=e197]
            - generic [ref=e204]:
              - generic [ref=e205]: ★
              - generic [ref=e206]: "4.9"
              - generic [ref=e207]: (76)
        - article [ref=e208]:
          - link "Royal Wedding wedding Royal Wedding Featured Multi-tier wedding cake, elegant white frosting, floral decorations. Wedding Masterpiece Custom $700 Add to Order View Details Add to favorites ★ 5 (43)" [ref=e209] [cursor=pointer]:
            - /url: /cake/royal-wedding
            - img "Royal Wedding" [ref=e210]
            - generic [ref=e212]:
              - generic [ref=e214]:
                - generic [ref=e215]:
                  - generic [ref=e216]:
                    - text: wedding
                    - heading "Royal Wedding" [level=3] [ref=e217]
                  - generic [ref=e218]: Featured
                - paragraph [ref=e219]: Multi-tier wedding cake, elegant white frosting, floral decorations.
                - generic [ref=e220]:
                  - generic [ref=e221]: Wedding
                  - generic [ref=e222]: Masterpiece
                  - generic [ref=e223]: Custom
              - generic [ref=e224]:
                - generic [ref=e225]: $700
                - generic [ref=e226]:
                  - button "Add to Order" [ref=e227]
                  - button "View Details" [ref=e229]
            - generic [ref=e233]:
              - button "Add to favorites" [ref=e234]
              - button [ref=e237]
            - generic [ref=e244]:
              - generic [ref=e245]: ★
              - generic [ref=e246]: "5"
              - generic [ref=e247]: (43)
        - article [ref=e248]:
          - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e249] [cursor=pointer]:
            - /url: /cake/pistachio-rose
            - img "Pistachio Rose" [ref=e250]
            - generic [ref=e252]:
              - generic [ref=e254]:
                - generic [ref=e255]:
                  - generic [ref=e256]:
                    - text: signature
                    - heading "Pistachio Rose" [level=3] [ref=e257]
                  - generic [ref=e258]: Featured
                - paragraph [ref=e259]: Pistachio dacquoise, rose ganache, exotic elegance.
                - generic [ref=e260]:
                  - generic [ref=e261]: Exotic
                  - generic [ref=e262]: Floral
                  - generic [ref=e263]: Nutty
              - generic [ref=e264]:
                - generic [ref=e265]: $145
                - generic [ref=e266]:
                  - button "Add to Order" [ref=e267]
                  - button "View Details" [ref=e269]
            - generic [ref=e273]:
              - button "Add to favorites" [ref=e274]
              - button [ref=e277]
            - generic [ref=e284]:
              - generic [ref=e285]: ★
              - generic [ref=e286]: "4.9"
              - generic [ref=e287]: (89)
        - article [ref=e288]:
          - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e289] [cursor=pointer]:
            - /url: /cake/raspberry-cloud
            - img "Raspberry Cloud" [ref=e290]
            - generic [ref=e292]:
              - generic [ref=e294]:
                - generic [ref=e296]:
                  - text: signature
                  - heading "Raspberry Cloud" [level=3] [ref=e297]
                - paragraph [ref=e298]: Raspberry mousse, light cream, minimalist appearance.
                - generic [ref=e299]:
                  - generic [ref=e300]: Light
                  - generic [ref=e301]: Fruity
                  - generic [ref=e302]: Modern
              - generic [ref=e303]:
                - generic [ref=e304]: $130
                - generic [ref=e305]:
                  - button "Add to Order" [ref=e306]
                  - button "View Details" [ref=e308]
            - generic [ref=e312]:
              - button "Add to favorites" [ref=e313]
              - button [ref=e316]
            - generic [ref=e323]:
              - generic [ref=e324]: ★
              - generic [ref=e325]: "4.7"
              - generic [ref=e326]: (54)
        - article [ref=e327]:
          - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e328] [cursor=pointer]:
            - /url: /cake/lemon-lavender
            - img "Lemon Lavender Dream" [ref=e329]
            - generic [ref=e331]:
              - generic [ref=e333]:
                - generic [ref=e335]:
                  - text: signature
                  - heading "Lemon Lavender Dream" [level=3] [ref=e336]
                - paragraph [ref=e337]: Lemon sponge, lavender ganache, botanical elegance.
                - generic [ref=e338]:
                  - generic [ref=e339]: Botanical
                  - generic [ref=e340]: Elegant
                  - generic [ref=e341]: Spring
              - generic [ref=e342]:
                - generic [ref=e343]: $115
                - generic [ref=e344]:
                  - button "Add to Order" [ref=e345]
                  - button "View Details" [ref=e347]
            - generic [ref=e351]:
              - button "Add to favorites" [ref=e352]
              - button [ref=e355]
            - generic [ref=e362]:
              - generic [ref=e363]: ★
              - generic [ref=e364]: "4.8"
              - generic [ref=e365]: (67)
        - article [ref=e366]:
          - link "Salted Caramel Praline signature Salted Caramel Praline Salted caramel, hazelnut praline, dark chocolate. Rich Decadent Caramel $125 Add to Order View Details Add to favorites ★ 4.8 (73)" [ref=e367] [cursor=pointer]:
            - /url: /cake/caramel-praline
            - img "Salted Caramel Praline" [ref=e368]
            - generic [ref=e370]:
              - generic [ref=e372]:
                - generic [ref=e374]:
                  - text: signature
                  - heading "Salted Caramel Praline" [level=3] [ref=e375]
                - paragraph [ref=e376]: Salted caramel, hazelnut praline, dark chocolate.
                - generic [ref=e377]:
                  - generic [ref=e378]: Rich
                  - generic [ref=e379]: Decadent
                  - generic [ref=e380]: Caramel
              - generic [ref=e381]:
                - generic [ref=e382]: $125
                - generic [ref=e383]:
                  - button "Add to Order" [ref=e384]
                  - button "View Details" [ref=e386]
            - generic [ref=e390]:
              - button "Add to favorites" [ref=e391]
              - button [ref=e394]
            - generic [ref=e401]:
              - generic [ref=e402]: ★
              - generic [ref=e403]: "4.8"
              - generic [ref=e404]: (73)
      - generic [ref=e405]:
        - paragraph [ref=e406]: Looking for something truly unique? Design your own masterpiece.
        - link "CREATE YOUR CUSTOM CAKE" [ref=e407] [cursor=pointer]:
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
      |     ^ Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\cakes-page-firefox-desktop-win32.png, writing actual.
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