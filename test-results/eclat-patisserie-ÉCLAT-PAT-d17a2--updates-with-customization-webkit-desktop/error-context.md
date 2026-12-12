# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> ÉCLAT PATISSERIE - Core Functionality >> Customizer Page >> price updates with customization
- Location: tests\eclat-patisserie.spec.ts:270:5

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not "$25.00"
```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - banner [ref=f1e4]:
    - navigation "Main navigation" [ref=f1e5]:
      - generic [ref=f1e6]:
        - link "ÉCLAT PATISSERIE - Home" [ref=f1e7]:
          - /url: /
          - text: ÉCLAT PATISSERIE
        - generic [ref=f1e8]:
          - link "Home" [ref=f1e9]:
            - /url: /
          - link "Our Cakes" [ref=f1e10]:
            - /url: /cakes
          - link "Custom Orders" [ref=f1e11]:
            - /url: ""
          - link "Our Story" [ref=f1e12]:
            - /url: /#story
          - link "Contact" [ref=f1e13]:
            - /url: /#contact
        - button "Shopping cart" [ref=f1e15]
  - main [ref=f1e21]:
    - generic [ref=f1e23]:
      - generic [ref=f1e24]:
        - generic [ref=f1e25]: Cake Customizer
        - heading "Design Your Masterpiece" [level=1] [ref=f1e26]
        - paragraph [ref=f1e27]: Bring your vision to life. Choose every detail and watch your dream cake take shape in real-time 3D.
      - generic [ref=f1e28]:
        - generic [ref=f1e35]:
          - generic [ref=f1e36]:
            - generic [ref=f1e37]: Estimated Price
            - generic [ref=f1e42]: $25.00
            - paragraph [ref=f1e43]: Includes 16 servings • 1 tier
          - generic [ref=f1e44]:
            - generic [ref=f1e45]:
              - generic [ref=f1e46]: Size & Structure
              - generic [ref=f1e52]:
                - paragraph [ref=f1e53]: "Size: Classic (8\") (8\")"
                - paragraph [ref=f1e54]: "Tiers: 1"
                - paragraph [ref=f1e55]: "Height: ~4\""
                - paragraph [ref=f1e56]: "Servings: 16"
            - generic [ref=f1e57]:
              - button "Reset" [ref=f1e58]
              - button "Add to Order" [ref=f1e63]
        - generic [ref=f1e69]:
          - generic [ref=f1e70]:
            - heading "Cake Size" [level=3] [ref=f1e76]
            - combobox [ref=f1e78]:
              - option "Intimate (6\") - 8 servings"
              - option "Classic (8\") - 16 servings" [selected]
              - option "Grand (10\") - 24 servings"
              - option "Two-Tier - 40 servings"
              - option "Three-Tier - 70 servings"
          - generic [ref=f1e79]:
            - heading "Number of Tiers" [level=3] [ref=f1e83]
            - generic [ref=f1e84]:
              - button "Single Tier" [ref=f1e85]
              - button "Two Tiers" [ref=f1e86]
              - button "Three Tiers" [ref=f1e87]
          - generic [ref=f1e88]:
            - heading "Cake Flavor" [level=3] [ref=f1e96]
            - combobox [ref=f1e98]:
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
          - generic [ref=f1e99]:
            - heading "Frosting Color" [level=3] [ref=f1e106]
            - generic [ref=f1e107]:
              - button "Ivory" [pressed] [ref=f1e108]
              - button "White" [ref=f1e112]
              - button "Blush Pink" [ref=f1e113]
              - button "Soft Peach" [ref=f1e114]
              - button "Lavender" [ref=f1e115]
              - button "Mint Green" [ref=f1e116]
              - button "Pale Blue" [ref=f1e117]
              - button "Gold" [ref=f1e118]
              - button "Rose Gold" [ref=f1e119]
              - button "Chocolate" [ref=f1e120]
          - generic [ref=f1e121]:
            - heading "Decoration Style" [level=3] [ref=f1e128]
            - combobox [ref=f1e130]:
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
          - generic [ref=f1e131]:
            - heading "Personalized Text" [level=3] [ref=f1e135]
            - textbox "Happy Birthday Sarah!" [ref=f1e137]
            - paragraph [ref=f1e138]: 0/30 characters
          - generic [ref=f1e139]:
            - heading "Optional Toppings" [level=3] [ref=f1e144]
            - generic [ref=f1e145]:
              - button "Fresh Berries" [ref=f1e146]
              - button "Edible Flowers" [ref=f1e147]
              - button "Gold Leaf" [ref=f1e148]
              - button "Chocolate Shards" [ref=f1e149]
              - button "Macerated Fruit" [ref=f1e150]
              - button "Candied Citrus" [ref=f1e151]
              - button "Toasted Nuts" [ref=f1e152]
              - button "Meringue Kisses" [ref=f1e153]
              - button "Macarons" [ref=f1e154]
              - button "Fresh Herbs" [ref=f1e155]
```

