# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> ÉCLAT PATISSERIE - Core Functionality >> Navigation >> mobile menu works on small screens
- Location: tests\eclat-patisserie.spec.ts:138:5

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
          - button "Shopping cart" [ref=e9]
          - button "Open menu" [ref=e15]
  - main [ref=e20]:
    - generic [ref=e21]:
      - region "ARTISTRY YOU CAN TASTE." [ref=e22]:
        - generic [ref=e28]:
          - generic [ref=e29]:
            - generic [ref=e30]: Handcrafted Luxury Since 2019
            - heading "ARTISTRY YOU CAN TASTE." [level=1] [ref=e31]
            - paragraph [ref=e32]: Where imagination meets indulgence. Handcrafted cakes, designed to make every moment unforgettable.
            - generic [ref=e33]:
              - link "EXPLORE OUR CAKES" [ref=e34] [cursor=pointer]:
                - /url: cakes
              - link "CREATE YOUR CAKE" [ref=e39] [cursor=pointer]:
                - /url: customizer
            - generic [ref=e41]:
              - generic [ref=e42]: Premium Ingredients
              - generic [ref=e44]: Handcrafted Daily
              - generic [ref=e46]: Custom Designs
              - generic [ref=e48]: Nationwide Delivery
          - generic [ref=e50]:
            - img "Rich chocolate brownie tiramisu" [ref=e52]
            - generic [ref=e55]: Scroll to explore
        - generic [ref=e62]: Scroll to discover
      - region "Cakes Crafted with Devotion" [ref=e67]:
        - generic [ref=e68]:
          - generic [ref=e69]:
            - generic [ref=e70]: Our Signature Collection
            - heading "Cakes Crafted with Devotion" [level=2] [ref=e71]
            - paragraph [ref=e72]: Each cake in our signature collection tells a story of flavor, texture, and artistry. Made fresh daily with the finest ingredients sourced from around the world.
          - generic [ref=e73]:
            - article [ref=e74]:
              - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e75] [cursor=pointer]:
                - /url: cake/velvet-dream
                - img "Velvet Dream"
                - generic [ref=e77]:
                  - generic [ref=e79]:
                    - generic [ref=e80]:
                      - generic [ref=e81]:
                        - text: signature
                        - heading "Velvet Dream" [level=3] [ref=e82]
                      - generic [ref=e83]: Featured
                    - paragraph [ref=e84]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                    - generic [ref=e85]:
                      - generic [ref=e86]: Bestseller
                      - generic [ref=e87]: Signature
                  - generic [ref=e88]:
                    - generic [ref=e89]: $110
                    - generic [ref=e90]:
                      - button "Add to Order" [ref=e91]
                      - button "View Details" [ref=e93]
                - generic [ref=e97]:
                  - button "Add to favorites" [ref=e98]
                  - button [ref=e101]
                - generic [ref=e108]:
                  - generic [ref=e109]: ★
                  - generic [ref=e110]: "4.9"
                  - generic [ref=e111]: (127)
            - article [ref=e112]:
              - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e113] [cursor=pointer]:
                - /url: cake/midnight-chocolate
                - img "Midnight Chocolate"
                - generic [ref=e115]:
                  - generic [ref=e117]:
                    - generic [ref=e118]:
                      - generic [ref=e119]:
                        - text: signature
                        - heading "Midnight Chocolate" [level=3] [ref=e120]
                      - generic [ref=e121]: Featured
                    - paragraph [ref=e122]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                    - generic [ref=e123]:
                      - generic [ref=e124]: Chocolate Lover
                      - generic [ref=e125]: Luxury
                  - generic [ref=e126]:
                    - generic [ref=e127]: $135
                    - generic [ref=e128]:
                      - button "Add to Order" [ref=e129]
                      - button "View Details" [ref=e131]
                - generic [ref=e135]:
                  - button "Add to favorites" [ref=e136]
                  - button [ref=e139]
                - generic [ref=e146]:
                  - generic [ref=e147]: ★
                  - generic [ref=e148]: "4.9"
                  - generic [ref=e149]: (98)
            - article [ref=e150]:
              - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e151] [cursor=pointer]:
                - /url: cake/strawberry-elegance
                - img "Strawberry Elegance"
                - generic [ref=e153]:
                  - generic [ref=e155]:
                    - generic [ref=e156]:
                      - generic [ref=e157]:
                        - text: signature
                        - heading "Strawberry Elegance" [level=3] [ref=e158]
                      - generic [ref=e159]: Featured
                    - paragraph [ref=e160]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                    - generic [ref=e161]:
                      - generic [ref=e162]: Seasonal
                      - generic [ref=e163]: Light
                  - generic [ref=e164]:
                    - generic [ref=e165]: $120
                    - generic [ref=e166]:
                      - button "Add to Order" [ref=e167]
                      - button "View Details" [ref=e169]
                - generic [ref=e173]:
                  - button "Add to favorites" [ref=e174]
                  - button [ref=e177]
                - generic [ref=e184]:
                  - generic [ref=e185]: ★
                  - generic [ref=e186]: "4.8"
                  - generic [ref=e187]: (112)
            - article [ref=e188]:
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e189] [cursor=pointer]:
                - /url: cake/golden-bloom
                - img "Golden Bloom"
                - generic [ref=e191]:
                  - generic [ref=e193]:
                    - generic [ref=e194]:
                      - generic [ref=e195]:
                        - text: signature
                        - heading "Golden Bloom" [level=3] [ref=e196]
                      - generic [ref=e197]: Featured
                    - paragraph [ref=e198]: Vanilla sponge, edible gold decorations, floral design.
                    - generic [ref=e199]:
                      - generic [ref=e200]: Wedding
                      - generic [ref=e201]: Luxury
                      - generic [ref=e202]: Floral
                  - generic [ref=e203]:
                    - generic [ref=e204]: $170
                    - generic [ref=e205]:
                      - button "Add to Order" [ref=e206]
                      - button "View Details" [ref=e208]
                - generic [ref=e212]:
                  - button "Add to favorites" [ref=e213]
                  - button [ref=e216]
                - generic [ref=e223]:
                  - generic [ref=e224]: ★
                  - generic [ref=e225]: "4.9"
                  - generic [ref=e226]: (76)
            - article [ref=e227]:
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e228] [cursor=pointer]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose"
                - generic [ref=e230]:
                  - generic [ref=e232]:
                    - generic [ref=e233]:
                      - generic [ref=e234]:
                        - text: signature
                        - heading "Pistachio Rose" [level=3] [ref=e235]
                      - generic [ref=e236]: Featured
                    - paragraph [ref=e237]: Pistachio dacquoise, rose ganache, exotic elegance.
                    - generic [ref=e238]:
                      - generic [ref=e239]: Exotic
                      - generic [ref=e240]: Floral
                      - generic [ref=e241]: Nutty
                  - generic [ref=e242]:
                    - generic [ref=e243]: $145
                    - generic [ref=e244]:
                      - button "Add to Order" [ref=e245]
                      - button "View Details" [ref=e247]
                - generic [ref=e251]:
                  - button "Add to favorites" [ref=e252]
                  - button [ref=e255]
                - generic [ref=e262]:
                  - generic [ref=e263]: ★
                  - generic [ref=e264]: "4.9"
                  - generic [ref=e265]: (89)
            - article [ref=e266]:
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e267] [cursor=pointer]:
                - /url: cake/raspberry-cloud
                - img "Raspberry Cloud"
                - generic [ref=e269]:
                  - generic [ref=e271]:
                    - generic [ref=e273]:
                      - text: signature
                      - heading "Raspberry Cloud" [level=3] [ref=e274]
                    - paragraph [ref=e275]: Raspberry mousse, light cream, minimalist appearance.
                    - generic [ref=e276]:
                      - generic [ref=e277]: Light
                      - generic [ref=e278]: Fruity
                      - generic [ref=e279]: Modern
                  - generic [ref=e280]:
                    - generic [ref=e281]: $130
                    - generic [ref=e282]:
                      - button "Add to Order" [ref=e283]
                      - button "View Details" [ref=e285]
                - generic [ref=e289]:
                  - button "Add to favorites" [ref=e290]
                  - button [ref=e293]
                - generic [ref=e300]:
                  - generic [ref=e301]: ★
                  - generic [ref=e302]: "4.7"
                  - generic [ref=e303]: (54)
            - article [ref=e304]:
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e305] [cursor=pointer]:
                - /url: cake/lemon-lavender
                - img "Lemon Lavender Dream"
                - generic [ref=e307]:
                  - generic [ref=e309]:
                    - generic [ref=e311]:
                      - text: signature
                      - heading "Lemon Lavender Dream" [level=3] [ref=e312]
                    - paragraph [ref=e313]: Lemon sponge, lavender ganache, botanical elegance.
                    - generic [ref=e314]:
                      - generic [ref=e315]: Botanical
                      - generic [ref=e316]: Elegant
                      - generic [ref=e317]: Spring
                  - generic [ref=e318]:
                    - generic [ref=e319]: $115
                    - generic [ref=e320]:
                      - button "Add to Order" [ref=e321]
                      - button "View Details" [ref=e323]
                - generic [ref=e327]:
                  - button "Add to favorites" [ref=e328]
                  - button [ref=e331]
                - generic [ref=e338]:
                  - generic [ref=e339]: ★
                  - generic [ref=e340]: "4.8"
                  - generic [ref=e341]: (67)
          - link "VIEW ALL CAKES" [ref=e343] [cursor=pointer]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e347]:
        - generic [ref=e348]:
          - generic [ref=e349]:
            - generic [ref=e350]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e351]
            - paragraph [ref=e352]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e353]:
            - generic [ref=e354]:
              - generic [ref=e355]:
                - generic [ref=e356]: "01"
                - generic [ref=e357]:
                  - img "Premium Ingredients"
              - generic [ref=e358]:
                - heading "Premium Ingredients" [level=3] [ref=e363]
                - paragraph [ref=e364]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e365]:
              - generic [ref=e366]:
                - generic [ref=e367]: "02"
                - generic [ref=e368]:
                  - img "Handmade Craftsmanship"
              - generic [ref=e369]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e373]
                - paragraph [ref=e374]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e375]:
              - generic [ref=e376]:
                - generic [ref=e377]: "03"
                - generic [ref=e378]:
                  - img "Attention to Detail"
              - generic [ref=e379]:
                - heading "Attention to Detail" [level=3] [ref=e386]
                - paragraph [ref=e387]: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
            - generic [ref=e388]:
              - generic [ref=e389]:
                - generic [ref=e390]: "04"
                - generic [ref=e391]:
                  - img "Freshly Prepared"
              - generic [ref=e392]:
                - heading "Freshly Prepared" [level=3] [ref=e397]
                - paragraph [ref=e398]: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
            - generic [ref=e399]:
              - generic [ref=e400]:
                - generic [ref=e401]: "05"
                - generic [ref=e402]:
                  - img "Unique Designs"
              - generic [ref=e403]:
                - heading "Unique Designs" [level=3] [ref=e408]
                - paragraph [ref=e409]: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
          - generic [ref=e410]:
            - heading "Our Values" [level=3] [ref=e411]
            - generic [ref=e412]:
              - generic [ref=e413]:
                - heading "Passion First" [level=4] [ref=e417]
                - paragraph [ref=e418]: Every cake is made with love and genuine care for your celebration.
              - generic [ref=e419]:
                - heading "Nature's Best" [level=4] [ref=e424]
                - paragraph [ref=e425]: Seasonal, sustainable, and sourced with respect for the earth.
              - generic [ref=e426]:
                - heading "Excellence Always" [level=4] [ref=e431]
                - paragraph [ref=e432]: We never compromise on quality, technique, or artistry.
              - generic [ref=e433]:
                - heading "Delivered with Care" [level=4] [ref=e441]
                - paragraph [ref=e442]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e443]:
            - paragraph [ref=e444]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e445] [cursor=pointer]:
              - /url: customizer
      - region "Cakes for Every Celebration" [ref=e447]:
        - generic [ref=e448]:
          - generic [ref=e449]:
            - generic [ref=e450]: Shop by Occasion
            - heading "Cakes for Every Celebration" [level=2] [ref=e451]
            - paragraph [ref=e452]: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          - generic [ref=e453]:
            - article [ref=e454] [cursor=pointer]:
              - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection" [ref=e455]:
                - /url: cakes?category=birthday
                - generic [ref=e456]:
                  - img "Birthday Cakes collection"
                - generic [ref=e459]:
                  - generic [ref=e460]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e472]
                  - paragraph [ref=e473]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e474]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e478] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e479]:
                - /url: cakes?category=wedding
                - generic [ref=e480]:
                  - img "Wedding Cakes collection"
                - generic [ref=e483]:
                  - generic [ref=e484]: 8 Cakes
                  - heading "Wedding Cakes" [level=3] [ref=e488]
                  - paragraph [ref=e489]: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
                  - generic [ref=e490]: Explore Collection
              - generic:
                - generic: Royal Wedding
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e494] [cursor=pointer]:
              - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection" [ref=e495]:
                - /url: cakes?category=anniversary
                - generic [ref=e496]:
                  - img "Anniversary Cakes collection"
                - generic [ref=e499]:
                  - generic [ref=e500]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e505]
                  - paragraph [ref=e506]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e507]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e511] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e512]:
                - /url: cakes?category=graduation
                - generic [ref=e513]:
                  - img "Graduation Cakes collection"
                - generic [ref=e516]:
                  - generic [ref=e517]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e523]
                  - paragraph [ref=e524]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e525]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e529] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e530]:
                - /url: cakes?category=corporate
                - generic [ref=e531]:
                  - img "Corporate Cakes collection"
                - generic [ref=e534]:
                  - generic [ref=e535]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e540]
                  - paragraph [ref=e541]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e542]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e546]:
            - heading "Don't See Your Occasion?" [level=3] [ref=e552]
            - paragraph [ref=e553]: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
            - link "DESIGN A CUSTOM CAKE" [ref=e554] [cursor=pointer]:
              - /url: customizer
      - region "Words from Our Clients" [ref=e558]:
        - generic [ref=e559]:
          - generic [ref=e560]:
            - generic [ref=e561]: Customer Stories
            - heading "Words from Our Clients" [level=2] [ref=e562]
            - paragraph [ref=e563]: Real experiences from customers who trusted us with their most precious moments.
          - generic [ref=e564]:
            - generic [ref=e566]:
              - generic [ref=e568]:
                - blockquote [ref=e572]: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
                - generic [ref=e586]:
                  - generic [ref=e587]: I
                  - generic [ref=e589]:
                    - paragraph [ref=e590]: Isabelle M.
                    - paragraph [ref=e591]: Velvet Dream • November 2024
                  - generic [ref=e592]: Verified
              - generic [ref=e594]:
                - blockquote [ref=e598]: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
                - generic [ref=e612]:
                  - generic [ref=e613]: J
                  - generic [ref=e615]:
                    - paragraph [ref=e616]: James R.
                    - paragraph [ref=e617]: Midnight Chocolate • October 2024
                  - generic [ref=e618]: Verified
              - generic [ref=e620]:
                - blockquote [ref=e624]: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
                - generic [ref=e638]:
                  - generic [ref=e639]: S
                  - generic [ref=e641]:
                    - paragraph [ref=e642]: Sophia & Marcus
                    - paragraph [ref=e643]: Golden Bloom • September 2024
                  - generic [ref=e644]: Verified
              - generic [ref=e646]:
                - blockquote [ref=e650]: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
                - generic [ref=e664]:
                  - generic [ref=e665]: E
                  - generic [ref=e667]:
                    - paragraph [ref=e668]: Elizabeth K.
                    - paragraph [ref=e669]: Royal Wedding • August 2024
                  - generic [ref=e670]: Verified
              - generic [ref=e672]:
                - blockquote [ref=e676]: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
                - generic [ref=e690]:
                  - generic [ref=e691]: A
                  - generic [ref=e693]:
                    - paragraph [ref=e694]: Amara D.
                    - paragraph [ref=e695]: Pistachio Rose • July 2024
                  - generic [ref=e696]: Verified
              - generic [ref=e698]:
                - blockquote [ref=e702]: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
                - generic [ref=e716]:
                  - generic [ref=e717]: C
                  - generic [ref=e719]:
                    - paragraph [ref=e720]: Claire B.
                    - paragraph [ref=e721]: Strawberry Elegance • June 2024
                  - generic [ref=e722]: Verified
            - generic [ref=e723]:
              - button "Previous review" [ref=e724]
              - tablist "Review navigation" [ref=e727]:
                - tab "Go to review 1" [selected] [ref=e728]
                - tab "Go to review 2" [ref=e729]
                - tab "Go to review 3" [ref=e730]
                - tab "Go to review 4" [ref=e731]
                - tab "Go to review 5" [ref=e732]
                - tab "Go to review 6" [ref=e733]
              - button "Next review" [ref=e734]
          - generic [ref=e737]:
            - paragraph [ref=e738]: Have a story to share? We'd love to hear about your Éclat experience.
            - button "Leave a Review" [ref=e739]
      - region "Let\\'s Create Something Beautiful" [ref=e741]:
        - generic [ref=e742]:
          - generic [ref=e743]:
            - generic [ref=e744]: Get In Touch
            - heading "Let\\'s Create Something Beautiful" [level=2] [ref=e745]
            - paragraph [ref=e746]: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          - generic [ref=e747]:
            - generic [ref=e748]:
              - heading "Visit Our Atelier" [level=3] [ref=e753]
              - list [ref=e754]:
                - listitem [ref=e755]: 123 Patisserie Lane
                - listitem [ref=e756]: San Francisco, CA 94102
                - listitem [ref=e757]: By appointment only
            - generic [ref=e758]:
              - heading "Call Us" [level=3] [ref=e762]
              - list [ref=e763]:
                - listitem [ref=e764]: +1 (415) 555-0123
                - listitem [ref=e765]: "Mon–Fri: 9am–6pm PST"
                - listitem [ref=e766]: "Sat: 10am–4pm PST"
            - generic [ref=e767]:
              - heading "Email Us" [level=3] [ref=e772]
              - list [ref=e773]:
                - listitem [ref=e774]: hello@eclatpatisserie.com
                - listitem [ref=e775]: orders@eclatpatisserie.com
                - listitem [ref=e776]: Response within 24 hours
            - generic [ref=e777]:
              - heading "Business Hours" [level=3] [ref=e782]
              - list [ref=e783]:
                - listitem [ref=e784]: "Monday–Friday: 9:00–18:00"
                - listitem [ref=e785]: "Saturday: 10:00–16:00"
                - listitem [ref=e786]: "Sunday: Closed"
          - generic [ref=e787]:
            - generic [ref=e788]:
              - heading "Send Us a Message" [level=3] [ref=e789]
              - paragraph [ref=e790]: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
              - generic [ref=e791]:
                - generic [ref=e792]:
                  - generic [ref=e793]:
                    - generic [ref=e794]: Full Name
                    - textbox "Full Name" [required] [ref=e795]:
                      - /placeholder: Your name
                  - generic [ref=e796]:
                    - generic [ref=e797]: Email Address
                    - textbox "Email Address" [required] [ref=e798]:
                      - /placeholder: you@example.com
                - generic [ref=e799]:
                  - generic [ref=e800]:
                    - generic [ref=e801]: Phone Number
                    - textbox "Phone Number" [ref=e802]:
                      - /placeholder: +1 (555) 000-0000
                  - generic [ref=e803]:
                    - generic [ref=e804]: Subject
                    - textbox "Subject" [ref=e805]:
                      - /placeholder: Custom cake inquiry, wholesale, etc.
                - generic [ref=e806]:
                  - generic [ref=e807]: Message
                  - textbox "Message" [required] [ref=e808]:
                    - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
                - button "Send Message" [ref=e809]
            - generic [ref=e814]:
              - generic [ref=e822]:
                - paragraph [ref=e826]: Interactive Map
                - paragraph [ref=e827]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e828]:
                - heading "Find Us" [level=4] [ref=e829]
                - generic [ref=e830]:
                  - paragraph [ref=e831]: 123 Patisserie Lane
                  - paragraph [ref=e832]: San Francisco, CA 94102
                  - paragraph [ref=e833]:
                    - link "Get Directions" [ref=e834] [cursor=pointer]:
                      - /url: https://maps.google.com/
          - generic [ref=e839]:
            - generic [ref=e840]:
              - generic [ref=e841]: Follow Our Journey
              - generic [ref=e842]:
                - link "Instagram" [ref=e843] [cursor=pointer]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e848] [cursor=pointer]:
                  - /url: https://facebook.com/
            - paragraph [ref=e851]: "@eclatpatisserie"
      - contentinfo [ref=e852]:
        - generic [ref=e854]:
          - generic [ref=e855]:
            - generic [ref=e856]:
              - link "ÉCLAT PATISSERIE - Home" [ref=e857] [cursor=pointer]:
                - /url: ""
                - text: ÉCLAT PATISSERIE
              - paragraph [ref=e858]: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
              - generic [ref=e859]:
                - link "Instagram" [ref=e860] [cursor=pointer]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e865] [cursor=pointer]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e868] [cursor=pointer]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e872]:
              - heading "Shop" [level=3] [ref=e873]
              - list [ref=e874]:
                - listitem [ref=e875]:
                  - link "All Cakes" [ref=e876] [cursor=pointer]:
                    - /url: cakes
                - listitem [ref=e877]:
                  - link "Signature Collection" [ref=e878] [cursor=pointer]:
                    - /url: cakes?category=signature
                - listitem [ref=e879]:
                  - link "Wedding Cakes" [ref=e880] [cursor=pointer]:
                    - /url: cakes?category=wedding
                - listitem [ref=e881]:
                  - link "Birthday Cakes" [ref=e882] [cursor=pointer]:
                    - /url: cakes?category=birthday
                - listitem [ref=e883]:
                  - link "Custom Orders" [ref=e884] [cursor=pointer]:
                    - /url: customizer
            - navigation "Company" [ref=e885]:
              - heading "Company" [level=3] [ref=e886]
              - list [ref=e887]:
                - listitem [ref=e888]:
                  - link "Our Story" [ref=e889] [cursor=pointer]:
                    - /url: "#story"
                - listitem [ref=e890]:
                  - link "Press & Media" [ref=e891] [cursor=pointer]:
                    - /url: press
                - listitem [ref=e892]:
                  - link "Careers" [ref=e893] [cursor=pointer]:
                    - /url: careers
                - listitem [ref=e894]:
                  - link "Sustainability" [ref=e895] [cursor=pointer]:
                    - /url: sustainability
                - listitem [ref=e896]:
                  - link "Wholesale" [ref=e897] [cursor=pointer]:
                    - /url: wholesale
            - navigation "Support" [ref=e898]:
              - heading "Support" [level=3] [ref=e899]
              - list [ref=e900]:
                - listitem [ref=e901]:
                  - link "Contact Us" [ref=e902] [cursor=pointer]:
                    - /url: "#contact"
                - listitem [ref=e903]:
                  - link "Delivery Info" [ref=e904] [cursor=pointer]:
                    - /url: delivery
                - listitem [ref=e905]:
                  - link "FAQs" [ref=e906] [cursor=pointer]:
                    - /url: faq
                - listitem [ref=e907]:
                  - link "Order Tracking" [ref=e908] [cursor=pointer]:
                    - /url: tracking
                - listitem [ref=e909]:
                  - link "Returns & Refunds" [ref=e910] [cursor=pointer]:
                    - /url: returns
            - generic "Newsletter" [ref=e911]:
              - heading "Newsletter" [level=3] [ref=e912]
              - paragraph [ref=e913]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e914]:
                - textbox "your@email.com" [required] [ref=e915]
                - button "Subscribe" [ref=e916]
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