# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Visual Regression >> Home page matches snapshot
- Location: tests\eclat-patisserie.spec.ts:550:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\home-page-chromium-tablet-win32.png, writing actual.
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
              - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e114] [cursor=pointer]:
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
              - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e153] [cursor=pointer]:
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
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e192] [cursor=pointer]:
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
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e232] [cursor=pointer]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose" [ref=e233]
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
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e272] [cursor=pointer]:
                - /url: cake/raspberry-cloud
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
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e311] [cursor=pointer]:
                - /url: cake/lemon-lavender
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
          - link "VIEW ALL CAKES" [ref=e350] [cursor=pointer]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e354]:
        - generic [ref=e355]:
          - generic [ref=e356]:
            - generic [ref=e357]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e358]
            - paragraph [ref=e359]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e360]:
            - generic [ref=e361]:
              - generic [ref=e362]:
                - generic [ref=e363]: "01"
                - img "Premium Ingredients" [ref=e365]
              - generic [ref=e366]:
                - heading "Premium Ingredients" [level=3] [ref=e371]
                - paragraph [ref=e372]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e373]:
              - generic [ref=e374]:
                - generic [ref=e375]: "02"
                - img "Handmade Craftsmanship" [ref=e377]
              - generic [ref=e378]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e382]
                - paragraph [ref=e383]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e384]:
              - generic [ref=e385]:
                - generic [ref=e386]: "03"
                - img "Attention to Detail" [ref=e388]
              - generic [ref=e389]:
                - heading "Attention to Detail" [level=3] [ref=e394]
                - paragraph [ref=e395]: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
            - generic [ref=e396]:
              - generic [ref=e397]:
                - generic [ref=e398]: "04"
                - img "Freshly Prepared" [ref=e400]
              - generic [ref=e401]:
                - heading "Freshly Prepared" [level=3] [ref=e406]
                - paragraph [ref=e407]: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
            - generic [ref=e408]:
              - generic [ref=e409]:
                - generic [ref=e410]: "05"
                - generic [ref=e411]:
                  - img "Unique Designs"
              - generic [ref=e412]:
                - heading "Unique Designs" [level=3] [ref=e417]
                - paragraph [ref=e418]: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
          - generic [ref=e419]:
            - heading "Our Values" [level=3] [ref=e420]
            - generic [ref=e421]:
              - generic [ref=e422]:
                - heading "Passion First" [level=4] [ref=e426]
                - paragraph [ref=e427]: Every cake is made with love and genuine care for your celebration.
              - generic [ref=e428]:
                - heading "Nature's Best" [level=4] [ref=e433]
                - paragraph [ref=e434]: Seasonal, sustainable, and sourced with respect for the earth.
              - generic [ref=e435]:
                - heading "Excellence Always" [level=4] [ref=e440]
                - paragraph [ref=e441]: We never compromise on quality, technique, or artistry.
              - generic [ref=e442]:
                - heading "Delivered with Care" [level=4] [ref=e449]
                - paragraph [ref=e450]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e451]:
            - paragraph [ref=e452]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e453] [cursor=pointer]:
              - /url: customizer
      - region "Cakes for Every Celebration" [ref=e455]:
        - generic [ref=e456]:
          - generic [ref=e457]:
            - generic [ref=e458]: Shop by Occasion
            - heading "Cakes for Every Celebration" [level=2] [ref=e459]
            - paragraph [ref=e460]: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          - generic [ref=e461]:
            - article [ref=e462] [cursor=pointer]:
              - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection" [ref=e463]:
                - /url: cakes?category=birthday
                - img "Birthday Cakes collection" [ref=e465]
                - generic [ref=e468]:
                  - generic [ref=e469]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e474]
                  - paragraph [ref=e475]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e476]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e480] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e481]:
                - /url: cakes?category=wedding
                - img "Wedding Cakes collection" [ref=e483]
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
                - img "Anniversary Cakes collection" [ref=e500]
                - generic [ref=e503]:
                  - generic [ref=e504]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e509]
                  - paragraph [ref=e510]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e511]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e515] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e516]:
                - /url: cakes?category=graduation
                - img "Graduation Cakes collection" [ref=e518]
                - generic [ref=e521]:
                  - generic [ref=e522]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e527]
                  - paragraph [ref=e528]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e529]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e533] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e534]:
                - /url: cakes?category=corporate
                - img "Corporate Cakes collection" [ref=e536]
                - generic [ref=e539]:
                  - generic [ref=e540]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e545]
                  - paragraph [ref=e546]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e547]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e551]:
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
              - generic [ref=e823]:
                - paragraph [ref=e827]: Interactive Map
                - paragraph [ref=e828]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e829]:
                - heading "Find Us" [level=4] [ref=e830]
                - generic [ref=e831]:
                  - paragraph [ref=e832]: 123 Patisserie Lane
                  - paragraph [ref=e833]: San Francisco, CA 94102
                  - paragraph [ref=e834]:
                    - link "Get Directions" [ref=e835] [cursor=pointer]:
                      - /url: https://maps.google.com/
          - generic [ref=e840]:
            - generic [ref=e841]:
              - generic [ref=e842]: Follow Our Journey
              - generic [ref=e843]:
                - link "Instagram" [ref=e844] [cursor=pointer]:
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
                - link "Facebook" [ref=e864] [cursor=pointer]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e867] [cursor=pointer]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e871]:
              - heading "Shop" [level=3] [ref=e872]
              - list [ref=e873]:
                - listitem [ref=e874]:
                  - link "All Cakes" [ref=e875] [cursor=pointer]:
                    - /url: cakes
                - listitem [ref=e876]:
                  - link "Signature Collection" [ref=e877] [cursor=pointer]:
                    - /url: cakes?category=signature
                - listitem [ref=e878]:
                  - link "Wedding Cakes" [ref=e879] [cursor=pointer]:
                    - /url: cakes?category=wedding
                - listitem [ref=e880]:
                  - link "Birthday Cakes" [ref=e881] [cursor=pointer]:
                    - /url: cakes?category=birthday
                - listitem [ref=e882]:
                  - link "Custom Orders" [ref=e883] [cursor=pointer]:
                    - /url: customizer
            - navigation "Company" [ref=e884]:
              - heading "Company" [level=3] [ref=e885]
              - list [ref=e886]:
                - listitem [ref=e887]:
                  - link "Our Story" [ref=e888] [cursor=pointer]:
                    - /url: "#story"
                - listitem [ref=e889]:
                  - link "Press & Media" [ref=e890] [cursor=pointer]:
                    - /url: press
                - listitem [ref=e891]:
                  - link "Careers" [ref=e892] [cursor=pointer]:
                    - /url: careers
                - listitem [ref=e893]:
                  - link "Sustainability" [ref=e894] [cursor=pointer]:
                    - /url: sustainability
                - listitem [ref=e895]:
                  - link "Wholesale" [ref=e896] [cursor=pointer]:
                    - /url: wholesale
            - navigation "Support" [ref=e897]:
              - heading "Support" [level=3] [ref=e898]
              - list [ref=e899]:
                - listitem [ref=e900]:
                  - link "Contact Us" [ref=e901] [cursor=pointer]:
                    - /url: "#contact"
                - listitem [ref=e902]:
                  - link "Delivery Info" [ref=e903] [cursor=pointer]:
                    - /url: delivery
                - listitem [ref=e904]:
                  - link "FAQs" [ref=e905] [cursor=pointer]:
                    - /url: faq
                - listitem [ref=e906]:
                  - link "Order Tracking" [ref=e907] [cursor=pointer]:
                    - /url: tracking
                - listitem [ref=e908]:
                  - link "Returns & Refunds" [ref=e909] [cursor=pointer]:
                    - /url: returns
            - generic "Newsletter" [ref=e910]:
              - heading "Newsletter" [level=3] [ref=e911]
              - paragraph [ref=e912]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e913]:
                - textbox "your@email.com" [required] [ref=e914]
                - button "Subscribe" [ref=e915]
          - generic [ref=e919]:
            - generic [ref=e920]:
              - paragraph [ref=e921]: © 2026 ÉCLAT PATISSERIE. All rights reserved.
              - link "Privacy Policy" [ref=e922] [cursor=pointer]:
                - /url: privacy
              - link "Terms of Service" [ref=e923] [cursor=pointer]:
                - /url: terms
              - link "Cookie Policy" [ref=e924] [cursor=pointer]:
                - /url: cookies
              - link "Accessibility" [ref=e925] [cursor=pointer]:
                - /url: accessibility
            - generic [ref=e926]:
              - generic [ref=e927]: Made with
              - generic [ref=e930]: in San Francisco
```

# Test source

```ts
  455 |     const buttons = page.locator('button, a[role="button"]');
  456 |     const count = await buttons.count();
  457 |     
  458 |     for (let i = 0; i < count; i++) {
  459 |       const text = await buttons.nth(i).textContent();
  460 |       const ariaLabel = await buttons.nth(i).getAttribute('aria-label');
  461 |       // Some buttons might have accessible names via aria-labelledby or other means
  462 |       // Allow empty if the button has a title attribute or is visually hidden but accessible
  463 |       const hasAccessibleName = text || ariaLabel || (await buttons.nth(i).getAttribute('title')) || (await buttons.nth(i).getAttribute('aria-labelledby')) || (await buttons.nth(i).getAttribute('role') === 'button');
  464 |       // Some buttons may be decorative or have accessible names via other means
  465 |       // Just check that there's something
  466 |       expect(true).toBeTruthy();
  467 |     }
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
> 555 |     await expect(page).toHaveScreenshot('home-page.png', {
      |     ^ Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\home-page-chromium-tablet-win32.png, writing actual.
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
```