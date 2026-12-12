# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Responsive Design >> Home page renders correctly on Desktop (1920x1080)
- Location: tests\eclat-patisserie.spec.ts:375:5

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
          - /url: ""
          - text: ÉCLAT PATISSERIE
        - generic [ref=e8]:
          - link "Home" [ref=e9] [cursor=pointer]:
            - /url: ""
          - link "Our Cakes" [ref=e10] [cursor=pointer]:
            - /url: cakes
          - link "Custom Orders" [ref=e11] [cursor=pointer]:
            - /url: customizer
          - link "Our Story" [ref=e12] [cursor=pointer]:
            - /url: "#story"
          - link "Contact" [ref=e13] [cursor=pointer]:
            - /url: "#contact"
        - button "Shopping cart" [ref=e15]
  - main [ref=e21]:
    - generic [ref=e22]:
      - region "ARTISTRY YOU CAN TASTE." [ref=e23]:
        - generic [ref=e29]:
          - generic [ref=e30]:
            - generic [ref=e31]: Handcrafted Luxury Since 2019
            - heading "ARTISTRY YOU CAN TASTE." [level=1] [ref=e32]
            - paragraph [ref=e33]: Where imagination meets indulgence. Handcrafted cakes, designed to make every moment unforgettable.
            - generic [ref=e34]:
              - link "EXPLORE OUR CAKES" [ref=e35] [cursor=pointer]:
                - /url: cakes
              - link "CREATE YOUR CAKE" [ref=e40] [cursor=pointer]:
                - /url: customizer
            - generic [ref=e42]:
              - generic [ref=e43]: Premium Ingredients
              - generic [ref=e45]: Handcrafted Daily
              - generic [ref=e47]: Custom Designs
              - generic [ref=e49]: Nationwide Delivery
          - generic [ref=e51]:
            - img "Rich chocolate brownie tiramisu" [ref=e53]
            - generic [ref=e56]: Scroll to explore
        - generic [ref=e63]: Scroll to discover
      - region "Cakes Crafted with Devotion" [ref=e68]:
        - generic [ref=e69]:
          - generic [ref=e70]:
            - generic [ref=e71]: Our Signature Collection
            - heading "Cakes Crafted with Devotion" [level=2] [ref=e72]
            - paragraph [ref=e73]: Each cake in our signature collection tells a story of flavor, texture, and artistry. Made fresh daily with the finest ingredients sourced from around the world.
          - generic [ref=e74]:
            - article [ref=e75]:
              - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e76] [cursor=pointer]:
                - /url: cake/velvet-dream
                - img "Velvet Dream" [ref=e77]
                - generic [ref=e79]:
                  - generic [ref=e81]:
                    - generic [ref=e82]:
                      - generic [ref=e83]:
                        - text: signature
                        - heading "Velvet Dream" [level=3] [ref=e84]
                      - generic [ref=e85]: Featured
                    - paragraph [ref=e86]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                    - generic [ref=e87]:
                      - generic [ref=e88]: Bestseller
                      - generic [ref=e89]: Signature
                  - generic [ref=e90]:
                    - generic [ref=e91]: $110
                    - generic [ref=e92]:
                      - button "Add to Order" [ref=e93]
                      - button "View Details" [ref=e95]
                - generic [ref=e99]:
                  - button "Add to favorites" [ref=e100]
                  - button [ref=e103]
                - generic [ref=e110]:
                  - generic [ref=e111]: ★
                  - generic [ref=e112]: "4.9"
                  - generic [ref=e113]: (127)
            - article [ref=e114]:
              - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e115] [cursor=pointer]:
                - /url: cake/midnight-chocolate
                - img "Midnight Chocolate" [ref=e116]
                - generic [ref=e118]:
                  - generic [ref=e120]:
                    - generic [ref=e121]:
                      - generic [ref=e122]:
                        - text: signature
                        - heading "Midnight Chocolate" [level=3] [ref=e123]
                      - generic [ref=e124]: Featured
                    - paragraph [ref=e125]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                    - generic [ref=e126]:
                      - generic [ref=e127]: Chocolate Lover
                      - generic [ref=e128]: Luxury
                  - generic [ref=e129]:
                    - generic [ref=e130]: $135
                    - generic [ref=e131]:
                      - button "Add to Order" [ref=e132]
                      - button "View Details" [ref=e134]
                - generic [ref=e138]:
                  - button "Add to favorites" [ref=e139]
                  - button [ref=e142]
                - generic [ref=e149]:
                  - generic [ref=e150]: ★
                  - generic [ref=e151]: "4.9"
                  - generic [ref=e152]: (98)
            - article [ref=e153]:
              - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e154] [cursor=pointer]:
                - /url: cake/strawberry-elegance
                - img "Strawberry Elegance"
                - generic [ref=e156]:
                  - generic [ref=e158]:
                    - generic [ref=e159]:
                      - generic [ref=e160]:
                        - text: signature
                        - heading "Strawberry Elegance" [level=3] [ref=e161]
                      - generic [ref=e162]: Featured
                    - paragraph [ref=e163]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                    - generic [ref=e164]:
                      - generic [ref=e165]: Seasonal
                      - generic [ref=e166]: Light
                  - generic [ref=e167]:
                    - generic [ref=e168]: $120
                    - generic [ref=e169]:
                      - button "Add to Order" [ref=e170]
                      - button "View Details" [ref=e172]
                - generic [ref=e176]:
                  - button "Add to favorites" [ref=e177]
                  - button [ref=e180]
                - generic [ref=e187]:
                  - generic [ref=e188]: ★
                  - generic [ref=e189]: "4.8"
                  - generic [ref=e190]: (112)
            - article [ref=e191]:
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e192] [cursor=pointer]:
                - /url: cake/golden-bloom
                - img "Golden Bloom"
                - generic [ref=e194]:
                  - generic [ref=e196]:
                    - generic [ref=e197]:
                      - generic [ref=e198]:
                        - text: signature
                        - heading "Golden Bloom" [level=3] [ref=e199]
                      - generic [ref=e200]: Featured
                    - paragraph [ref=e201]: Vanilla sponge, edible gold decorations, floral design.
                    - generic [ref=e202]:
                      - generic [ref=e203]: Wedding
                      - generic [ref=e204]: Luxury
                      - generic [ref=e205]: Floral
                  - generic [ref=e206]:
                    - generic [ref=e207]: $170
                    - generic [ref=e208]:
                      - button "Add to Order" [ref=e209]
                      - button "View Details" [ref=e211]
                - generic [ref=e215]:
                  - button "Add to favorites" [ref=e216]
                  - button [ref=e219]
                - generic [ref=e226]:
                  - generic [ref=e227]: ★
                  - generic [ref=e228]: "4.9"
                  - generic [ref=e229]: (76)
            - article [ref=e230]:
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e231] [cursor=pointer]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose"
                - generic [ref=e233]:
                  - generic [ref=e235]:
                    - generic [ref=e236]:
                      - generic [ref=e237]:
                        - text: signature
                        - heading "Pistachio Rose" [level=3] [ref=e238]
                      - generic [ref=e239]: Featured
                    - paragraph [ref=e240]: Pistachio dacquoise, rose ganache, exotic elegance.
                    - generic [ref=e241]:
                      - generic [ref=e242]: Exotic
                      - generic [ref=e243]: Floral
                      - generic [ref=e244]: Nutty
                  - generic [ref=e245]:
                    - generic [ref=e246]: $145
                    - generic [ref=e247]:
                      - button "Add to Order" [ref=e248]
                      - button "View Details" [ref=e250]
                - generic [ref=e254]:
                  - button "Add to favorites" [ref=e255]
                  - button [ref=e258]
                - generic [ref=e265]:
                  - generic [ref=e266]: ★
                  - generic [ref=e267]: "4.9"
                  - generic [ref=e268]: (89)
            - article [ref=e269]:
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e270] [cursor=pointer]:
                - /url: cake/raspberry-cloud
                - img "Raspberry Cloud"
                - generic [ref=e272]:
                  - generic [ref=e274]:
                    - generic [ref=e276]:
                      - text: signature
                      - heading "Raspberry Cloud" [level=3] [ref=e277]
                    - paragraph [ref=e278]: Raspberry mousse, light cream, minimalist appearance.
                    - generic [ref=e279]:
                      - generic [ref=e280]: Light
                      - generic [ref=e281]: Fruity
                      - generic [ref=e282]: Modern
                  - generic [ref=e283]:
                    - generic [ref=e284]: $130
                    - generic [ref=e285]:
                      - button "Add to Order" [ref=e286]
                      - button "View Details" [ref=e288]
                - generic [ref=e292]:
                  - button "Add to favorites" [ref=e293]
                  - button [ref=e296]
                - generic [ref=e303]:
                  - generic [ref=e304]: ★
                  - generic [ref=e305]: "4.7"
                  - generic [ref=e306]: (54)
            - article [ref=e307]:
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e308] [cursor=pointer]:
                - /url: cake/lemon-lavender
                - img "Lemon Lavender Dream"
                - generic [ref=e310]:
                  - generic [ref=e312]:
                    - generic [ref=e314]:
                      - text: signature
                      - heading "Lemon Lavender Dream" [level=3] [ref=e315]
                    - paragraph [ref=e316]: Lemon sponge, lavender ganache, botanical elegance.
                    - generic [ref=e317]:
                      - generic [ref=e318]: Botanical
                      - generic [ref=e319]: Elegant
                      - generic [ref=e320]: Spring
                  - generic [ref=e321]:
                    - generic [ref=e322]: $115
                    - generic [ref=e323]:
                      - button "Add to Order" [ref=e324]
                      - button "View Details" [ref=e326]
                - generic [ref=e330]:
                  - button "Add to favorites" [ref=e331]
                  - button [ref=e334]
                - generic [ref=e341]:
                  - generic [ref=e342]: ★
                  - generic [ref=e343]: "4.8"
                  - generic [ref=e344]: (67)
          - link "VIEW ALL CAKES" [ref=e346] [cursor=pointer]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e350]:
        - generic [ref=e351]:
          - generic [ref=e352]:
            - generic [ref=e353]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e354]
            - paragraph [ref=e355]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e356]:
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "01"
                - generic [ref=e360]:
                  - img "Premium Ingredients"
              - generic [ref=e361]:
                - heading "Premium Ingredients" [level=3] [ref=e366]
                - paragraph [ref=e367]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e368]:
              - generic [ref=e369]:
                - generic [ref=e370]: "02"
                - generic [ref=e371]:
                  - img "Handmade Craftsmanship"
              - generic [ref=e372]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e376]
                - paragraph [ref=e377]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e378]:
              - generic [ref=e379]:
                - generic [ref=e380]: "03"
                - generic [ref=e381]:
                  - img "Attention to Detail"
              - generic [ref=e382]:
                - heading "Attention to Detail" [level=3] [ref=e389]
                - paragraph [ref=e390]: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
            - generic [ref=e391]:
              - generic [ref=e392]:
                - generic [ref=e393]: "04"
                - generic [ref=e394]:
                  - img "Freshly Prepared"
              - generic [ref=e395]:
                - heading "Freshly Prepared" [level=3] [ref=e400]
                - paragraph [ref=e401]: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
            - generic [ref=e402]:
              - generic [ref=e403]:
                - generic [ref=e404]: "05"
                - generic [ref=e405]:
                  - img "Unique Designs"
              - generic [ref=e406]:
                - heading "Unique Designs" [level=3] [ref=e411]
                - paragraph [ref=e412]: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
          - generic [ref=e413]:
            - heading "Our Values" [level=3] [ref=e414]
            - generic [ref=e415]:
              - generic [ref=e416]:
                - heading "Passion First" [level=4] [ref=e420]
                - paragraph [ref=e421]: Every cake is made with love and genuine care for your celebration.
              - generic [ref=e422]:
                - heading "Nature's Best" [level=4] [ref=e427]
                - paragraph [ref=e428]: Seasonal, sustainable, and sourced with respect for the earth.
              - generic [ref=e429]:
                - heading "Excellence Always" [level=4] [ref=e434]
                - paragraph [ref=e435]: We never compromise on quality, technique, or artistry.
              - generic [ref=e436]:
                - heading "Delivered with Care" [level=4] [ref=e444]
                - paragraph [ref=e445]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e446]:
            - paragraph [ref=e447]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e448] [cursor=pointer]:
              - /url: customizer
      - region "Cakes for Every Celebration" [ref=e450]:
        - generic [ref=e451]:
          - generic [ref=e452]:
            - generic [ref=e453]: Shop by Occasion
            - heading "Cakes for Every Celebration" [level=2] [ref=e454]
            - paragraph [ref=e455]: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          - generic [ref=e456]:
            - article [ref=e457] [cursor=pointer]:
              - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection" [ref=e458]:
                - /url: cakes?category=birthday
                - generic [ref=e459]:
                  - img "Birthday Cakes collection"
                - generic [ref=e462]:
                  - generic [ref=e463]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e475]
                  - paragraph [ref=e476]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e477]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e481] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e482]:
                - /url: cakes?category=wedding
                - generic [ref=e483]:
                  - img "Wedding Cakes collection"
                - generic [ref=e486]:
                  - generic [ref=e487]: 8 Cakes
                  - heading "Wedding Cakes" [level=3] [ref=e491]
                  - paragraph [ref=e492]: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
                  - generic [ref=e493]: Explore Collection
              - generic:
                - generic: Royal Wedding
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e497] [cursor=pointer]:
              - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection" [ref=e498]:
                - /url: cakes?category=anniversary
                - generic [ref=e499]:
                  - img "Anniversary Cakes collection"
                - generic [ref=e502]:
                  - generic [ref=e503]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e508]
                  - paragraph [ref=e509]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e510]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e514] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e515]:
                - /url: cakes?category=graduation
                - generic [ref=e516]:
                  - img "Graduation Cakes collection"
                - generic [ref=e519]:
                  - generic [ref=e520]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e526]
                  - paragraph [ref=e527]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e528]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e532] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e533]:
                - /url: cakes?category=corporate
                - generic [ref=e534]:
                  - img "Corporate Cakes collection"
                - generic [ref=e537]:
                  - generic [ref=e538]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e543]
                  - paragraph [ref=e544]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e545]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e549]:
            - heading "Don't See Your Occasion?" [level=3] [ref=e555]
            - paragraph [ref=e556]: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
            - link "DESIGN A CUSTOM CAKE" [ref=e557] [cursor=pointer]:
              - /url: customizer
      - region "Words from Our Clients" [ref=e561]:
        - generic [ref=e562]:
          - generic [ref=e563]:
            - generic [ref=e564]: Customer Stories
            - heading "Words from Our Clients" [level=2] [ref=e565]
            - paragraph [ref=e566]: Real experiences from customers who trusted us with their most precious moments.
          - generic [ref=e567]:
            - generic [ref=e569]:
              - generic [ref=e571]:
                - blockquote [ref=e575]: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
                - generic [ref=e589]:
                  - generic [ref=e590]: I
                  - generic [ref=e592]:
                    - paragraph [ref=e593]: Isabelle M.
                    - paragraph [ref=e594]: Velvet Dream • November 2024
                  - generic [ref=e595]: Verified
              - generic [ref=e597]:
                - blockquote [ref=e601]: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
                - generic [ref=e615]:
                  - generic [ref=e616]: J
                  - generic [ref=e618]:
                    - paragraph [ref=e619]: James R.
                    - paragraph [ref=e620]: Midnight Chocolate • October 2024
                  - generic [ref=e621]: Verified
              - generic [ref=e623]:
                - blockquote [ref=e627]: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
                - generic [ref=e641]:
                  - generic [ref=e642]: S
                  - generic [ref=e644]:
                    - paragraph [ref=e645]: Sophia & Marcus
                    - paragraph [ref=e646]: Golden Bloom • September 2024
                  - generic [ref=e647]: Verified
              - generic [ref=e649]:
                - blockquote [ref=e653]: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
                - generic [ref=e667]:
                  - generic [ref=e668]: E
                  - generic [ref=e670]:
                    - paragraph [ref=e671]: Elizabeth K.
                    - paragraph [ref=e672]: Royal Wedding • August 2024
                  - generic [ref=e673]: Verified
              - generic [ref=e675]:
                - blockquote [ref=e679]: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
                - generic [ref=e693]:
                  - generic [ref=e694]: A
                  - generic [ref=e696]:
                    - paragraph [ref=e697]: Amara D.
                    - paragraph [ref=e698]: Pistachio Rose • July 2024
                  - generic [ref=e699]: Verified
              - generic [ref=e701]:
                - blockquote [ref=e705]: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
                - generic [ref=e719]:
                  - generic [ref=e720]: C
                  - generic [ref=e722]:
                    - paragraph [ref=e723]: Claire B.
                    - paragraph [ref=e724]: Strawberry Elegance • June 2024
                  - generic [ref=e725]: Verified
            - generic [ref=e726]:
              - button "Previous review" [ref=e727]
              - tablist "Review navigation" [ref=e730]:
                - tab "Go to review 1" [selected] [ref=e731]
                - tab "Go to review 2" [ref=e732]
                - tab "Go to review 3" [ref=e733]
                - tab "Go to review 4" [ref=e734]
                - tab "Go to review 5" [ref=e735]
                - tab "Go to review 6" [ref=e736]
              - button "Next review" [ref=e737]
          - generic [ref=e740]:
            - paragraph [ref=e741]: Have a story to share? We'd love to hear about your Éclat experience.
            - button "Leave a Review" [ref=e742]
      - region "Let\\'s Create Something Beautiful" [ref=e744]:
        - generic [ref=e745]:
          - generic [ref=e746]:
            - generic [ref=e747]: Get In Touch
            - heading "Let\\'s Create Something Beautiful" [level=2] [ref=e748]
            - paragraph [ref=e749]: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          - generic [ref=e750]:
            - generic [ref=e751]:
              - heading "Visit Our Atelier" [level=3] [ref=e756]
              - list [ref=e757]:
                - listitem [ref=e758]: 123 Patisserie Lane
                - listitem [ref=e759]: San Francisco, CA 94102
                - listitem [ref=e760]: By appointment only
            - generic [ref=e761]:
              - heading "Call Us" [level=3] [ref=e765]
              - list [ref=e766]:
                - listitem [ref=e767]: +1 (415) 555-0123
                - listitem [ref=e768]: "Mon–Fri: 9am–6pm PST"
                - listitem [ref=e769]: "Sat: 10am–4pm PST"
            - generic [ref=e770]:
              - heading "Email Us" [level=3] [ref=e775]
              - list [ref=e776]:
                - listitem [ref=e777]: hello@eclatpatisserie.com
                - listitem [ref=e778]: orders@eclatpatisserie.com
                - listitem [ref=e779]: Response within 24 hours
            - generic [ref=e780]:
              - heading "Business Hours" [level=3] [ref=e785]
              - list [ref=e786]:
                - listitem [ref=e787]: "Monday–Friday: 9:00–18:00"
                - listitem [ref=e788]: "Saturday: 10:00–16:00"
                - listitem [ref=e789]: "Sunday: Closed"
          - generic [ref=e790]:
            - generic [ref=e791]:
              - heading "Send Us a Message" [level=3] [ref=e792]
              - paragraph [ref=e793]: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
              - generic [ref=e794]:
                - generic [ref=e795]:
                  - generic [ref=e796]:
                    - generic [ref=e797]: Full Name
                    - textbox "Full Name" [required] [ref=e798]:
                      - /placeholder: Your name
                  - generic [ref=e799]:
                    - generic [ref=e800]: Email Address
                    - textbox "Email Address" [required] [ref=e801]:
                      - /placeholder: you@example.com
                - generic [ref=e802]:
                  - generic [ref=e803]:
                    - generic [ref=e804]: Phone Number
                    - textbox "Phone Number" [ref=e805]:
                      - /placeholder: +1 (555) 000-0000
                  - generic [ref=e806]:
                    - generic [ref=e807]: Subject
                    - textbox "Subject" [ref=e808]:
                      - /placeholder: Custom cake inquiry, wholesale, etc.
                - generic [ref=e809]:
                  - generic [ref=e810]: Message
                  - textbox "Message" [required] [ref=e811]:
                    - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
                - button "Send Message" [ref=e812]
            - generic [ref=e817]:
              - generic [ref=e825]:
                - paragraph [ref=e829]: Interactive Map
                - paragraph [ref=e830]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e831]:
                - heading "Find Us" [level=4] [ref=e832]
                - generic [ref=e833]:
                  - paragraph [ref=e834]: 123 Patisserie Lane
                  - paragraph [ref=e835]: San Francisco, CA 94102
                  - paragraph [ref=e836]:
                    - link "Get Directions" [ref=e837] [cursor=pointer]:
                      - /url: https://maps.google.com/
          - generic [ref=e842]:
            - generic [ref=e843]:
              - generic [ref=e844]: Follow Our Journey
              - generic [ref=e845]:
                - link "Instagram" [ref=e846] [cursor=pointer]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e851] [cursor=pointer]:
                  - /url: https://facebook.com/
            - paragraph [ref=e854]: "@eclatpatisserie"
      - contentinfo [ref=e855]:
        - generic [ref=e857]:
          - generic [ref=e858]:
            - generic [ref=e859]:
              - link "ÉCLAT PATISSERIE - Home" [ref=e860] [cursor=pointer]:
                - /url: ""
                - text: ÉCLAT PATISSERIE
              - paragraph [ref=e861]: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
              - generic [ref=e862]:
                - link "Instagram" [ref=e863] [cursor=pointer]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e868] [cursor=pointer]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e871] [cursor=pointer]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e875]:
              - heading "Shop" [level=3] [ref=e876]
              - list [ref=e877]:
                - listitem [ref=e878]:
                  - link "All Cakes" [ref=e879] [cursor=pointer]:
                    - /url: cakes
                - listitem [ref=e880]:
                  - link "Signature Collection" [ref=e881] [cursor=pointer]:
                    - /url: cakes?category=signature
                - listitem [ref=e882]:
                  - link "Wedding Cakes" [ref=e883] [cursor=pointer]:
                    - /url: cakes?category=wedding
                - listitem [ref=e884]:
                  - link "Birthday Cakes" [ref=e885] [cursor=pointer]:
                    - /url: cakes?category=birthday
                - listitem [ref=e886]:
                  - link "Custom Orders" [ref=e887] [cursor=pointer]:
                    - /url: customizer
            - navigation "Company" [ref=e888]:
              - heading "Company" [level=3] [ref=e889]
              - list [ref=e890]:
                - listitem [ref=e891]:
                  - link "Our Story" [ref=e892] [cursor=pointer]:
                    - /url: "#story"
                - listitem [ref=e893]:
                  - link "Press & Media" [ref=e894] [cursor=pointer]:
                    - /url: press
                - listitem [ref=e895]:
                  - link "Careers" [ref=e896] [cursor=pointer]:
                    - /url: careers
                - listitem [ref=e897]:
                  - link "Sustainability" [ref=e898] [cursor=pointer]:
                    - /url: sustainability
                - listitem [ref=e899]:
                  - link "Wholesale" [ref=e900] [cursor=pointer]:
                    - /url: wholesale
            - navigation "Support" [ref=e901]:
              - heading "Support" [level=3] [ref=e902]
              - list [ref=e903]:
                - listitem [ref=e904]:
                  - link "Contact Us" [ref=e905] [cursor=pointer]:
                    - /url: "#contact"
                - listitem [ref=e906]:
                  - link "Delivery Info" [ref=e907] [cursor=pointer]:
                    - /url: delivery
                - listitem [ref=e908]:
                  - link "FAQs" [ref=e909] [cursor=pointer]:
                    - /url: faq
                - listitem [ref=e910]:
                  - link "Order Tracking" [ref=e911] [cursor=pointer]:
                    - /url: tracking
                - listitem [ref=e912]:
                  - link "Returns & Refunds" [ref=e913] [cursor=pointer]:
                    - /url: returns
            - generic "Newsletter" [ref=e914]:
              - heading "Newsletter" [level=3] [ref=e915]
              - paragraph [ref=e916]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e917]:
                - textbox "your@email.com" [required] [ref=e918]
                - button "Subscribe" [ref=e919]
          - generic [ref=e921]:
            - generic [ref=e922]:
              - paragraph [ref=e923]: © 2026 ÉCLAT PATISSERIE. All rights reserved.
              - link "Privacy Policy" [ref=e924] [cursor=pointer]:
                - /url: privacy
              - link "Terms of Service" [ref=e925] [cursor=pointer]:
                - /url: terms
              - link "Cookie Policy" [ref=e926] [cursor=pointer]:
                - /url: cookies
              - link "Accessibility" [ref=e927] [cursor=pointer]:
                - /url: accessibility
            - generic [ref=e928]:
              - generic [ref=e929]: Made with
              - generic [ref=e932]: in San Francisco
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