# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> ÉCLAT PATISSERIE - Core Functionality >> Checkout Flow >> cart drawer checkout button works
- Location: tests\eclat-patisserie.spec.ts:322:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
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
            - img "Midnight Chocolate"
            - generic [ref=e93]:
              - generic [ref=e95]:
                - generic [ref=e96]:
                  - generic [ref=e97]:
                    - text: signature
                    - heading "Midnight Chocolate" [level=3] [ref=e98]
                  - generic [ref=e99]: Featured
                - paragraph [ref=e100]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                - generic [ref=e101]:
                  - generic [ref=e102]: Chocolate Lover
                  - generic [ref=e103]: Luxury
              - generic [ref=e104]:
                - generic [ref=e105]: $135
                - generic [ref=e106]:
                  - button "Add to Order" [ref=e107]
                  - button "View Details" [ref=e109]
            - generic [ref=e113]:
              - button "Add to favorites" [ref=e114]
              - button [ref=e117]
            - generic [ref=e124]:
              - generic [ref=e125]: ★
              - generic [ref=e126]: "4.9"
              - generic [ref=e127]: (98)
        - article [ref=e128]:
          - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e129] [cursor=pointer]:
            - /url: /cake/strawberry-elegance
            - img "Strawberry Elegance" [ref=e130]
            - generic [ref=e132]:
              - generic [ref=e134]:
                - generic [ref=e135]:
                  - generic [ref=e136]:
                    - text: signature
                    - heading "Strawberry Elegance" [level=3] [ref=e137]
                  - generic [ref=e138]: Featured
                - paragraph [ref=e139]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                - generic [ref=e140]:
                  - generic [ref=e141]: Seasonal
                  - generic [ref=e142]: Light
              - generic [ref=e143]:
                - generic [ref=e144]: $120
                - generic [ref=e145]:
                  - button "Add to Order" [ref=e146]
                  - button "View Details" [ref=e148]
            - generic [ref=e152]:
              - button "Add to favorites" [ref=e153]
              - button [ref=e156]
            - generic [ref=e163]:
              - generic [ref=e164]: ★
              - generic [ref=e165]: "4.8"
              - generic [ref=e166]: (112)
        - article [ref=e167]:
          - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e168] [cursor=pointer]:
            - /url: /cake/golden-bloom
            - img "Golden Bloom" [ref=e169]
            - generic [ref=e171]:
              - generic [ref=e173]:
                - generic [ref=e174]:
                  - generic [ref=e175]:
                    - text: signature
                    - heading "Golden Bloom" [level=3] [ref=e176]
                  - generic [ref=e177]: Featured
                - paragraph [ref=e178]: Vanilla sponge, edible gold decorations, floral design.
                - generic [ref=e179]:
                  - generic [ref=e180]: Wedding
                  - generic [ref=e181]: Luxury
                  - generic [ref=e182]: Floral
              - generic [ref=e183]:
                - generic [ref=e184]: $170
                - generic [ref=e185]:
                  - button "Add to Order" [ref=e186]
                  - button "View Details" [ref=e188]
            - generic [ref=e192]:
              - button "Add to favorites" [ref=e193]
              - button [ref=e196]
            - generic [ref=e203]:
              - generic [ref=e204]: ★
              - generic [ref=e205]: "4.9"
              - generic [ref=e206]: (76)
        - article [ref=e207]:
          - link "Royal Wedding wedding Royal Wedding Featured Multi-tier wedding cake, elegant white frosting, floral decorations. Wedding Masterpiece Custom $700 Add to Order View Details Add to favorites ★ 5 (43)" [ref=e208] [cursor=pointer]:
            - /url: /cake/royal-wedding
            - img "Royal Wedding" [ref=e209]
            - generic [ref=e211]:
              - generic [ref=e213]:
                - generic [ref=e214]:
                  - generic [ref=e215]:
                    - text: wedding
                    - heading "Royal Wedding" [level=3] [ref=e216]
                  - generic [ref=e217]: Featured
                - paragraph [ref=e218]: Multi-tier wedding cake, elegant white frosting, floral decorations.
                - generic [ref=e219]:
                  - generic [ref=e220]: Wedding
                  - generic [ref=e221]: Masterpiece
                  - generic [ref=e222]: Custom
              - generic [ref=e223]:
                - generic [ref=e224]: $700
                - generic [ref=e225]:
                  - button "Add to Order" [ref=e226]
                  - button "View Details" [ref=e228]
            - generic [ref=e232]:
              - button "Add to favorites" [ref=e233]
              - button [ref=e236]
            - generic [ref=e243]:
              - generic [ref=e244]: ★
              - generic [ref=e245]: "5"
              - generic [ref=e246]: (43)
        - article [ref=e247]:
          - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e248] [cursor=pointer]:
            - /url: /cake/pistachio-rose
            - img "Pistachio Rose" [ref=e249]
            - generic [ref=e251]:
              - generic [ref=e253]:
                - generic [ref=e254]:
                  - generic [ref=e255]:
                    - text: signature
                    - heading "Pistachio Rose" [level=3] [ref=e256]
                  - generic [ref=e257]: Featured
                - paragraph [ref=e258]: Pistachio dacquoise, rose ganache, exotic elegance.
                - generic [ref=e259]:
                  - generic [ref=e260]: Exotic
                  - generic [ref=e261]: Floral
                  - generic [ref=e262]: Nutty
              - generic [ref=e263]:
                - generic [ref=e264]: $145
                - generic [ref=e265]:
                  - button "Add to Order" [ref=e266]
                  - button "View Details" [ref=e268]
            - generic [ref=e272]:
              - button "Add to favorites" [ref=e273]
              - button [ref=e276]
            - generic [ref=e283]:
              - generic [ref=e284]: ★
              - generic [ref=e285]: "4.9"
              - generic [ref=e286]: (89)
        - article [ref=e287]:
          - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e288] [cursor=pointer]:
            - /url: /cake/raspberry-cloud
            - img "Raspberry Cloud" [ref=e289]
            - generic [ref=e291]:
              - generic [ref=e293]:
                - generic [ref=e295]:
                  - text: signature
                  - heading "Raspberry Cloud" [level=3] [ref=e296]
                - paragraph [ref=e297]: Raspberry mousse, light cream, minimalist appearance.
                - generic [ref=e298]:
                  - generic [ref=e299]: Light
                  - generic [ref=e300]: Fruity
                  - generic [ref=e301]: Modern
              - generic [ref=e302]:
                - generic [ref=e303]: $130
                - generic [ref=e304]:
                  - button "Add to Order" [ref=e305]
                  - button "View Details" [ref=e307]
            - generic [ref=e311]:
              - button "Add to favorites" [ref=e312]
              - button [ref=e315]
            - generic [ref=e322]:
              - generic [ref=e323]: ★
              - generic [ref=e324]: "4.7"
              - generic [ref=e325]: (54)
        - article [ref=e326]:
          - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e327] [cursor=pointer]:
            - /url: /cake/lemon-lavender
            - img "Lemon Lavender Dream" [ref=e328]
            - generic [ref=e330]:
              - generic [ref=e332]:
                - generic [ref=e334]:
                  - text: signature
                  - heading "Lemon Lavender Dream" [level=3] [ref=e335]
                - paragraph [ref=e336]: Lemon sponge, lavender ganache, botanical elegance.
                - generic [ref=e337]:
                  - generic [ref=e338]: Botanical
                  - generic [ref=e339]: Elegant
                  - generic [ref=e340]: Spring
              - generic [ref=e341]:
                - generic [ref=e342]: $115
                - generic [ref=e343]:
                  - button "Add to Order" [ref=e344]
                  - button "View Details" [ref=e346]
            - generic [ref=e350]:
              - button "Add to favorites" [ref=e351]
              - button [ref=e354]
            - generic [ref=e361]:
              - generic [ref=e362]: ★
              - generic [ref=e363]: "4.8"
              - generic [ref=e364]: (67)
        - article [ref=e365]:
          - link "Salted Caramel Praline signature Salted Caramel Praline Salted caramel, hazelnut praline, dark chocolate. Rich Decadent Caramel $125 Add to Order View Details Add to favorites ★ 4.8 (73)" [ref=e366] [cursor=pointer]:
            - /url: /cake/caramel-praline
            - img "Salted Caramel Praline"
            - generic [ref=e368]:
              - generic [ref=e370]:
                - generic [ref=e372]:
                  - text: signature
                  - heading "Salted Caramel Praline" [level=3] [ref=e373]
                - paragraph [ref=e374]: Salted caramel, hazelnut praline, dark chocolate.
                - generic [ref=e375]:
                  - generic [ref=e376]: Rich
                  - generic [ref=e377]: Decadent
                  - generic [ref=e378]: Caramel
              - generic [ref=e379]:
                - generic [ref=e380]: $125
                - generic [ref=e381]:
                  - button "Add to Order" [ref=e382]
                  - button "View Details" [ref=e384]
            - generic [ref=e388]:
              - button "Add to favorites" [ref=e389]
              - button [ref=e392]
            - generic [ref=e399]:
              - generic [ref=e400]: ★
              - generic [ref=e401]: "4.8"
              - generic [ref=e402]: (73)
      - generic [ref=e403]:
        - paragraph [ref=e404]: Looking for something truly unique? Design your own masterpiece.
        - link "CREATE YOUR CUSTOM CAKE" [ref=e405] [cursor=pointer]:
          - /url: /customizer
