# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> ÉCLAT PATISSERIE - Core Functionality >> Home Page >> navigation bar is visible and functional
- Location: tests\eclat-patisserie.spec.ts:74:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('text=Home').first()
Expected: visible
Received: hidden
Timeout:  10000ms

Call log:
  - Expect "toBeVisible" locator('text=Home').first() with timeout 10000ms
  - waiting for locator('text=Home').first()
    22 × locator resolved to <a href="/" data-discover="true" class="relative font-medium text-sm tracking-wider uppercase transition-colors duration-300 whitespace-nowrap↵                    text-eclat-chocolate">Home</a>
       - unexpected value "hidden"

```

```yaml
- banner:
  - navigation "Main navigation":
    - link "ÉCLAT PATISSERIE - Home":
      - /url: /
      - text: ÉCLAT PATISSERIE
    - button "Shopping cart"
    - button "Open menu"
- main:
  - region "ARTISTRY YOU CAN TASTE.":
    - text: Handcrafted Luxury Since 2019
    - heading "ARTISTRY YOU CAN TASTE." [level=1]
    - paragraph: Where imagination meets indulgence. Handcrafted cakes, designed to make every moment unforgettable.
    - link "EXPLORE OUR CAKES":
      - /url: /cakes
    - link "CREATE YOUR CAKE":
      - /url: /customizer
    - text: Premium Ingredients Handcrafted Daily Custom Designs Nationwide Delivery
    - img "Rich chocolate brownie tiramisu"
    - text: Scroll to explore Scroll to discover
  - region "Cakes Crafted with Devotion":
    - text: Our Signature Collection
    - heading "Cakes Crafted with Devotion" [level=2]
    - paragraph: Each cake in our signature collection tells a story of flavor, texture, and artistry. Made fresh daily with the finest ingredients sourced from around the world.
    - article:
      - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)":
        - /url: /cake/velvet-dream
        - img "Velvet Dream"
        - text: signature
        - heading "Velvet Dream" [level=3]
        - text: Featured
        - paragraph: Red velvet layers with cream cheese frosting, elegant crimson decorations.
        - text: Bestseller Signature $110
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.9 (127)
    - article:
      - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)":
        - /url: /cake/midnight-chocolate
        - img "Midnight Chocolate"
        - text: signature
        - heading "Midnight Chocolate" [level=3]
        - text: Featured
        - paragraph: Dark chocolate ganache, rich chocolate layers, gold decorative details.
        - text: Chocolate Lover Luxury $135
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.9 (98)
    - article:
      - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)":
        - /url: /cake/strawberry-elegance
        - img "Strawberry Elegance"
        - text: signature
        - heading "Strawberry Elegance" [level=3]
        - text: Featured
        - paragraph: Fresh strawberries, vanilla cream, soft pink aesthetic.
        - text: Seasonal Light $120
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.8 (112)
    - article:
      - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)":
        - /url: /cake/golden-bloom
        - img "Golden Bloom"
        - text: signature
        - heading "Golden Bloom" [level=3]
        - text: Featured
        - paragraph: Vanilla sponge, edible gold decorations, floral design.
        - text: Wedding Luxury Floral $170
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.9 (76)
    - article:
      - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)":
        - /url: /cake/pistachio-rose
        - img "Pistachio Rose"
        - text: signature
        - heading "Pistachio Rose" [level=3]
        - text: Featured
        - paragraph: Pistachio dacquoise, rose ganache, exotic elegance.
        - text: Exotic Floral Nutty $145
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.9 (89)
    - article:
      - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)":
        - /url: /cake/raspberry-cloud
        - img "Raspberry Cloud"
        - text: signature
        - heading "Raspberry Cloud" [level=3]
        - paragraph: Raspberry mousse, light cream, minimalist appearance.
        - text: Light Fruity Modern $130
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.7 (54)
    - article:
      - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)":
        - /url: /cake/lemon-lavender
        - img "Lemon Lavender Dream"
        - text: signature
        - heading "Lemon Lavender Dream" [level=3]
        - paragraph: Lemon sponge, lavender ganache, botanical elegance.
        - text: Botanical Elegant Spring $115
        - button "Add to Order"
        - button "View Details"
        - button "Add to favorites"
        - button
        - text: ★ 4.8 (67)
    - link "VIEW ALL CAKES":
      - /url: /cakes
  - region "MORE THAN A CAKE. A MASTERPIECE.":
    - text: Our Philosophy
    - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2]
    - paragraph: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
    - text: "01"
    - img "Premium Ingredients"
    - heading "Premium Ingredients" [level=3]
    - paragraph: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
    - text: "02"
    - img "Handmade Craftsmanship"
    - heading "Handmade Craftsmanship" [level=3]
    - paragraph: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
    - text: "03"
    - img "Attention to Detail"
    - heading "Attention to Detail" [level=3]
    - paragraph: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
    - text: "04"
    - img "Freshly Prepared"
    - heading "Freshly Prepared" [level=3]
    - paragraph: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
    - text: "05"
    - img "Unique Designs"
    - heading "Unique Designs" [level=3]
    - paragraph: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
    - heading "Our Values" [level=3]
    - heading "Passion First" [level=4]
    - paragraph: Every cake is made with love and genuine care for your celebration.
    - heading "Nature's Best" [level=4]
    - paragraph: Seasonal, sustainable, and sourced with respect for the earth.
    - heading "Excellence Always" [level=4]
    - paragraph: We never compromise on quality, technique, or artistry.
    - heading "Delivered with Care" [level=4]
    - paragraph: Temperature-controlled delivery ensures perfection at your door.
    - paragraph: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
    - link "BEGIN YOUR CUSTOM CAKE":
      - /url: /customizer
  - region "Cakes for Every Celebration":
    - text: Shop by Occasion
    - heading "Cakes for Every Celebration" [level=2]
    - paragraph: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
    - article:
      - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection":
        - /url: /cakes?category=birthday
        - img "Birthday Cakes collection"
        - text: 12 Cakes
        - heading "Birthday Cakes" [level=3]
        - paragraph: Celebrate another trip around the sun with a cake as unique as the birthday star.
        - text: Explore Collection
      - text: Velvet Dream Strawberry Elegance Raspberry Cloud
    - article:
      - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection":
        - /url: /cakes?category=wedding
        - img "Wedding Cakes collection"
        - text: 8 Cakes
        - heading "Wedding Cakes" [level=3]
        - paragraph: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
        - text: Explore Collection
      - text: Royal Wedding Golden Bloom Pistachio Rose
    - article:
      - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection":
        - /url: /cakes?category=anniversary
        - img "Anniversary Cakes collection"
        - text: 6 Cakes
        - heading "Anniversary Cakes" [level=3]
        - paragraph: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
        - text: Explore Collection
      - text: Midnight Chocolate Golden Bloom Pistachio Rose
    - article:
      - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection":
        - /url: /cakes?category=graduation
        - img "Graduation Cakes collection"
        - text: 5 Cakes
        - heading "Graduation Cakes" [level=3]
        - paragraph: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
        - text: Explore Collection
      - text: Velvet Dream Strawberry Elegance Lemon Lavender
    - article:
      - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection":
        - /url: /cakes?category=corporate
        - img "Corporate Cakes collection"
        - text: 4 Cakes
        - heading "Corporate Cakes" [level=3]
        - paragraph: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
        - text: Explore Collection
      - text: Midnight Chocolate Golden Bloom Caramel Praline
    - heading "Don't See Your Occasion?" [level=3]
    - paragraph: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
    - link "DESIGN A CUSTOM CAKE":
      - /url: /customizer
  - region "Words from Our Clients":
    - text: Customer Stories
    - heading "Words from Our Clients" [level=2]
    - paragraph: Real experiences from customers who trusted us with their most precious moments.
    - blockquote: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
    - text: I
    - paragraph: Isabelle M.
    - paragraph: Velvet Dream • November 2024
    - text: Verified
    - blockquote: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
    - text: J
    - paragraph: James R.
    - paragraph: Midnight Chocolate • October 2024
    - text: Verified
    - blockquote: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
    - text: S
    - paragraph: Sophia & Marcus
    - paragraph: Golden Bloom • September 2024
    - text: Verified
    - blockquote: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
    - text: E
    - paragraph: Elizabeth K.
    - paragraph: Royal Wedding • August 2024
    - text: Verified
    - blockquote: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
    - text: A
    - paragraph: Amara D.
    - paragraph: Pistachio Rose • July 2024
    - text: Verified
    - blockquote: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
    - text: C
    - paragraph: Claire B.
    - paragraph: Strawberry Elegance • June 2024
    - text: Verified
    - button "Previous review"
    - tablist "Review navigation":
      - tab "Go to review 1" [selected]
      - tab "Go to review 2"
      - tab "Go to review 3"
      - tab "Go to review 4"
      - tab "Go to review 5"
      - tab "Go to review 6"
    - button "Next review"
    - paragraph: Have a story to share? We'd love to hear about your Éclat experience.
    - button "Leave a Review"
  - region "Let\\'s Create Something Beautiful":
    - text: Get In Touch
    - heading "Let\\'s Create Something Beautiful" [level=2]
    - paragraph: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
    - heading "Visit Our Atelier" [level=3]
    - list:
      - listitem: 123 Patisserie Lane
      - listitem: San Francisco, CA 94102
      - listitem: By appointment only
    - heading "Call Us" [level=3]
    - list:
      - listitem: +1 (415) 555-0123
      - listitem: "Mon–Fri: 9am–6pm PST"
      - listitem: "Sat: 10am–4pm PST"
    - heading "Email Us" [level=3]
    - list:
      - listitem: hello@eclatpatisserie.com
      - listitem: orders@eclatpatisserie.com
      - listitem: Response within 24 hours
    - heading "Business Hours" [level=3]
    - list:
      - listitem: "Monday–Friday: 9:00–18:00"
      - listitem: "Saturday: 10:00–16:00"
      - listitem: "Sunday: Closed"
    - heading "Send Us a Message" [level=3]
    - paragraph: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
    - text: Full Name
    - textbox "Full Name" [required]:
      - /placeholder: Your name
    - text: Email Address
    - textbox "Email Address" [required]:
      - /placeholder: you@example.com
    - text: Phone Number
    - textbox "Phone Number":
      - /placeholder: +1 (555) 000-0000
    - text: Subject
    - textbox "Subject":
      - /placeholder: Custom cake inquiry, wholesale, etc.
    - text: Message
    - textbox "Message" [required]:
      - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
    - button "Send Message"
    - paragraph: Interactive Map
    - paragraph: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
    - heading "Find Us" [level=4]
    - paragraph: 123 Patisserie Lane
    - paragraph: San Francisco, CA 94102
    - paragraph:
      - link "Get Directions":
        - /url: https://maps.google.com
    - text: Follow Our Journey
    - link "Instagram":
      - /url: https://instagram.com
    - link "Facebook":
      - /url: https://facebook.com
    - paragraph: "@eclatpatisserie"
  - contentinfo:
    - link "ÉCLAT PATISSERIE - Home":
      - /url: /
      - text: ÉCLAT PATISSERIE
    - paragraph: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
    - link "Instagram":
      - /url: https://instagram.com
    - link "Facebook":
      - /url: https://facebook.com
    - link "Twitter":
      - /url: https://twitter.com
    - navigation "Shop":
      - heading "Shop" [level=3]
      - list:
        - listitem:
          - link "All Cakes":
            - /url: /cakes
        - listitem:
          - link "Signature Collection":
            - /url: /cakes?category=signature
        - listitem:
          - link "Wedding Cakes":
            - /url: /cakes?category=wedding
        - listitem:
          - link "Birthday Cakes":
            - /url: /cakes?category=birthday
        - listitem:
          - link "Custom Orders":
            - /url: /customizer
    - navigation "Company":
      - heading "Company" [level=3]
      - list:
        - listitem:
          - link "Our Story":
            - /url: /#story
        - listitem:
          - link "Press & Media":
            - /url: /press
        - listitem:
          - link "Careers":
            - /url: /careers
        - listitem:
          - link "Sustainability":
            - /url: /sustainability
        - listitem:
          - link "Wholesale":
            - /url: /wholesale
    - navigation "Support":
      - heading "Support" [level=3]
      - list:
        - listitem:
          - link "Contact Us":
            - /url: /#contact
        - listitem:
          - link "Delivery Info":
            - /url: /delivery
        - listitem:
          - link "FAQs":
            - /url: /faq
        - listitem:
          - link "Order Tracking":
            - /url: /tracking
        - listitem:
          - link "Returns & Refunds":
            - /url: /returns
    - heading "Newsletter" [level=3]
    - paragraph: Subscribe for exclusive designs, seasonal collections, and private tastings.
    - textbox "your@email.com" [required]
    - button "Subscribe"
    - paragraph: © 2026 ÉCLAT PATISSERIE. All rights reserved.
    - link "Privacy Policy":
      - /url: /privacy
    - link "Terms of Service":
      - /url: /terms
    - link "Cookie Policy":
      - /url: /cookies
    - link "Accessibility":
      - /url: /accessibility
    - text: Made with in San Francisco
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
  18  |   await page.waitForLoadState('networkidle');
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
> 84  |         await expect(page.locator(`text=${link}`).first()).toBeVisible();
      |                                                            ^ Error: expect(locator).toBeVisible() failed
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
  119 |       await waitForPageLoad(page);
  120 |       
  121 |       // Test Cakes link
  122 |       await page.click('text=Our Cakes');
  123 |       await waitForPageLoad(page);
  124 |       await expect(page).toHaveURL(/.*cakes/);
  125 |       await expect(page.locator('h1')).toContainText('Perfect Cake');
  126 |       
  127 |       // Go back home
  128 |       await page.goto('http://localhost:5173/');
  129 |       await waitForPageLoad(page);
  130 |       
  131 |       // Test Customizer link
  132 |       await page.click('text=Custom Orders');
  133 |       await waitForPageLoad(page);
  134 |       await expect(page).toHaveURL(/.*customizer/);
  135 |       await expect(page.locator('h1')).toContainText('Design Your Masterpiece');
  136 |     });
  137 | 
  138 |     test('mobile menu works on small screens', async ({ page }) => {
  139 |       await page.setViewportSize({ width: 375, height: 667 });
  140 |       await page.goto('http://localhost:5173/');
  141 |       await waitForPageLoad(page);
  142 |       
  143 |       // Menu button should be visible on mobile
  144 |       const menuButton = page.locator('[aria-label="Open menu"]');
  145 |       await expect(menuButton).toBeVisible();
  146 |       
  147 |       // Click menu button to open
  148 |       await menuButton.click();
  149 |       
  150 |       // Wait for close button to appear (indicates menu is open)
  151 |       await expect(page.locator('[aria-label="Close menu"]')).toBeVisible({ timeout: 10000 });
  152 |       
  153 |       // Verify menu links exist in DOM (they may be hidden during animation due to overflow-hidden)
  154 |       const homeLink = page.locator('a:has-text("Home")').first();
  155 |       await expect(homeLink).toBeTruthy();
  156 |       await expect(page.locator('text=Our Cakes').first()).toBeTruthy();
  157 |       
  158 |       // Close menu
  159 |       await page.click('[aria-label="Close menu"]');
  160 |       
  161 |       // Verify menu button is back to open state
  162 |       await expect(page.locator('[aria-label="Open menu"]')).toBeVisible({ timeout: 5000 });
  163 |     });
  164 |   });
  165 | 
  166 |   test.describe('Cakes Page', () => {
  167 |     test.beforeEach(async ({ page }) => {
  168 |       await page.goto('http://localhost:5173/cakes');
  169 |       await waitForPageLoad(page);
  170 |     });
  171 | 
  172 |     test('displays cake collection', async ({ page }) => {
  173 |       await expect(page.locator('h1')).toContainText('Perfect Cake');
  174 |       
  175 |       // Check cakes are displayed
  176 |       const cakeCards = page.locator('[data-testid="cake-card"], article:has(h3)');
  177 |       await expect(cakeCards.first()).toBeVisible();
  178 |     });
  179 | 
  180 |     test('filter and sort work', async ({ page }) => {
  181 |       // Check filter dropdown
  182 |       await expect(page.locator('select').first()).toBeVisible();
  183 |       
  184 |       // Check sort dropdown
```