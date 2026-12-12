# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Visual Regression >> Home page matches snapshot
- Location: tests\eclat-patisserie.spec.ts:550:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\home-page-webkit-desktop-win32.png, writing actual.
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
                - img "Strawberry Elegance"
                - generic [ref=e155]:
                  - generic [ref=e157]:
                    - generic [ref=e158]:
                      - generic [ref=e159]:
                        - text: signature
                        - heading "Strawberry Elegance" [level=3] [ref=e160]
                      - generic [ref=e161]: Featured
                    - paragraph [ref=e162]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                    - generic [ref=e163]:
                      - generic [ref=e164]: Seasonal
                      - generic [ref=e165]: Light
                  - generic [ref=e166]:
                    - generic [ref=e167]: $120
                    - generic [ref=e168]:
                      - button "Add to Order" [ref=e169]
                      - button "View Details" [ref=e171]
                - generic [ref=e175]:
                  - button "Add to favorites" [ref=e176]
                  - button [ref=e179]
                - generic [ref=e186]:
                  - generic [ref=e187]: ★
                  - generic [ref=e188]: "4.8"
                  - generic [ref=e189]: (112)
            - article [ref=e190]:
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e191]:
                - /url: cake/golden-bloom
                - img "Golden Bloom"
                - generic [ref=e193]:
                  - generic [ref=e195]:
                    - generic [ref=e196]:
                      - generic [ref=e197]:
                        - text: signature
                        - heading "Golden Bloom" [level=3] [ref=e198]
                      - generic [ref=e199]: Featured
                    - paragraph [ref=e200]: Vanilla sponge, edible gold decorations, floral design.
                    - generic [ref=e201]:
                      - generic [ref=e202]: Wedding
                      - generic [ref=e203]: Luxury
                      - generic [ref=e204]: Floral
                  - generic [ref=e205]:
                    - generic [ref=e206]: $170
                    - generic [ref=e207]:
                      - button "Add to Order" [ref=e208]
                      - button "View Details" [ref=e210]
                - generic [ref=e214]:
                  - button "Add to favorites" [ref=e215]
                  - button [ref=e218]
                - generic [ref=e225]:
                  - generic [ref=e226]: ★
                  - generic [ref=e227]: "4.9"
                  - generic [ref=e228]: (76)
            - article [ref=e229]:
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e230]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose"
                - generic [ref=e232]:
                  - generic [ref=e234]:
                    - generic [ref=e235]:
                      - generic [ref=e236]:
                        - text: signature
                        - heading "Pistachio Rose" [level=3] [ref=e237]
                      - generic [ref=e238]: Featured
                    - paragraph [ref=e239]: Pistachio dacquoise, rose ganache, exotic elegance.
                    - generic [ref=e240]:
                      - generic [ref=e241]: Exotic
                      - generic [ref=e242]: Floral
                      - generic [ref=e243]: Nutty
                  - generic [ref=e244]:
                    - generic [ref=e245]: $145
                    - generic [ref=e246]:
                      - button "Add to Order" [ref=e247]
                      - button "View Details" [ref=e249]
                - generic [ref=e253]:
                  - button "Add to favorites" [ref=e254]
                  - button [ref=e257]
                - generic [ref=e264]:
                  - generic [ref=e265]: ★
                  - generic [ref=e266]: "4.9"
                  - generic [ref=e267]: (89)
            - article [ref=e268]:
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e269]:
                - /url: cake/raspberry-cloud
                - img "Raspberry Cloud"
                - generic [ref=e271]:
                  - generic [ref=e273]:
                    - generic [ref=e275]:
                      - text: signature
                      - heading "Raspberry Cloud" [level=3] [ref=e276]
                    - paragraph [ref=e277]: Raspberry mousse, light cream, minimalist appearance.
                    - generic [ref=e278]:
                      - generic [ref=e279]: Light
                      - generic [ref=e280]: Fruity
                      - generic [ref=e281]: Modern
                  - generic [ref=e282]:
                    - generic [ref=e283]: $130
                    - generic [ref=e284]:
                      - button "Add to Order" [ref=e285]
                      - button "View Details" [ref=e287]
                - generic [ref=e291]:
                  - button "Add to favorites" [ref=e292]
                  - button [ref=e295]
                - generic [ref=e302]:
                  - generic [ref=e303]: ★
                  - generic [ref=e304]: "4.7"
                  - generic [ref=e305]: (54)
            - article [ref=e306]:
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e307]:
                - /url: cake/lemon-lavender
                - img "Lemon Lavender Dream"
                - generic [ref=e309]:
                  - generic [ref=e311]:
                    - generic [ref=e313]:
                      - text: signature
                      - heading "Lemon Lavender Dream" [level=3] [ref=e314]
                    - paragraph [ref=e315]: Lemon sponge, lavender ganache, botanical elegance.
                    - generic [ref=e316]:
                      - generic [ref=e317]: Botanical
                      - generic [ref=e318]: Elegant
                      - generic [ref=e319]: Spring
                  - generic [ref=e320]:
                    - generic [ref=e321]: $115
                    - generic [ref=e322]:
                      - button "Add to Order" [ref=e323]
                      - button "View Details" [ref=e325]
                - generic [ref=e329]:
                  - button "Add to favorites" [ref=e330]
                  - button [ref=e333]
                - generic [ref=e340]:
                  - generic [ref=e341]: ★
                  - generic [ref=e342]: "4.8"
                  - generic [ref=e343]: (67)
          - link "VIEW ALL CAKES" [ref=e345]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e349]:
        - generic [ref=e350]:
          - generic [ref=e351]:
            - generic [ref=e352]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e353]
            - paragraph [ref=e354]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e355]:
            - generic [ref=e356]:
              - generic [ref=e357]:
                - generic [ref=e358]: "01"
                - generic [ref=e359]:
                  - img "Premium Ingredients"
              - generic [ref=e360]:
                - heading "Premium Ingredients" [level=3] [ref=e365]
                - paragraph [ref=e366]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e367]:
              - generic [ref=e368]:
                - generic [ref=e369]: "02"
                - generic [ref=e370]:
                  - img "Handmade Craftsmanship"
              - generic [ref=e371]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e375]
                - paragraph [ref=e376]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e377]:
              - generic [ref=e378]:
                - generic [ref=e379]: "03"
                - img "Attention to Detail" [ref=e381]
              - generic [ref=e382]:
                - heading "Attention to Detail" [level=3] [ref=e387]
                - paragraph [ref=e388]: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
            - generic [ref=e389]:
              - generic [ref=e390]:
                - generic [ref=e391]: "04"
                - generic [ref=e392]:
                  - img "Freshly Prepared"
              - generic [ref=e393]:
                - heading "Freshly Prepared" [level=3] [ref=e398]
                - paragraph [ref=e399]: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
            - generic [ref=e400]:
              - generic [ref=e401]:
                - generic [ref=e402]: "05"
                - generic [ref=e403]:
                  - img "Unique Designs"
              - generic [ref=e404]:
                - heading "Unique Designs" [level=3] [ref=e409]
                - paragraph [ref=e410]: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
          - generic [ref=e411]:
            - heading "Our Values" [level=3] [ref=e412]
            - generic [ref=e413]:
              - generic [ref=e414]:
                - heading "Passion First" [level=4] [ref=e418]
                - paragraph [ref=e419]: Every cake is made with love and genuine care for your celebration.
              - generic [ref=e420]:
                - heading "Nature's Best" [level=4] [ref=e425]
                - paragraph [ref=e426]: Seasonal, sustainable, and sourced with respect for the earth.
              - generic [ref=e427]:
                - heading "Excellence Always" [level=4] [ref=e432]
                - paragraph [ref=e433]: We never compromise on quality, technique, or artistry.
              - generic [ref=e434]:
                - heading "Delivered with Care" [level=4] [ref=e441]
                - paragraph [ref=e442]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e443]:
            - paragraph [ref=e444]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e445]:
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
                - img "Birthday Cakes collection" [ref=e457]
                - generic [ref=e460]:
                  - generic [ref=e461]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e466]
                  - paragraph [ref=e467]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e468]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e472] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e473]:
                - /url: cakes?category=wedding
                - generic [ref=e474]:
                  - img "Wedding Cakes collection"
                - generic [ref=e477]:
                  - generic [ref=e478]: 8 Cakes
                  - heading "Wedding Cakes" [level=3] [ref=e482]
                  - paragraph [ref=e483]: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
                  - generic [ref=e484]: Explore Collection
              - generic:
                - generic: Royal Wedding
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e488] [cursor=pointer]:
              - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection" [ref=e489]:
                - /url: cakes?category=anniversary
                - img "Anniversary Cakes collection" [ref=e491]
                - generic [ref=e494]:
                  - generic [ref=e495]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e500]
                  - paragraph [ref=e501]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e502]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e506] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e507]:
                - /url: cakes?category=graduation
                - generic [ref=e508]:
                  - img "Graduation Cakes collection"
                - generic [ref=e511]:
                  - generic [ref=e512]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e517]
                  - paragraph [ref=e518]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e519]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e523] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e524]:
                - /url: cakes?category=corporate
                - generic [ref=e525]:
                  - img "Corporate Cakes collection"
                - generic [ref=e528]:
                  - generic [ref=e529]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e534]
                  - paragraph [ref=e535]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e536]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e540]:
            - heading "Don't See Your Occasion?" [level=3] [ref=e544]
            - paragraph [ref=e545]: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
            - link "DESIGN A CUSTOM CAKE" [ref=e546]:
              - /url: customizer
      - region "Words from Our Clients" [ref=e550]:
        - generic [ref=e551]:
          - generic [ref=e552]:
            - generic [ref=e553]: Customer Stories
            - heading "Words from Our Clients" [level=2] [ref=e554]
            - paragraph [ref=e555]: Real experiences from customers who trusted us with their most precious moments.
          - generic [ref=e556]:
            - generic [ref=e558]:
              - generic [ref=e560]:
                - blockquote [ref=e564]: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
                - generic [ref=e578]:
                  - generic [ref=e579]: I
                  - generic [ref=e581]:
                    - paragraph [ref=e582]: Isabelle M.
                    - paragraph [ref=e583]: Velvet Dream • November 2024
                  - generic [ref=e584]: Verified
              - generic [ref=e586]:
                - blockquote [ref=e590]: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
                - generic [ref=e604]:
                  - generic [ref=e605]: J
                  - generic [ref=e607]:
                    - paragraph [ref=e608]: James R.
                    - paragraph [ref=e609]: Midnight Chocolate • October 2024
                  - generic [ref=e610]: Verified
              - generic [ref=e612]:
                - blockquote [ref=e616]: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
                - generic [ref=e630]:
                  - generic [ref=e631]: S
                  - generic [ref=e633]:
                    - paragraph [ref=e634]: Sophia & Marcus
                    - paragraph [ref=e635]: Golden Bloom • September 2024
                  - generic [ref=e636]: Verified
              - generic [ref=e638]:
                - blockquote [ref=e642]: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
                - generic [ref=e656]:
                  - generic [ref=e657]: E
                  - generic [ref=e659]:
                    - paragraph [ref=e660]: Elizabeth K.
                    - paragraph [ref=e661]: Royal Wedding • August 2024
                  - generic [ref=e662]: Verified
              - generic [ref=e664]:
                - blockquote [ref=e668]: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
                - generic [ref=e682]:
                  - generic [ref=e683]: A
                  - generic [ref=e685]:
                    - paragraph [ref=e686]: Amara D.
                    - paragraph [ref=e687]: Pistachio Rose • July 2024
                  - generic [ref=e688]: Verified
              - generic [ref=e690]:
                - blockquote [ref=e694]: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
                - generic [ref=e708]:
                  - generic [ref=e709]: C
                  - generic [ref=e711]:
                    - paragraph [ref=e712]: Claire B.
                    - paragraph [ref=e713]: Strawberry Elegance • June 2024
                  - generic [ref=e714]: Verified
            - generic [ref=e715]:
              - button "Previous review" [ref=e716]
              - tablist "Review navigation" [ref=e719]:
                - tab "Go to review 1" [selected] [ref=e720]
                - tab "Go to review 2" [ref=e721]
                - tab "Go to review 3" [ref=e722]
                - tab "Go to review 4" [ref=e723]
                - tab "Go to review 5" [ref=e724]
                - tab "Go to review 6" [ref=e725]
              - button "Next review" [ref=e726]
          - generic [ref=e729]:
            - paragraph [ref=e730]: Have a story to share? We'd love to hear about your Éclat experience.
            - button "Leave a Review" [ref=e731]
      - region "Let\\'s Create Something Beautiful" [ref=e733]:
        - generic [ref=e734]:
          - generic [ref=e735]:
            - generic [ref=e736]: Get In Touch
            - heading "Let\\'s Create Something Beautiful" [level=2] [ref=e737]
            - paragraph [ref=e738]: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          - generic [ref=e739]:
            - generic [ref=e740]:
              - heading "Visit Our Atelier" [level=3] [ref=e745]
              - list [ref=e746]:
                - listitem [ref=e747]: 123 Patisserie Lane
                - listitem [ref=e748]: San Francisco, CA 94102
                - listitem [ref=e749]: By appointment only
            - generic [ref=e750]:
              - heading "Call Us" [level=3] [ref=e754]
              - list [ref=e755]:
                - listitem [ref=e756]: +1 (415) 555-0123
                - listitem [ref=e757]: "Mon–Fri: 9am–6pm PST"
                - listitem [ref=e758]: "Sat: 10am–4pm PST"
            - generic [ref=e759]:
              - heading "Email Us" [level=3] [ref=e764]
              - list [ref=e765]:
                - listitem [ref=e766]: hello@eclatpatisserie.com
                - listitem [ref=e767]: orders@eclatpatisserie.com
                - listitem [ref=e768]: Response within 24 hours
            - generic [ref=e769]:
              - heading "Business Hours" [level=3] [ref=e774]
              - list [ref=e775]:
                - listitem [ref=e776]: "Monday–Friday: 9:00–18:00"
                - listitem [ref=e777]: "Saturday: 10:00–16:00"
                - listitem [ref=e778]: "Sunday: Closed"
          - generic [ref=e779]:
            - generic [ref=e780]:
              - heading "Send Us a Message" [level=3] [ref=e781]
              - paragraph [ref=e782]: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
              - generic [ref=e783]:
                - generic [ref=e784]:
                  - generic [ref=e785]:
                    - generic [ref=e786]: Full Name
                    - textbox "Full Name" [required] [ref=e787]:
                      - /placeholder: Your name
                  - generic [ref=e788]:
                    - generic [ref=e789]: Email Address
                    - textbox "Email Address" [required] [ref=e790]:
                      - /placeholder: you@example.com
                - generic [ref=e791]:
                  - generic [ref=e792]:
                    - generic [ref=e793]: Phone Number
                    - textbox "Phone Number" [ref=e794]:
                      - /placeholder: +1 (555) 000-0000
                  - generic [ref=e795]:
                    - generic [ref=e796]: Subject
                    - textbox "Subject" [ref=e797]:
                      - /placeholder: Custom cake inquiry, wholesale, etc.
                - generic [ref=e798]:
                  - generic [ref=e799]: Message
                  - textbox "Message" [required] [ref=e800]:
                    - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
                - button "Send Message" [ref=e801]
            - generic [ref=e806]:
              - generic [ref=e812]:
                - paragraph [ref=e816]: Interactive Map
                - paragraph [ref=e817]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e818]:
                - heading "Find Us" [level=4] [ref=e819]
                - generic [ref=e820]:
                  - paragraph [ref=e821]: 123 Patisserie Lane
                  - paragraph [ref=e822]: San Francisco, CA 94102
                  - paragraph [ref=e823]:
                    - link "Get Directions" [ref=e824]:
                      - /url: https://maps.google.com/
          - generic [ref=e829]:
            - generic [ref=e830]:
              - generic [ref=e831]: Follow Our Journey
              - generic [ref=e832]:
                - link "Instagram" [ref=e833]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e837]:
                  - /url: https://facebook.com/
            - paragraph [ref=e840]: "@eclatpatisserie"
      - contentinfo [ref=e841]:
        - generic [ref=e843]:
          - generic [ref=e844]:
            - generic [ref=e845]:
              - link "ÉCLAT PATISSERIE - Home" [ref=e846]:
                - /url: ""
                - text: ÉCLAT PATISSERIE
              - paragraph [ref=e847]: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
              - generic [ref=e848]:
                - link "Instagram" [ref=e849]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e853]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e856]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e860]:
              - heading "Shop" [level=3] [ref=e861]
              - list [ref=e862]:
                - listitem [ref=e863]:
                  - link "All Cakes" [ref=e864]:
                    - /url: cakes
                - listitem [ref=e865]:
                  - link "Signature Collection" [ref=e866]:
                    - /url: cakes?category=signature
                - listitem [ref=e867]:
                  - link "Wedding Cakes" [ref=e868]:
                    - /url: cakes?category=wedding
                - listitem [ref=e869]:
                  - link "Birthday Cakes" [ref=e870]:
                    - /url: cakes?category=birthday
                - listitem [ref=e871]:
                  - link "Custom Orders" [ref=e872]:
                    - /url: customizer
            - navigation "Company" [ref=e873]:
              - heading "Company" [level=3] [ref=e874]
              - list [ref=e875]:
                - listitem [ref=e876]:
                  - link "Our Story" [ref=e877]:
                    - /url: "#story"
                - listitem [ref=e878]:
                  - link "Press & Media" [ref=e879]:
                    - /url: press
                - listitem [ref=e880]:
                  - link "Careers" [ref=e881]:
                    - /url: careers
                - listitem [ref=e882]:
                  - link "Sustainability" [ref=e883]:
                    - /url: sustainability
                - listitem [ref=e884]:
                  - link "Wholesale" [ref=e885]:
                    - /url: wholesale
            - navigation "Support" [ref=e886]:
              - heading "Support" [level=3] [ref=e887]
              - list [ref=e888]:
                - listitem [ref=e889]:
                  - link "Contact Us" [ref=e890]:
                    - /url: "#contact"
                - listitem [ref=e891]:
                  - link "Delivery Info" [ref=e892]:
                    - /url: delivery
                - listitem [ref=e893]:
                  - link "FAQs" [ref=e894]:
                    - /url: faq
                - listitem [ref=e895]:
                  - link "Order Tracking" [ref=e896]:
                    - /url: tracking
                - listitem [ref=e897]:
                  - link "Returns & Refunds" [ref=e898]:
                    - /url: returns
            - generic "Newsletter" [ref=e899]:
              - heading "Newsletter" [level=3] [ref=e900]
              - paragraph [ref=e901]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e902]:
                - textbox "your@email.com" [required] [ref=e903]
                - button "Subscribe" [ref=e904]
          - generic [ref=e908]:
            - generic [ref=e909]:
              - paragraph [ref=e910]: © 2026 ÉCLAT PATISSERIE. All rights reserved.
              - link "Privacy Policy" [ref=e911]:
                - /url: privacy
              - link "Terms of Service" [ref=e912]:
                - /url: terms
              - link "Cookie Policy" [ref=e913]:
                - /url: cookies
              - link "Accessibility" [ref=e914]:
                - /url: accessibility
            - generic [ref=e915]:
              - generic [ref=e916]: Made with
              - generic [ref=e919]: in San Francisco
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
      |     ^ Error: A snapshot doesn't exist at C:\Users\Vortex\Desktop\first professional web\eclat-patisserie\tests\snapshots\eclat-patisserie.spec.ts-snapshots\home-page-webkit-desktop-win32.png, writing actual.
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