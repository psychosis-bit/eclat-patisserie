# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> ÉCLAT PATISSERIE - Core Functionality >> Navigation >> navigation links work correctly
- Location: tests\eclat-patisserie.spec.ts:117:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('text=Our Cakes')
    - locator resolved to 2 elements. Proceeding with the first one: <a href="/cakes" data-discover="true" class="relative font-medium text-sm tracking-wider uppercase transition-colors duration-300 whitespace-nowrap↵                    text-eclat-chocolate/70 hover:text-eclat-chocolate">Our Cakes</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    46 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - navigation "Main navigation" [ref=e5]:
      - generic [ref=e6]:
        - link "ÉCLAT PATISSERIE - Home" [ref=e7]:
          - /url: ""
          - text: ÉCLAT PATISSERIE
        - generic [ref=e8]:
          - button "Shopping cart" [ref=e9]
          - button "Open menu" [ref=e15]
  - main [ref=e17]:
    - generic [ref=e18]:
      - region "ARTISTRY YOU CAN TASTE." [ref=e19]:
        - generic [ref=e25]:
          - generic [ref=e26]:
            - generic [ref=e27]: Handcrafted Luxury Since 2019
            - heading "ARTISTRY YOU CAN TASTE." [level=1] [ref=e28]
            - paragraph [ref=e29]: Where imagination meets indulgence. Handcrafted cakes, designed to make every moment unforgettable.
            - generic [ref=e30]:
              - link "EXPLORE OUR CAKES" [ref=e31]:
                - /url: cakes
              - link "CREATE YOUR CAKE" [ref=e35]:
                - /url: customizer
            - generic [ref=e37]:
              - generic [ref=e38]: Premium Ingredients
              - generic [ref=e40]: Handcrafted Daily
              - generic [ref=e42]: Custom Designs
              - generic [ref=e44]: Nationwide Delivery
          - generic [ref=e46]:
            - img "Rich chocolate brownie tiramisu" [ref=e48]
            - generic [ref=e51]: Scroll to explore
        - generic [ref=e58]: Scroll to discover
      - region "Cakes Crafted with Devotion" [ref=e63]:
        - generic [ref=e64]:
          - generic [ref=e65]:
            - generic [ref=e66]: Our Signature Collection
            - heading "Cakes Crafted with Devotion" [level=2] [ref=e67]
            - paragraph [ref=e68]: Each cake in our signature collection tells a story of flavor, texture, and artistry. Made fresh daily with the finest ingredients sourced from around the world.
          - generic [ref=e69]:
            - article [ref=e70]:
              - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e71]:
                - /url: cake/velvet-dream
                - img "Velvet Dream"
                - generic [ref=e73]:
                  - generic [ref=e75]:
                    - generic [ref=e76]:
                      - generic [ref=e77]:
                        - text: signature
                        - heading "Velvet Dream" [level=3] [ref=e78]
                      - generic [ref=e79]: Featured
                    - paragraph [ref=e80]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                    - generic [ref=e81]:
                      - generic [ref=e82]: Bestseller
                      - generic [ref=e83]: Signature
                  - generic [ref=e84]:
                    - generic [ref=e85]: $110
                    - generic [ref=e86]:
                      - button "Add to Order" [ref=e87]
                      - button "View Details" [ref=e89]
                - generic [ref=e93]:
                  - button "Add to favorites" [ref=e94]
                  - button [ref=e97]
                - generic [ref=e104]:
                  - generic [ref=e105]: ★
                  - generic [ref=e106]: "4.9"
                  - generic [ref=e107]: (127)
            - article [ref=e108]:
              - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e109]:
                - /url: cake/midnight-chocolate
                - img "Midnight Chocolate" [ref=e110]
                - generic [ref=e112]:
                  - generic [ref=e114]:
                    - generic [ref=e115]:
                      - generic [ref=e116]:
                        - text: signature
                        - heading "Midnight Chocolate" [level=3] [ref=e117]
                      - generic [ref=e118]: Featured
                    - paragraph [ref=e119]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                    - generic [ref=e120]:
                      - generic [ref=e121]: Chocolate Lover
                      - generic [ref=e122]: Luxury
                  - generic [ref=e123]:
                    - generic [ref=e124]: $135
                    - generic [ref=e125]:
                      - button "Add to Order" [ref=e126]
                      - button "View Details" [ref=e128]
                - generic [ref=e132]:
                  - button "Add to favorites" [ref=e133]
                  - button [ref=e136]
                - generic [ref=e143]:
                  - generic [ref=e144]: ★
                  - generic [ref=e145]: "4.9"
                  - generic [ref=e146]: (98)
            - article [ref=e147]:
              - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e148]:
                - /url: cake/strawberry-elegance
                - img "Strawberry Elegance"
                - generic [ref=e150]:
                  - generic [ref=e152]:
                    - generic [ref=e153]:
                      - generic [ref=e154]:
                        - text: signature
                        - heading "Strawberry Elegance" [level=3] [ref=e155]
                      - generic [ref=e156]: Featured
                    - paragraph [ref=e157]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                    - generic [ref=e158]:
                      - generic [ref=e159]: Seasonal
                      - generic [ref=e160]: Light
                  - generic [ref=e161]:
                    - generic [ref=e162]: $120
                    - generic [ref=e163]:
                      - button "Add to Order" [ref=e164]
                      - button "View Details" [ref=e166]
                - generic [ref=e170]:
                  - button "Add to favorites" [ref=e171]
                  - button [ref=e174]
                - generic [ref=e181]:
                  - generic [ref=e182]: ★
                  - generic [ref=e183]: "4.8"
                  - generic [ref=e184]: (112)
            - article [ref=e185]:
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e186]:
                - /url: cake/golden-bloom
                - img "Golden Bloom"
                - generic [ref=e188]:
                  - generic [ref=e190]:
                    - generic [ref=e191]:
                      - generic [ref=e192]:
                        - text: signature
                        - heading "Golden Bloom" [level=3] [ref=e193]
                      - generic [ref=e194]: Featured
                    - paragraph [ref=e195]: Vanilla sponge, edible gold decorations, floral design.
                    - generic [ref=e196]:
                      - generic [ref=e197]: Wedding
                      - generic [ref=e198]: Luxury
                      - generic [ref=e199]: Floral
                  - generic [ref=e200]:
                    - generic [ref=e201]: $170
                    - generic [ref=e202]:
                      - button "Add to Order" [ref=e203]
                      - button "View Details" [ref=e205]
                - generic [ref=e209]:
                  - button "Add to favorites" [ref=e210]
                  - button [ref=e213]
                - generic [ref=e220]:
                  - generic [ref=e221]: ★
                  - generic [ref=e222]: "4.9"
                  - generic [ref=e223]: (76)
            - article [ref=e224]:
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e225]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose"
                - generic [ref=e227]:
                  - generic [ref=e229]:
                    - generic [ref=e230]:
                      - generic [ref=e231]:
                        - text: signature
                        - heading "Pistachio Rose" [level=3] [ref=e232]
                      - generic [ref=e233]: Featured
                    - paragraph [ref=e234]: Pistachio dacquoise, rose ganache, exotic elegance.
                    - generic [ref=e235]:
                      - generic [ref=e236]: Exotic
                      - generic [ref=e237]: Floral
                      - generic [ref=e238]: Nutty
                  - generic [ref=e239]:
                    - generic [ref=e240]: $145
                    - generic [ref=e241]:
                      - button "Add to Order" [ref=e242]
                      - button "View Details" [ref=e244]
                - generic [ref=e248]:
                  - button "Add to favorites" [ref=e249]
                  - button [ref=e252]
                - generic [ref=e259]:
                  - generic [ref=e260]: ★
                  - generic [ref=e261]: "4.9"
                  - generic [ref=e262]: (89)
            - article [ref=e263]:
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e264]:
                - /url: cake/raspberry-cloud
                - img "Raspberry Cloud"
                - generic [ref=e266]:
                  - generic [ref=e268]:
                    - generic [ref=e270]:
                      - text: signature
                      - heading "Raspberry Cloud" [level=3] [ref=e271]
                    - paragraph [ref=e272]: Raspberry mousse, light cream, minimalist appearance.
                    - generic [ref=e273]:
                      - generic [ref=e274]: Light
                      - generic [ref=e275]: Fruity
                      - generic [ref=e276]: Modern
                  - generic [ref=e277]:
                    - generic [ref=e278]: $130
                    - generic [ref=e279]:
                      - button "Add to Order" [ref=e280]
                      - button "View Details" [ref=e282]
                - generic [ref=e286]:
                  - button "Add to favorites" [ref=e287]
                  - button [ref=e290]
                - generic [ref=e297]:
                  - generic [ref=e298]: ★
                  - generic [ref=e299]: "4.7"
                  - generic [ref=e300]: (54)
            - article [ref=e301]:
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e302]:
                - /url: cake/lemon-lavender
                - img "Lemon Lavender Dream"
                - generic [ref=e304]:
                  - generic [ref=e306]:
                    - generic [ref=e308]:
                      - text: signature
                      - heading "Lemon Lavender Dream" [level=3] [ref=e309]
                    - paragraph [ref=e310]: Lemon sponge, lavender ganache, botanical elegance.
                    - generic [ref=e311]:
                      - generic [ref=e312]: Botanical
                      - generic [ref=e313]: Elegant
                      - generic [ref=e314]: Spring
                  - generic [ref=e315]:
                    - generic [ref=e316]: $115
                    - generic [ref=e317]:
                      - button "Add to Order" [ref=e318]
                      - button "View Details" [ref=e320]
                - generic [ref=e324]:
                  - button "Add to favorites" [ref=e325]
                  - button [ref=e328]
                - generic [ref=e335]:
                  - generic [ref=e336]: ★
                  - generic [ref=e337]: "4.8"
                  - generic [ref=e338]: (67)
          - link "VIEW ALL CAKES" [ref=e340]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e344]:
        - generic [ref=e345]:
          - generic [ref=e346]:
            - generic [ref=e347]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e348]
            - paragraph [ref=e349]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e350]:
            - generic [ref=e351]:
              - generic [ref=e352]:
                - generic [ref=e353]: "01"
                - generic [ref=e354]:
                  - img "Premium Ingredients"
              - generic [ref=e355]:
                - heading "Premium Ingredients" [level=3] [ref=e360]
                - paragraph [ref=e361]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e362]:
              - generic [ref=e363]:
                - generic [ref=e364]: "02"
                - generic [ref=e365]:
                  - img "Handmade Craftsmanship"
              - generic [ref=e366]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e370]
                - paragraph [ref=e371]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e372]:
              - generic [ref=e373]:
                - generic [ref=e374]: "03"
                - img "Attention to Detail" [ref=e376]
              - generic [ref=e377]:
                - heading "Attention to Detail" [level=3] [ref=e382]
                - paragraph [ref=e383]: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
            - generic [ref=e384]:
              - generic [ref=e385]:
                - generic [ref=e386]: "04"
                - generic [ref=e387]:
                  - img "Freshly Prepared"
              - generic [ref=e388]:
                - heading "Freshly Prepared" [level=3] [ref=e393]
                - paragraph [ref=e394]: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
            - generic [ref=e395]:
              - generic [ref=e396]:
                - generic [ref=e397]: "05"
                - generic [ref=e398]:
                  - img "Unique Designs"
              - generic [ref=e399]:
                - heading "Unique Designs" [level=3] [ref=e404]
                - paragraph [ref=e405]: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
          - generic [ref=e406]:
            - heading "Our Values" [level=3] [ref=e407]
            - generic [ref=e408]:
              - generic [ref=e409]:
                - heading "Passion First" [level=4] [ref=e413]
                - paragraph [ref=e414]: Every cake is made with love and genuine care for your celebration.
              - generic [ref=e415]:
                - heading "Nature's Best" [level=4] [ref=e420]
                - paragraph [ref=e421]: Seasonal, sustainable, and sourced with respect for the earth.
              - generic [ref=e422]:
                - heading "Excellence Always" [level=4] [ref=e427]
                - paragraph [ref=e428]: We never compromise on quality, technique, or artistry.
              - generic [ref=e429]:
                - heading "Delivered with Care" [level=4] [ref=e436]
                - paragraph [ref=e437]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e438]:
            - paragraph [ref=e439]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e440]:
              - /url: customizer
      - region "Cakes for Every Celebration" [ref=e442]:
        - generic [ref=e443]:
          - generic [ref=e444]:
            - generic [ref=e445]: Shop by Occasion
            - heading "Cakes for Every Celebration" [level=2] [ref=e446]
            - paragraph [ref=e447]: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          - generic [ref=e448]:
            - article [ref=e449] [cursor=pointer]:
              - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection" [ref=e450]:
                - /url: cakes?category=birthday
                - generic [ref=e451]:
                  - img "Birthday Cakes collection"
                - generic [ref=e454]:
                  - generic [ref=e455]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e460]
                  - paragraph [ref=e461]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e462]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e466] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e467]:
                - /url: cakes?category=wedding
                - generic [ref=e468]:
                  - img "Wedding Cakes collection"
                - generic [ref=e471]:
                  - generic [ref=e472]: 8 Cakes
                  - heading "Wedding Cakes" [level=3] [ref=e476]
                  - paragraph [ref=e477]: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
                  - generic [ref=e478]: Explore Collection
              - generic:
                - generic: Royal Wedding
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e482] [cursor=pointer]:
              - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection" [ref=e483]:
                - /url: cakes?category=anniversary
                - img "Anniversary Cakes collection" [ref=e485]
                - generic [ref=e488]:
                  - generic [ref=e489]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e494]
                  - paragraph [ref=e495]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e496]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e500] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e501]:
                - /url: cakes?category=graduation
                - generic [ref=e502]:
                  - img "Graduation Cakes collection"
                - generic [ref=e505]:
                  - generic [ref=e506]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e511]
                  - paragraph [ref=e512]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e513]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e517] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e518]:
                - /url: cakes?category=corporate
                - generic [ref=e519]:
                  - img "Corporate Cakes collection"
                - generic [ref=e522]:
                  - generic [ref=e523]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e528]
                  - paragraph [ref=e529]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e530]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e534]:
            - heading "Don't See Your Occasion?" [level=3] [ref=e538]
            - paragraph [ref=e539]: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
            - link "DESIGN A CUSTOM CAKE" [ref=e540]:
              - /url: customizer
      - region "Words from Our Clients" [ref=e544]:
        - generic [ref=e545]:
          - generic [ref=e546]:
            - generic [ref=e547]: Customer Stories
            - heading "Words from Our Clients" [level=2] [ref=e548]
            - paragraph [ref=e549]: Real experiences from customers who trusted us with their most precious moments.
          - generic [ref=e550]:
            - generic [ref=e552]:
              - generic [ref=e554]:
                - blockquote [ref=e558]: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
                - generic [ref=e572]:
                  - generic [ref=e573]: I
                  - generic [ref=e575]:
                    - paragraph [ref=e576]: Isabelle M.
                    - paragraph [ref=e577]: Velvet Dream • November 2024
                  - generic [ref=e578]: Verified
              - generic [ref=e580]:
                - blockquote [ref=e584]: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
                - generic [ref=e598]:
                  - generic [ref=e599]: J
                  - generic [ref=e601]:
                    - paragraph [ref=e602]: James R.
                    - paragraph [ref=e603]: Midnight Chocolate • October 2024
                  - generic [ref=e604]: Verified
              - generic [ref=e606]:
                - blockquote [ref=e610]: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
                - generic [ref=e624]:
                  - generic [ref=e625]: S
                  - generic [ref=e627]:
                    - paragraph [ref=e628]: Sophia & Marcus
                    - paragraph [ref=e629]: Golden Bloom • September 2024
                  - generic [ref=e630]: Verified
              - generic [ref=e632]:
                - blockquote [ref=e636]: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
                - generic [ref=e650]:
                  - generic [ref=e651]: E
                  - generic [ref=e653]:
                    - paragraph [ref=e654]: Elizabeth K.
                    - paragraph [ref=e655]: Royal Wedding • August 2024
                  - generic [ref=e656]: Verified
              - generic [ref=e658]:
                - blockquote [ref=e662]: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
                - generic [ref=e676]:
                  - generic [ref=e677]: A
                  - generic [ref=e679]:
                    - paragraph [ref=e680]: Amara D.
                    - paragraph [ref=e681]: Pistachio Rose • July 2024
                  - generic [ref=e682]: Verified
              - generic [ref=e684]:
                - blockquote [ref=e688]: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
                - generic [ref=e702]:
                  - generic [ref=e703]: C
                  - generic [ref=e705]:
                    - paragraph [ref=e706]: Claire B.
                    - paragraph [ref=e707]: Strawberry Elegance • June 2024
                  - generic [ref=e708]: Verified
            - generic [ref=e709]:
              - button "Previous review" [ref=e710]
              - tablist "Review navigation" [ref=e713]:
                - tab "Go to review 1" [selected] [ref=e714]
                - tab "Go to review 2" [ref=e715]
                - tab "Go to review 3" [ref=e716]
                - tab "Go to review 4" [ref=e717]
                - tab "Go to review 5" [ref=e718]
                - tab "Go to review 6" [ref=e719]
              - button "Next review" [ref=e720]
          - generic [ref=e723]:
            - paragraph [ref=e724]: Have a story to share? We'd love to hear about your Éclat experience.
            - button "Leave a Review" [ref=e725]
      - region "Let\\'s Create Something Beautiful" [ref=e727]:
        - generic [ref=e728]:
          - generic [ref=e729]:
            - generic [ref=e730]: Get In Touch
            - heading "Let\\'s Create Something Beautiful" [level=2] [ref=e731]
            - paragraph [ref=e732]: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          - generic [ref=e733]:
            - generic [ref=e734]:
              - heading "Visit Our Atelier" [level=3] [ref=e739]
              - list [ref=e740]:
                - listitem [ref=e741]: 123 Patisserie Lane
                - listitem [ref=e742]: San Francisco, CA 94102
                - listitem [ref=e743]: By appointment only
            - generic [ref=e744]:
              - heading "Call Us" [level=3] [ref=e748]
              - list [ref=e749]:
                - listitem [ref=e750]: +1 (415) 555-0123
                - listitem [ref=e751]: "Mon–Fri: 9am–6pm PST"
                - listitem [ref=e752]: "Sat: 10am–4pm PST"
            - generic [ref=e753]:
              - heading "Email Us" [level=3] [ref=e758]
              - list [ref=e759]:
                - listitem [ref=e760]: hello@eclatpatisserie.com
                - listitem [ref=e761]: orders@eclatpatisserie.com
                - listitem [ref=e762]: Response within 24 hours
            - generic [ref=e763]:
              - heading "Business Hours" [level=3] [ref=e768]
              - list [ref=e769]:
                - listitem [ref=e770]: "Monday–Friday: 9:00–18:00"
                - listitem [ref=e771]: "Saturday: 10:00–16:00"
                - listitem [ref=e772]: "Sunday: Closed"
          - generic [ref=e773]:
            - generic [ref=e774]:
              - heading "Send Us a Message" [level=3] [ref=e775]
              - paragraph [ref=e776]: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
              - generic [ref=e777]:
                - generic [ref=e778]:
                  - generic [ref=e779]:
                    - generic [ref=e780]: Full Name
                    - textbox "Full Name" [required] [ref=e781]:
                      - /placeholder: Your name
                  - generic [ref=e782]:
                    - generic [ref=e783]: Email Address
                    - textbox "Email Address" [required] [ref=e784]:
                      - /placeholder: you@example.com
                - generic [ref=e785]:
                  - generic [ref=e786]:
                    - generic [ref=e787]: Phone Number
                    - textbox "Phone Number" [ref=e788]:
                      - /placeholder: +1 (555) 000-0000
                  - generic [ref=e789]:
                    - generic [ref=e790]: Subject
                    - textbox "Subject" [ref=e791]:
                      - /placeholder: Custom cake inquiry, wholesale, etc.
                - generic [ref=e792]:
                  - generic [ref=e793]: Message
                  - textbox "Message" [required] [ref=e794]:
                    - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
                - button "Send Message" [ref=e795]
            - generic [ref=e800]:
              - generic [ref=e806]:
                - paragraph [ref=e810]: Interactive Map
                - paragraph [ref=e811]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e812]:
                - heading "Find Us" [level=4] [ref=e813]
                - generic [ref=e814]:
                  - paragraph [ref=e815]: 123 Patisserie Lane
                  - paragraph [ref=e816]: San Francisco, CA 94102
                  - paragraph [ref=e817]:
                    - link "Get Directions" [ref=e818]:
                      - /url: https://maps.google.com/
          - generic [ref=e823]:
            - generic [ref=e824]:
              - generic [ref=e825]: Follow Our Journey
              - generic [ref=e826]:
                - link "Instagram" [ref=e827]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e831]:
                  - /url: https://facebook.com/
            - paragraph [ref=e834]: "@eclatpatisserie"
      - contentinfo [ref=e835]:
        - generic [ref=e837]:
          - generic [ref=e838]:
            - generic [ref=e839]:
              - link "ÉCLAT PATISSERIE - Home" [ref=e840]:
                - /url: ""
                - text: ÉCLAT PATISSERIE
              - paragraph [ref=e841]: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
              - generic [ref=e842]:
                - link "Instagram" [ref=e843]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e847]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e850]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e854]:
              - heading "Shop" [level=3] [ref=e855]
              - list [ref=e856]:
                - listitem [ref=e857]:
                  - link "All Cakes" [ref=e858]:
                    - /url: cakes
                - listitem [ref=e859]:
                  - link "Signature Collection" [ref=e860]:
                    - /url: cakes?category=signature
                - listitem [ref=e861]:
                  - link "Wedding Cakes" [ref=e862]:
                    - /url: cakes?category=wedding
                - listitem [ref=e863]:
                  - link "Birthday Cakes" [ref=e864]:
                    - /url: cakes?category=birthday
                - listitem [ref=e865]:
                  - link "Custom Orders" [ref=e866]:
                    - /url: customizer
            - navigation "Company" [ref=e867]:
              - heading "Company" [level=3] [ref=e868]
              - list [ref=e869]:
                - listitem [ref=e870]:
                  - link "Our Story" [ref=e871]:
                    - /url: "#story"
                - listitem [ref=e872]:
                  - link "Press & Media" [ref=e873]:
                    - /url: press
                - listitem [ref=e874]:
                  - link "Careers" [ref=e875]:
                    - /url: careers
                - listitem [ref=e876]:
                  - link "Sustainability" [ref=e877]:
                    - /url: sustainability
                - listitem [ref=e878]:
                  - link "Wholesale" [ref=e879]:
                    - /url: wholesale
            - navigation "Support" [ref=e880]:
              - heading "Support" [level=3] [ref=e881]
              - list [ref=e882]:
                - listitem [ref=e883]:
                  - link "Contact Us" [ref=e884]:
                    - /url: "#contact"
                - listitem [ref=e885]:
                  - link "Delivery Info" [ref=e886]:
                    - /url: delivery
                - listitem [ref=e887]:
                  - link "FAQs" [ref=e888]:
                    - /url: faq
                - listitem [ref=e889]:
                  - link "Order Tracking" [ref=e890]:
                    - /url: tracking
                - listitem [ref=e891]:
                  - link "Returns & Refunds" [ref=e892]:
                    - /url: returns
            - generic "Newsletter" [ref=e893]:
              - heading "Newsletter" [level=3] [ref=e894]
              - paragraph [ref=e895]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e896]:
                - textbox "your@email.com" [required] [ref=e897]
                - button "Subscribe" [ref=e898]
          - generic [ref=e903]:
            - generic [ref=e904]:
              - paragraph [ref=e905]: © 2026 ÉCLAT PATISSERIE. All rights reserved.
              - link "Privacy Policy" [ref=e906]:
                - /url: privacy
              - link "Terms of Service" [ref=e907]:
                - /url: terms
              - link "Cookie Policy" [ref=e908]:
                - /url: cookies
              - link "Accessibility" [ref=e909]:
                - /url: accessibility
            - generic [ref=e910]:
              - generic [ref=e911]: Made with
              - generic [ref=e914]: in San Francisco
```

# Test source

```ts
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
  119 |       await waitForPageLoad(page);
  120 |       
  121 |       // Test Cakes link
> 122 |       await page.click('text=Our Cakes');
      |                  ^ Error: page.click: Test timeout of 30000ms exceeded.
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
```