```

# Test source

```ts
  1   | /**
  2   |  * ÉCLAT PATISSERIE - Comprehensive E2E Tests
  3   |  * Tests cover: navigation, buttons, forms, responsiveness, console errors, screenshots
  4   |  */
  5   | import { test, expect, Page } from '@playwright/test';
  6   | 
  7   | // Test configuration
  8   | const BASE_URL = 'http://localhost:5173';
  9   | const VIEWPORTS = {
  10  |   desktop: { width: 1920, height: 1080 },
  11  |   tablet: { width: 1024, height: 1366 },
  12  |   mobile: { width: 393, height: 852 },
  13  |   mobileSmall: { width: 320, height: 568 },
  14  | };
  15  | 
  16  | // Helper: Wait for page to be fully loaded
  17  | async function waitForPageLoad(page: Page) {
> 18  |   await page.waitForLoadState('networkidle');
      |              ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
  19  |   await page.waitForLoadState('domcontentloaded');
  20  |   await page.waitForTimeout(500); // Small buffer for animations
  21  | }
  22  | 
  23  | // Helper: Check for console errors
  24  | async function checkConsoleErrors(page: Page): Promise<string[]> {
  25  |   const errors: string[] = [];
  26  |   page.on('console', msg => {
  27  |     if (msg.type() === 'error') {
  28  |       errors.push(msg.text());
  29  |     }
  30  |   });
  31  |   page.on('pageerror', error => {
  32  |     errors.push(error.message);
  33  |   });
  34  |   return errors;
  35  | }
  36  | 
  37  | // Helper: Take screenshot with timestamp
  38  | async function takeScreenshot(page: Page, name: string) {
  39  |   await page.screenshot({ 
  40  |     path: `tests/snapshots/${name}-${Date.now()}.png`,
  41  |     fullPage: true 
  42  |   });
  43  | }
  44  | 
  45  | test.describe('ÉCLAT PATISSERIE - Core Functionality', () => {
  46  |   test.beforeEach(async ({ page }) => {
  47  |     // Set up console error tracking
  48  |     page.on('console', msg => {
  49  |       if (msg.type() === 'error') {
  50  |         console.log(`🔴 Console Error: ${msg.text()}`);
  51  |       }
  52  |     });
  53  |     page.on('pageerror', error => {
  54  |       console.log(`🔴 Page Error: ${error.message}`);
  55  |     });
  56  |   });
  57  | 
  58  |   test.describe('Home Page', () => {
  59  |     test('loads successfully and displays hero section', async ({ page }) => {
  60  |       await page.goto('http://localhost:5173/');
  61  |       await waitForPageLoad(page);
  62  |       
  63  |       // Check hero section exists
  64  |       await expect(page.locator('h1')).toContainText('ARTISTRY YOU CAN TASTE');
  65  |       await expect(page.locator('p:has-text("Where imagination meets indulgence")').first()).toBeVisible();
  66  |       
  67  |       // Check CTA buttons
  68  |       await expect(page.locator('text=EXPLORE OUR CAKES')).toBeVisible();
  69  |       await expect(page.locator('text=CREATE YOUR CAKE')).toBeVisible();
  70  |       
  71  |       await takeScreenshot(page, 'home-page-hero');
  72  |     });
  73  | 
  74  |     test('navigation bar is visible and functional', async ({ page }) => {
  75  |       await page.goto('http://localhost:5173/');
  76  |       await waitForPageLoad(page);
  77  |       
  78  |       // Check logo (use first occurrence - the logo link)
  79  |       await expect(page.locator('text=ÉCLAT PATISSERIE').first()).toBeVisible();
  80  |       
  81  |       // Check navigation links (desktop)
  82  |       const navLinks = ['Home', 'Our Cakes', 'Custom Orders', 'Our Story', 'Contact'];
  83  |       for (const link of navLinks) {
  84  |         await expect(page.locator(`text=${link}`).first()).toBeVisible();
  85  |       }
  86  |       
  87  |       // Check cart icon
  88  |       await expect(page.locator('[aria-label*="Shopping cart"]').first()).toBeVisible();
  89  |     });
  90  | 
  91  |     test('feature strip displays correctly', async ({ page }) => {
  92  |       await page.goto('http://localhost:5173/');
  93  |       await waitForPageLoad(page);
  94  |       
  95  |       const features = ['Premium Ingredients', 'Handcrafted Daily', 'Custom Designs', 'Nationwide Delivery'];
  96  |       for (const feature of features) {
  97  |         // Use first() to avoid strict mode violation
  98  |         await expect(page.locator(`text=${feature}`).first()).toBeVisible();
  99  |       }
  100 |     });
  101 | 
  102 |     test('scroll indicator appears', async ({ page }) => {
  103 |       await page.goto('http://localhost:5173/');
  104 |       await waitForPageLoad(page);
  105 |       
  106 |       // Scroll down slightly
  107 |       await page.mouse.wheel(0, 100);
  108 |       await page.waitForTimeout(500);
  109 |       
  110 |       // Scroll indicator should be visible
  111 |       await expect(page.locator('text=Scroll to explore')).toBeVisible();
  112 |       await expect(page.locator('text=Scroll to discover')).toBeVisible();
  113 |     });
  114 |   });
  115 | 
  116 |   test.describe('Navigation', () => {
  117 |     test('navigation links work correctly', async ({ page }) => {
  118 |       await page.goto('http://localhost:5173/');
```