# Test source

```ts
  185 |       await expect(page.locator('select').nth(1)).toBeVisible();
  186 |     });
  187 | 
  188 |     test('cake cards display correctly', async ({ page }) => {
  189 |       const firstCard = page.locator('article:has(h3)').first();
  190 |       await expect(firstCard).toBeVisible();
  191 |       
  192 |       // Check card has image, name, price
  193 |       await expect(firstCard.locator('img')).toBeVisible();
  194 |       await expect(firstCard.locator('h3')).toBeVisible();
  195 |       // Price might be in a span, div, or other element with $ - use a more robust selector
  196 |       const priceElement = firstCard.locator('text=/\\$\\d+/').first();
  197 |       await expect(priceElement).toBeVisible({ timeout: 5000 });
  198 |     });
  199 |   });
  200 | 
  201 |   test.describe('Product Detail Page', () => {
  202 |     test('displays product details correctly', async ({ page }) => {
  203 |       await page.goto('http://localhost:5173/cakes');
  204 |       await waitForPageLoad(page);
  205 |       
  206 |       // Click first cake
  207 |       await page.locator('article:has(h3)').first().click();
  208 |       await waitForPageLoad(page);
  209 |       
  210 |       // Check product details
  211 |       await expect(page.locator('h1')).toBeVisible();
  212 |       // Price might be in a span, div, or other element with $ - use regex
  213 |       await expect(page.locator('text=/\\$\\d+/').first()).toBeVisible({ timeout: 5000 });
  214 |       await expect(page.locator('text=Add to Order').first()).toBeVisible();
  215 |       // Check image gallery
  216 |       await expect(page.locator('img').first()).toBeVisible();
  217 |     });
  218 | 
  219 |     test('quantity selector works', async ({ page }) => {
  220 |       await page.goto('http://localhost:5173/cakes');
  221 |       await waitForPageLoad(page);
  222 |       await page.locator('article:has(h3)').first().click();
  223 |       await waitForPageLoad(page);
  224 |       
  225 |       // Check quantity controls - use aria-labels from ProductDetail page
  226 |       const minusBtn = page.locator('button[aria-label="Decrease quantity"]').first();
  227 |       const plusBtn = page.locator('button[aria-label="Increase quantity"]').first();
  228 |       const quantity = page.locator('text=1').first();
  229 |       
  230 |       await expect(minusBtn).toBeVisible({ timeout: 30000 });
  231 |       await expect(plusBtn).toBeVisible({ timeout: 30000 });
  232 |       await expect(quantity).toBeVisible({ timeout: 30000 });
  233 |       
  234 |       // Test increment
  235 |       await plusBtn.click();
  236 |       await expect(page.locator('text=2').first()).toBeVisible({ timeout: 5000 });
  237 |     });
  238 |   });
  239 | 
  240 |   test.describe('Customizer Page', () => {
  241 |     test.beforeEach(async ({ page }) => {
  242 |       await page.goto('http://localhost:5173/customizer');
  243 |       await waitForPageLoad(page);
  244 |     });
  245 | 
  246 |     test('loads customizer with 3D preview', async ({ page }) => {
  247 |       await expect(page.locator('h1')).toContainText('Design Your Masterpiece');
  248 |       
  249 |       // Check 3D canvas
  250 |       await expect(page.locator('canvas')).toBeVisible();
  251 |     });
  252 | 
  253 |     test('customization options work', async ({ page }) => {
  254 |       await page.goto('http://localhost:5173/customizer');
  255 |       await waitForPageLoad(page);
  256 |       
  257 |       // Test size selector
  258 |       await expect(page.locator('text=Cake Size').first()).toBeVisible();
  259 |       
  260 |       // Test tier selector
  261 |       await expect(page.locator('text=Number of Tiers').first()).toBeVisible();
  262 |       
  263 |       // Test flavor selector
  264 |       await expect(page.locator('text=Cake Flavor').first()).toBeVisible();
  265 |       
  266 |       // Test frosting color
  267 |       await expect(page.locator('text=Frosting Color').first()).toBeVisible();
  268 |     });
  269 | 
  270 |     test('price updates with customization', async ({ page }) => {
  271 |       await page.goto('http://localhost:5173/customizer');
  272 |       await waitForPageLoad(page);
  273 |       
  274 |       // Wait for price element to be visible with longer timeout
  275 |       // The price is in a sibling div with font-serif class
  276 |       const priceElement = page.locator('span:has-text("Estimated Price")').first().locator('..').locator('..').locator('div.font-serif').first();
  277 |       await expect(priceElement).toBeVisible({ timeout: 120000 });
  278 |       const initialPrice = await priceElement.textContent();
  279 |       
  280 |       // Change size
  281 |       await page.selectOption('select:has-text("Select size")', { index: 1 });
  282 |       await page.waitForTimeout(500);
  283 |       
  284 |       const newPrice = await priceElement.textContent();
> 285 |       expect(newPrice).not.toBe(initialPrice);
      |                            ^ Error: expect(received).not.toBe(expected) // Object.is equality
  286 |     });
  287 |   });
  288 | 
  289 |   test.describe('Shopping Cart', () => {
  290 |     test('cart drawer opens and closes', async ({ page }) => {
  291 |       await page.goto('http://localhost:5173/');
  292 |       await waitForPageLoad(page);
  293 |       
  294 |       // Click cart icon
  295 |       await page.click('[aria-label*="Shopping cart"]');
  296 |       await page.waitForTimeout(300);
  297 |       
  298 |       // Cart drawer should be open
  299 |       await expect(page.locator('text=Your Order')).toBeVisible();
  300 |       await expect(page.locator('text=Your cart is empty')).toBeVisible();
  301 |       
  302 |       // Close cart
  303 |       await page.click('[aria-label="Close cart"]');
  304 |       await page.waitForTimeout(300);
  305 |     });
  306 | 
  307 |     test('adding item to cart works', async ({ page }) => {
  308 |       await page.goto('http://localhost:5173/cakes');
  309 |       await waitForPageLoad(page);
  310 |       
  311 |       // Add first cake to cart
  312 |       await page.locator('article:has(h3)').first().locator('text=Add to Order').click();
  313 |       await page.waitForTimeout(500);
  314 |       
  315 |       // Cart should show item count
  316 |       const cartCount = page.locator('[aria-label*="Shopping cart"] >> text=/\\d+/');
  317 |       await expect(cartCount).toContainText('1');
  318 |     });
  319 |   });
  320 | 
  321 |   test.describe('Checkout Flow', () => {
  322 |     test('cart drawer checkout button works', async ({ page }) => {
  323 |       await page.goto('http://localhost:5173/cakes');
  324 |       await waitForPageLoad(page);
  325 |       
  326 |       // Add first cake to cart
  327 |       await page.locator('article:has(h3)').first().locator('text=Add to Order').click();
  328 |       await page.waitForTimeout(500);
  329 |       
  330 |       // Open cart drawer
  331 |       await page.click('[aria-label*="Shopping cart"]');
  332 |       await page.waitForTimeout(300);
  333 |       
  334 |       // Check "Proceed to Checkout" button exists (only visible when cart has items)
  335 |       await expect(page.locator('button:has-text("Proceed to Checkout")')).toBeVisible({ timeout: 10000 });
  336 |     });
  337 |   });
  338 | 
  339 |   test.describe('Contact Page', () => {
  340 |     test('displays contact information', async ({ page }) => {
  341 |       await page.goto('http://localhost:5173/#contact');
  342 |       await waitForPageLoad(page);
  343 |       
  344 |       await expect(page.locator('text=Get In Touch').first()).toBeVisible();
  345 |       await expect(page.locator('text=Visit Our Atelier').first()).toBeVisible();
  346 |       await expect(page.locator('text=Call Us').first()).toBeVisible();
  347 |       await expect(page.locator('text=Email Us').first()).toBeVisible();
  348 |     });
  349 | 
  350 |     test('contact form works', async ({ page }) => {
  351 |       await page.goto('http://localhost:5173/#contact');
  352 |       await waitForPageLoad(page);
  353 |       
  354 |       // Fill form with longer timeout - use correct IDs from Input component
  355 |       await page.fill('#full-name', 'Test User', { timeout: 30000 });
  356 |       await page.fill('#email-address', 'test@example.com', { timeout: 25000 });
  357 |       await page.fill('#message', 'Test message', { timeout: 25000 });
  358 |       
  359 |       // Submit
  360 |       await page.locator('button:has-text("Send Message"), button:has-text("Send"), button[type="submit"]').first().click({ timeout: 30000 });
  361 |       await page.waitForTimeout(3000);
  362 |     });
  363 |   });
  364 | });
  365 | 
  366 | test.describe('Responsive Design', () => {
  367 |   const viewports = [
  368 |     { name: 'Desktop', width: 1920, height: 1080 },
  369 |     { name: 'Tablet', width: 1024, height: 1366 },
  370 |     { name: 'Mobile', width: 393, height: 852 },
  371 |     { name: 'Mobile Small', width: 320, height: 568 },
  372 |   ];
  373 | 
  374 |   for (const viewport of viewports) {
  375 |     test(`Home page renders correctly on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
  376 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  377 |       await page.goto('http://localhost:5173/');
  378 |       await waitForPageLoad(page);
  379 |       
  380 |       // Check no horizontal scroll
  381 |       const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  382 |       const tolerance = viewport.width <= 320 ? 30 : 20;
  383 |       expect(bodyWidth).toBeLessThanOrEqual(viewport.width + tolerance);
  384 |       
  385 |       // Check content is visible
```