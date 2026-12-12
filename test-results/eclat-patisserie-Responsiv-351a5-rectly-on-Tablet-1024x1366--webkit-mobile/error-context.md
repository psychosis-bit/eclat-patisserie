# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Responsive Design >> Home page renders correctly on Tablet (1024x1366)
- Location: tests\eclat-patisserie.spec.ts:375:5

# Error details

```
Error: page.screenshot: Cannot take screenshot larger than 32767 pixels on any dimension
Call log:
  - taking page screenshot
  - waiting for fonts to load...
  - fonts loaded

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
          - link "Home" [ref=e9]:
            - /url: ""
          - link "Our Cakes" [ref=e10]:
            - /url: cakes
          - link "Custom Orders" [ref=e11]:
            - /url: customizer
          - link "Our Story" [ref=e12]:
            - /url: "#story"
          - link "Contact" [ref=e13]:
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
              - link "EXPLORE OUR CAKES" [ref=e35]:
                - /url: cakes
              - link "CREATE YOUR CAKE" [ref=e39]:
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
              - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e75]:
                - /url: cake/velvet-dream
                - img "Velvet Dream" [ref=e76]
                - generic [ref=e78]:
                  - generic [ref=e80]:
                    - generic [ref=e81]:
                      - generic [ref=e82]:
                        - text: signature
                        - heading "Velvet Dream" [level=3] [ref=e83]
                      - generic [ref=e84]: Featured
                    - paragraph [ref=e85]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                    - generic [ref=e86]:
                      - generic [ref=e87]: Bestseller
                      - generic [ref=e88]: Signature
                  - generic [ref=e89]:
                    - generic [ref=e90]: $110
                    - generic [ref=e91]:
                      - button "Add to Order" [ref=e92]
                      - button "View Details" [ref=e94]
                - generic [ref=e98]:
                  - button "Add to favorites" [ref=e99]
                  - button [ref=e102]
                - generic [ref=e109]:
                  - generic [ref=e110]: ★
                  - generic [ref=e111]: "4.9"
                  - generic [ref=e112]: (127)
            - article [ref=e113]:
              - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e114]:
                - /url: cake/midnight-chocolate
                - img "Midnight Chocolate" [ref=e115]
                - generic [ref=e117]:
                  - generic [ref=e119]:
                    - generic [ref=e120]:
                      - generic [ref=e121]:
                        - text: signature
                        - heading "Midnight Chocolate" [level=3] [ref=e122]
                      - generic [ref=e123]: Featured
                    - paragraph [ref=e124]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                    - generic [ref=e125]:
                      - generic [ref=e126]: Chocolate Lover
                      - generic [ref=e127]: Luxury
                  - generic [ref=e128]:
                    - generic [ref=e129]: $135
                    - generic [ref=e130]:
                      - button "Add to Order" [ref=e131]
                      - button "View Details" [ref=e133]
                - generic [ref=e137]:
                  - button "Add to favorites" [ref=e138]
                  - button [ref=e141]
                - generic [ref=e148]:
                  - generic [ref=e149]: ★
                  - generic [ref=e150]: "4.9"
                  - generic [ref=e151]: (98)
            - article [ref=e152]:
              - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e153]:
                - /url: cake/strawberry-elegance
                - img "Strawberry Elegance" [ref=e154]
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
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e192]:
                - /url: cake/golden-bloom
                - img "Golden Bloom" [ref=e193]
                - generic [ref=e195]:
                  - generic [ref=e197]:
                    - generic [ref=e198]:
                      - generic [ref=e199]:
                        - text: signature
                        - heading "Golden Bloom" [level=3] [ref=e200]
                      - generic [ref=e201]: Featured
                    - paragraph [ref=e202]: Vanilla sponge, edible gold decorations, floral design.
                    - generic [ref=e203]:
                      - generic [ref=e204]: Wedding
                      - generic [ref=e205]: Luxury
                      - generic [ref=e206]: Floral
                  - generic [ref=e207]:
                    - generic [ref=e208]: $170
                    - generic [ref=e209]:
                      - button "Add to Order" [ref=e210]
                      - button "View Details" [ref=e212]
                - generic [ref=e216]:
                  - button "Add to favorites" [ref=e217]
                  - button [ref=e220]
                - generic [ref=e227]:
                  - generic [ref=e228]: ★
                  - generic [ref=e229]: "4.9"
                  - generic [ref=e230]: (76)
            - article [ref=e231]:
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e232]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose"
                - generic [ref=e234]:
                  - generic [ref=e236]:
                    - generic [ref=e237]:
                      - generic [ref=e238]:
                        - text: signature
                        - heading "Pistachio Rose" [level=3] [ref=e239]
                      - generic [ref=e240]: Featured
                    - paragraph [ref=e241]: Pistachio dacquoise, rose ganache, exotic elegance.
                    - generic [ref=e242]:
                      - generic [ref=e243]: Exotic
                      - generic [ref=e244]: Floral
                      - generic [ref=e245]: Nutty
                  - generic [ref=e246]:
                    - generic [ref=e247]: $145
                    - generic [ref=e248]:
                      - button "Add to Order" [ref=e249]
                      - button "View Details" [ref=e251]
                - generic [ref=e255]:
                  - button "Add to favorites" [ref=e256]
                  - button [ref=e259]
                - generic [ref=e266]:
                  - generic [ref=e267]: ★
                  - generic [ref=e268]: "4.9"
                  - generic [ref=e269]: (89)
            - article [ref=e270]:
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e271]:
                - /url: cake/raspberry-cloud
                - img "Raspberry Cloud"
                - generic [ref=e273]:
                  - generic [ref=e275]:
                    - generic [ref=e277]:
                      - text: signature
                      - heading "Raspberry Cloud" [level=3] [ref=e278]
                    - paragraph [ref=e279]: Raspberry mousse, light cream, minimalist appearance.
                    - generic [ref=e280]:
                      - generic [ref=e281]: Light
                      - generic [ref=e282]: Fruity
                      - generic [ref=e283]: Modern
                  - generic [ref=e284]:
                    - generic [ref=e285]: $130
                    - generic [ref=e286]:
                      - button "Add to Order" [ref=e287]
                      - button "View Details" [ref=e289]
                - generic [ref=e293]:
                  - button "Add to favorites" [ref=e294]
                  - button [ref=e297]
                - generic [ref=e304]:
                  - generic [ref=e305]: ★
                  - generic [ref=e306]: "4.7"
                  - generic [ref=e307]: (54)
            - article [ref=e308]:
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e309]:
                - /url: cake/lemon-lavender
                - img "Lemon Lavender Dream"
                - generic [ref=e311]:
                  - generic [ref=e313]:
                    - generic [ref=e315]:
                      - text: signature
                      - heading "Lemon Lavender Dream" [level=3] [ref=e316]
                    - paragraph [ref=e317]: Lemon sponge, lavender ganache, botanical elegance.
                    - generic [ref=e318]:
                      - generic [ref=e319]: Botanical
                      - generic [ref=e320]: Elegant
                      - generic [ref=e321]: Spring
                  - generic [ref=e322]:
                    - generic [ref=e323]: $115
                    - generic [ref=e324]:
                      - button "Add to Order" [ref=e325]
                      - button "View Details" [ref=e327]
                - generic [ref=e331]:
                  - button "Add to favorites" [ref=e332]
                  - button [ref=e335]
                - generic [ref=e342]:
                  - generic [ref=e343]: ★
                  - generic [ref=e344]: "4.8"
                  - generic [ref=e345]: (67)
          - link "VIEW ALL CAKES" [ref=e347]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e351]:
        - generic [ref=e352]:
          - generic [ref=e353]:
            - generic [ref=e354]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e355]
            - paragraph [ref=e356]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e357]:
            - generic [ref=e358]:
              - generic [ref=e359]:
                - generic [ref=e360]: "01"
                - generic [ref=e361]:
                  - img "Premium Ingredients"
              - generic [ref=e362]:
                - heading "Premium Ingredients" [level=3] [ref=e367]
                - paragraph [ref=e368]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e369]:
              - generic [ref=e370]:
                - generic [ref=e371]: "02"
                - generic [ref=e372]:
                  - img "Handmade Craftsmanship"
              - generic [ref=e373]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e377]
                - paragraph [ref=e378]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e379]:
              - generic [ref=e380]:
                - generic [ref=e381]: "03"
                - img "Attention to Detail" [ref=e383]
              - generic [ref=e384]:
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
                - heading "Delivered with Care" [level=4] [ref=e443]
                - paragraph [ref=e444]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e445]:
            - paragraph [ref=e446]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e447]:
              - /url: customizer
      - region "Cakes for Every Celebration" [ref=e449]:
        - generic [ref=e450]:
          - generic [ref=e451]:
            - generic [ref=e452]: Shop by Occasion
            - heading "Cakes for Every Celebration" [level=2] [ref=e453]
            - paragraph [ref=e454]: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          - generic [ref=e455]:
            - article [ref=e456] [cursor=pointer]:
              - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection" [ref=e457]:
                - /url: cakes?category=birthday
                - img "Birthday Cakes collection" [ref=e459]
                - generic [ref=e462]:
                  - generic [ref=e463]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e468]
                  - paragraph [ref=e469]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e470]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e474] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e475]:
                - /url: cakes?category=wedding
                - generic [ref=e476]:
                  - img "Wedding Cakes collection"
                - generic [ref=e479]:
                  - generic [ref=e480]: 8 Cakes
                  - heading "Wedding Cakes" [level=3] [ref=e484]
                  - paragraph [ref=e485]: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
                  - generic [ref=e486]: Explore Collection
              - generic:
                - generic: Royal Wedding
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e490] [cursor=pointer]:
              - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection" [ref=e491]:
                - /url: cakes?category=anniversary
                - img "Anniversary Cakes collection" [ref=e493]
                - generic [ref=e496]:
                  - generic [ref=e497]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e502]
                  - paragraph [ref=e503]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e504]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e508] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e509]:
                - /url: cakes?category=graduation
                - img "Graduation Cakes collection" [ref=e511]
                - generic [ref=e514]:
                  - generic [ref=e515]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e520]
                  - paragraph [ref=e521]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e522]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e526] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e527]:
                - /url: cakes?category=corporate
                - img "Corporate Cakes collection" [ref=e529]
                - generic [ref=e532]:
                  - generic [ref=e533]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e538]
                  - paragraph [ref=e539]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e540]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e544]:
            - heading "Don't See Your Occasion?" [level=3] [ref=e548]
            - paragraph [ref=e549]: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
            - link "DESIGN A CUSTOM CAKE" [ref=e550]:
              - /url: customizer
      - region "Words from Our Clients" [ref=e554]:
        - generic [ref=e555]:
          - generic [ref=e556]:
            - generic [ref=e557]: Customer Stories
            - heading "Words from Our Clients" [level=2] [ref=e558]
            - paragraph [ref=e559]: Real experiences from customers who trusted us with their most precious moments.
          - generic [ref=e560]:
            - generic [ref=e562]:
              - generic [ref=e564]:
                - blockquote [ref=e568]: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
                - generic [ref=e582]:
                  - generic [ref=e583]: I
                  - generic [ref=e585]:
                    - paragraph [ref=e586]: Isabelle M.
                    - paragraph [ref=e587]: Velvet Dream • November 2024
                  - generic [ref=e588]: Verified
              - generic [ref=e590]:
                - blockquote [ref=e594]: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
                - generic [ref=e608]:
                  - generic [ref=e609]: J
                  - generic [ref=e611]:
                    - paragraph [ref=e612]: James R.
                    - paragraph [ref=e613]: Midnight Chocolate • October 2024
                  - generic [ref=e614]: Verified
              - generic [ref=e616]:
                - blockquote [ref=e620]: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
                - generic [ref=e634]:
                  - generic [ref=e635]: S
                  - generic [ref=e637]:
                    - paragraph [ref=e638]: Sophia & Marcus
                    - paragraph [ref=e639]: Golden Bloom • September 2024
                  - generic [ref=e640]: Verified
              - generic [ref=e642]:
                - blockquote [ref=e646]: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
                - generic [ref=e660]:
                  - generic [ref=e661]: E
                  - generic [ref=e663]:
                    - paragraph [ref=e664]: Elizabeth K.
                    - paragraph [ref=e665]: Royal Wedding • August 2024
                  - generic [ref=e666]: Verified
              - generic [ref=e668]:
                - blockquote [ref=e672]: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
                - generic [ref=e686]:
                  - generic [ref=e687]: A
                  - generic [ref=e689]:
                    - paragraph [ref=e690]: Amara D.
                    - paragraph [ref=e691]: Pistachio Rose • July 2024
                  - generic [ref=e692]: Verified
              - generic [ref=e694]:
                - blockquote [ref=e698]: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
                - generic [ref=e712]:
                  - generic [ref=e713]: C
                  - generic [ref=e715]:
                    - paragraph [ref=e716]: Claire B.
                    - paragraph [ref=e717]: Strawberry Elegance • June 2024
                  - generic [ref=e718]: Verified
            - generic [ref=e719]:
              - button "Previous review" [ref=e720]
              - tablist "Review navigation" [ref=e723]:
                - tab "Go to review 1" [selected] [ref=e724]
                - tab "Go to review 2" [ref=e725]
                - tab "Go to review 3" [ref=e726]
                - tab "Go to review 4" [ref=e727]
                - tab "Go to review 5" [ref=e728]
                - tab "Go to review 6" [ref=e729]
              - button "Next review" [ref=e730]
          - generic [ref=e733]:
            - paragraph [ref=e734]: Have a story to share? We'd love to hear about your Éclat experience.
            - button "Leave a Review" [ref=e735]
      - region "Let\\'s Create Something Beautiful" [ref=e737]:
        - generic [ref=e738]:
          - generic [ref=e739]:
            - generic [ref=e740]: Get In Touch
            - heading "Let\\'s Create Something Beautiful" [level=2] [ref=e741]
            - paragraph [ref=e742]: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          - generic [ref=e743]:
            - generic [ref=e744]:
              - heading "Visit Our Atelier" [level=3] [ref=e749]
              - list [ref=e750]:
                - listitem [ref=e751]: 123 Patisserie Lane
                - listitem [ref=e752]: San Francisco, CA 94102
                - listitem [ref=e753]: By appointment only
            - generic [ref=e754]:
              - heading "Call Us" [level=3] [ref=e758]
              - list [ref=e759]:
                - listitem [ref=e760]: +1 (415) 555-0123
                - listitem [ref=e761]: "Mon–Fri: 9am–6pm PST"
                - listitem [ref=e762]: "Sat: 10am–4pm PST"
            - generic [ref=e763]:
              - heading "Email Us" [level=3] [ref=e768]
              - list [ref=e769]:
                - listitem [ref=e770]: hello@eclatpatisserie.com
                - listitem [ref=e771]: orders@eclatpatisserie.com
                - listitem [ref=e772]: Response within 24 hours
            - generic [ref=e773]:
              - heading "Business Hours" [level=3] [ref=e778]
              - list [ref=e779]:
                - listitem [ref=e780]: "Monday–Friday: 9:00–18:00"
                - listitem [ref=e781]: "Saturday: 10:00–16:00"
                - listitem [ref=e782]: "Sunday: Closed"
          - generic [ref=e783]:
            - generic [ref=e784]:
              - heading "Send Us a Message" [level=3] [ref=e785]
              - paragraph [ref=e786]: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
              - generic [ref=e787]:
                - generic [ref=e788]:
                  - generic [ref=e789]:
                    - generic [ref=e790]: Full Name
                    - textbox "Full Name" [required] [ref=e791]:
                      - /placeholder: Your name
                  - generic [ref=e792]:
                    - generic [ref=e793]: Email Address
                    - textbox "Email Address" [required] [ref=e794]:
                      - /placeholder: you@example.com
                - generic [ref=e795]:
                  - generic [ref=e796]:
                    - generic [ref=e797]: Phone Number
                    - textbox "Phone Number" [ref=e798]:
                      - /placeholder: +1 (555) 000-0000
                  - generic [ref=e799]:
                    - generic [ref=e800]: Subject
                    - textbox "Subject" [ref=e801]:
                      - /placeholder: Custom cake inquiry, wholesale, etc.
                - generic [ref=e802]:
                  - generic [ref=e803]: Message
                  - textbox "Message" [required] [ref=e804]:
                    - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
                - button "Send Message" [ref=e805]
            - generic [ref=e810]:
              - generic [ref=e816]:
                - paragraph [ref=e820]: Interactive Map
                - paragraph [ref=e821]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e822]:
                - heading "Find Us" [level=4] [ref=e823]
                - generic [ref=e824]:
                  - paragraph [ref=e825]: 123 Patisserie Lane
                  - paragraph [ref=e826]: San Francisco, CA 94102
                  - paragraph [ref=e827]:
                    - link "Get Directions" [ref=e828]:
                      - /url: https://maps.google.com/
          - generic [ref=e833]:
            - generic [ref=e834]:
              - generic [ref=e835]: Follow Our Journey
              - generic [ref=e836]:
                - link "Instagram" [ref=e837]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e841]:
                  - /url: https://facebook.com/
            - paragraph [ref=e844]: "@eclatpatisserie"
      - contentinfo [ref=e845]:
        - generic [ref=e847]:
          - generic [ref=e848]:
            - generic [ref=e849]:
              - link "ÉCLAT PATISSERIE - Home" [ref=e850]:
                - /url: ""
                - text: ÉCLAT PATISSERIE
              - paragraph [ref=e851]: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
              - generic [ref=e852]:
                - link "Instagram" [ref=e853]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e857]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e860]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e864]:
              - heading "Shop" [level=3] [ref=e865]
              - list [ref=e866]:
                - listitem [ref=e867]:
                  - link "All Cakes" [ref=e868]:
                    - /url: cakes
                - listitem [ref=e869]:
                  - link "Signature Collection" [ref=e870]:
                    - /url: cakes?category=signature
                - listitem [ref=e871]:
                  - link "Wedding Cakes" [ref=e872]:
                    - /url: cakes?category=wedding
                - listitem [ref=e873]:
                  - link "Birthday Cakes" [ref=e874]:
                    - /url: cakes?category=birthday
                - listitem [ref=e875]:
                  - link "Custom Orders" [ref=e876]:
                    - /url: customizer
            - navigation "Company" [ref=e877]:
              - heading "Company" [level=3] [ref=e878]
              - list [ref=e879]:
                - listitem [ref=e880]:
                  - link "Our Story" [ref=e881]:
                    - /url: "#story"
                - listitem [ref=e882]:
                  - link "Press & Media" [ref=e883]:
                    - /url: press
                - listitem [ref=e884]:
                  - link "Careers" [ref=e885]:
                    - /url: careers
                - listitem [ref=e886]:
                  - link "Sustainability" [ref=e887]:
                    - /url: sustainability
                - listitem [ref=e888]:
                  - link "Wholesale" [ref=e889]:
                    - /url: wholesale
            - navigation "Support" [ref=e890]:
              - heading "Support" [level=3] [ref=e891]
              - list [ref=e892]:
                - listitem [ref=e893]:
                  - link "Contact Us" [ref=e894]:
                    - /url: "#contact"
                - listitem [ref=e895]:
                  - link "Delivery Info" [ref=e896]:
                    - /url: delivery
                - listitem [ref=e897]:
                  - link "FAQs" [ref=e898]:
                    - /url: faq
                - listitem [ref=e899]:
                  - link "Order Tracking" [ref=e900]:
                    - /url: tracking
                - listitem [ref=e901]:
                  - link "Returns & Refunds" [ref=e902]:
                    - /url: returns
            - generic "Newsletter" [ref=e903]:
              - heading "Newsletter" [level=3] [ref=e904]
              - paragraph [ref=e905]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e906]:
                - textbox "your@email.com" [required] [ref=e907]
                - button "Subscribe" [ref=e908]
          - generic [ref=e912]:
            - generic [ref=e913]:
              - paragraph [ref=e914]: © 2026 ÉCLAT PATISSERIE. All rights reserved.
              - link "Privacy Policy" [ref=e915]:
                - /url: privacy
              - link "Terms of Service" [ref=e916]:
                - /url: terms
              - link "Cookie Policy" [ref=e917]:
                - /url: cookies
              - link "Accessibility" [ref=e918]:
                - /url: accessibility
            - generic [ref=e919]:
              - generic [ref=e920]: Made with
              - generic [ref=e923]: in San Francisco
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
> 39  |   await page.screenshot({ 
      |              ^ Error: page.screenshot: Cannot take screenshot larger than 32767 pixels on any dimension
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
```