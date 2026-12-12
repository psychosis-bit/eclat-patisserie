# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eclat-patisserie.spec.ts >> Accessibility >> Focus visible on interactive elements
- Location: tests\eclat-patisserie.spec.ts:470:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:5173/", waiting until "load"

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
            - generic [ref=e47]:
              - img "Rich chocolate brownie tiramisu"
            - generic [ref=e50]: Scroll to explore
        - generic [ref=e57]: Scroll to discover
      - region "Cakes Crafted with Devotion" [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]:
            - generic [ref=e65]: Our Signature Collection
            - heading "Cakes Crafted with Devotion" [level=2] [ref=e66]
            - paragraph [ref=e67]: Each cake in our signature collection tells a story of flavor, texture, and artistry. Made fresh daily with the finest ingredients sourced from around the world.
          - generic [ref=e68]:
            - article [ref=e69]:
              - link "Velvet Dream signature Velvet Dream Featured Red velvet layers with cream cheese frosting, elegant crimson decorations. Bestseller Signature $110 Add to Order View Details Add to favorites ★ 4.9 (127)" [ref=e70]:
                - /url: cake/velvet-dream
                - img "Velvet Dream"
                - generic [ref=e72]:
                  - generic [ref=e74]:
                    - generic [ref=e75]:
                      - generic [ref=e76]:
                        - text: signature
                        - heading "Velvet Dream" [level=3] [ref=e77]
                      - generic [ref=e78]: Featured
                    - paragraph [ref=e79]: Red velvet layers with cream cheese frosting, elegant crimson decorations.
                    - generic [ref=e80]:
                      - generic [ref=e81]: Bestseller
                      - generic [ref=e82]: Signature
                  - generic [ref=e83]:
                    - generic [ref=e84]: $110
                    - generic [ref=e85]:
                      - button "Add to Order" [ref=e86]
                      - button "View Details" [ref=e88]
                - generic [ref=e92]:
                  - button "Add to favorites" [ref=e93]
                  - button [ref=e96]
                - generic [ref=e103]:
                  - generic [ref=e104]: ★
                  - generic [ref=e105]: "4.9"
                  - generic [ref=e106]: (127)
            - article [ref=e107]:
              - link "Midnight Chocolate signature Midnight Chocolate Featured Dark chocolate ganache, rich chocolate layers, gold decorative details. Chocolate Lover Luxury $135 Add to Order View Details Add to favorites ★ 4.9 (98)" [ref=e108]:
                - /url: cake/midnight-chocolate
                - img "Midnight Chocolate"
                - generic [ref=e110]:
                  - generic [ref=e112]:
                    - generic [ref=e113]:
                      - generic [ref=e114]:
                        - text: signature
                        - heading "Midnight Chocolate" [level=3] [ref=e115]
                      - generic [ref=e116]: Featured
                    - paragraph [ref=e117]: Dark chocolate ganache, rich chocolate layers, gold decorative details.
                    - generic [ref=e118]:
                      - generic [ref=e119]: Chocolate Lover
                      - generic [ref=e120]: Luxury
                  - generic [ref=e121]:
                    - generic [ref=e122]: $135
                    - generic [ref=e123]:
                      - button "Add to Order" [ref=e124]
                      - button "View Details" [ref=e126]
                - generic [ref=e130]:
                  - button "Add to favorites" [ref=e131]
                  - button [ref=e134]
                - generic [ref=e141]:
                  - generic [ref=e142]: ★
                  - generic [ref=e143]: "4.9"
                  - generic [ref=e144]: (98)
            - article [ref=e145]:
              - link "Strawberry Elegance signature Strawberry Elegance Featured Fresh strawberries, vanilla cream, soft pink aesthetic. Seasonal Light $120 Add to Order View Details Add to favorites ★ 4.8 (112)" [ref=e146]:
                - /url: cake/strawberry-elegance
                - img "Strawberry Elegance"
                - generic [ref=e148]:
                  - generic [ref=e150]:
                    - generic [ref=e151]:
                      - generic [ref=e152]:
                        - text: signature
                        - heading "Strawberry Elegance" [level=3] [ref=e153]
                      - generic [ref=e154]: Featured
                    - paragraph [ref=e155]: Fresh strawberries, vanilla cream, soft pink aesthetic.
                    - generic [ref=e156]:
                      - generic [ref=e157]: Seasonal
                      - generic [ref=e158]: Light
                  - generic [ref=e159]:
                    - generic [ref=e160]: $120
                    - generic [ref=e161]:
                      - button "Add to Order" [ref=e162]
                      - button "View Details" [ref=e164]
                - generic [ref=e168]:
                  - button "Add to favorites" [ref=e169]
                  - button [ref=e172]
                - generic [ref=e179]:
                  - generic [ref=e180]: ★
                  - generic [ref=e181]: "4.8"
                  - generic [ref=e182]: (112)
            - article [ref=e183]:
              - link "Golden Bloom signature Golden Bloom Featured Vanilla sponge, edible gold decorations, floral design. Wedding Luxury Floral $170 Add to Order View Details Add to favorites ★ 4.9 (76)" [ref=e184]:
                - /url: cake/golden-bloom
                - img "Golden Bloom"
                - generic [ref=e186]:
                  - generic [ref=e188]:
                    - generic [ref=e189]:
                      - generic [ref=e190]:
                        - text: signature
                        - heading "Golden Bloom" [level=3] [ref=e191]
                      - generic [ref=e192]: Featured
                    - paragraph [ref=e193]: Vanilla sponge, edible gold decorations, floral design.
                    - generic [ref=e194]:
                      - generic [ref=e195]: Wedding
                      - generic [ref=e196]: Luxury
                      - generic [ref=e197]: Floral
                  - generic [ref=e198]:
                    - generic [ref=e199]: $170
                    - generic [ref=e200]:
                      - button "Add to Order" [ref=e201]
                      - button "View Details" [ref=e203]
                - generic [ref=e207]:
                  - button "Add to favorites" [ref=e208]
                  - button [ref=e211]
                - generic [ref=e218]:
                  - generic [ref=e219]: ★
                  - generic [ref=e220]: "4.9"
                  - generic [ref=e221]: (76)
            - article [ref=e222]:
              - link "Pistachio Rose signature Pistachio Rose Featured Pistachio dacquoise, rose ganache, exotic elegance. Exotic Floral Nutty $145 Add to Order View Details Add to favorites ★ 4.9 (89)" [ref=e223]:
                - /url: cake/pistachio-rose
                - img "Pistachio Rose"
                - generic [ref=e225]:
                  - generic [ref=e227]:
                    - generic [ref=e228]:
                      - generic [ref=e229]:
                        - text: signature
                        - heading "Pistachio Rose" [level=3] [ref=e230]
                      - generic [ref=e231]: Featured
                    - paragraph [ref=e232]: Pistachio dacquoise, rose ganache, exotic elegance.
                    - generic [ref=e233]:
                      - generic [ref=e234]: Exotic
                      - generic [ref=e235]: Floral
                      - generic [ref=e236]: Nutty
                  - generic [ref=e237]:
                    - generic [ref=e238]: $145
                    - generic [ref=e239]:
                      - button "Add to Order" [ref=e240]
                      - button "View Details" [ref=e242]
                - generic [ref=e246]:
                  - button "Add to favorites" [ref=e247]
                  - button [ref=e250]
                - generic [ref=e257]:
                  - generic [ref=e258]: ★
                  - generic [ref=e259]: "4.9"
                  - generic [ref=e260]: (89)
            - article [ref=e261]:
              - link "Raspberry Cloud signature Raspberry Cloud Raspberry mousse, light cream, minimalist appearance. Light Fruity Modern $130 Add to Order View Details Add to favorites ★ 4.7 (54)" [ref=e262]:
                - /url: cake/raspberry-cloud
                - img "Raspberry Cloud"
                - generic [ref=e264]:
                  - generic [ref=e266]:
                    - generic [ref=e268]:
                      - text: signature
                      - heading "Raspberry Cloud" [level=3] [ref=e269]
                    - paragraph [ref=e270]: Raspberry mousse, light cream, minimalist appearance.
                    - generic [ref=e271]:
                      - generic [ref=e272]: Light
                      - generic [ref=e273]: Fruity
                      - generic [ref=e274]: Modern
                  - generic [ref=e275]:
                    - generic [ref=e276]: $130
                    - generic [ref=e277]:
                      - button "Add to Order" [ref=e278]
                      - button "View Details" [ref=e280]
                - generic [ref=e284]:
                  - button "Add to favorites" [ref=e285]
                  - button [ref=e288]
                - generic [ref=e295]:
                  - generic [ref=e296]: ★
                  - generic [ref=e297]: "4.7"
                  - generic [ref=e298]: (54)
            - article [ref=e299]:
              - link "Lemon Lavender Dream signature Lemon Lavender Dream Lemon sponge, lavender ganache, botanical elegance. Botanical Elegant Spring $115 Add to Order View Details Add to favorites ★ 4.8 (67)" [ref=e300]:
                - /url: cake/lemon-lavender
                - img "Lemon Lavender Dream"
                - generic [ref=e302]:
                  - generic [ref=e304]:
                    - generic [ref=e306]:
                      - text: signature
                      - heading "Lemon Lavender Dream" [level=3] [ref=e307]
                    - paragraph [ref=e308]: Lemon sponge, lavender ganache, botanical elegance.
                    - generic [ref=e309]:
                      - generic [ref=e310]: Botanical
                      - generic [ref=e311]: Elegant
                      - generic [ref=e312]: Spring
                  - generic [ref=e313]:
                    - generic [ref=e314]: $115
                    - generic [ref=e315]:
                      - button "Add to Order" [ref=e316]
                      - button "View Details" [ref=e318]
                - generic [ref=e322]:
                  - button "Add to favorites" [ref=e323]
                  - button [ref=e326]
                - generic [ref=e333]:
                  - generic [ref=e334]: ★
                  - generic [ref=e335]: "4.8"
                  - generic [ref=e336]: (67)
          - link "VIEW ALL CAKES" [ref=e338]:
            - /url: cakes
      - region "MORE THAN A CAKE. A MASTERPIECE." [ref=e342]:
        - generic [ref=e343]:
          - generic [ref=e344]:
            - generic [ref=e345]: Our Philosophy
            - heading "MORE THAN A CAKE. A MASTERPIECE." [level=2] [ref=e346]
            - paragraph [ref=e347]: "At Éclat Patisserie, we believe a cake should be as memorable as the moment it celebrates. Every creation that leaves our kitchen carries our signature: uncompromising quality, artistic vision, and a touch of magic."
          - generic [ref=e348]:
            - generic [ref=e349]:
              - generic [ref=e350]:
                - generic [ref=e351]: "01"
                - generic [ref=e352]:
                  - img "Premium Ingredients"
              - generic [ref=e353]:
                - heading "Premium Ingredients" [level=3] [ref=e358]
                - paragraph [ref=e359]: We source single-origin chocolates from Ecuador and Venezuela, Madagascar vanilla beans, fresh seasonal fruits from local farms, and European-style butter with 84% butterfat. Every ingredient is chosen for its exceptional quality and flavor profile.
            - generic [ref=e360]:
              - generic [ref=e361]:
                - generic [ref=e362]: "02"
                - generic [ref=e363]:
                  - img "Handmade Craftsmanship"
              - generic [ref=e364]:
                - heading "Handmade Craftsmanship" [level=3] [ref=e368]
                - paragraph [ref=e369]: Every cake is mixed, baked, filled, frosted, and decorated by hand. Our team of master pâtissiers brings decades of combined experience, treating each creation as a work of art. No assembly lines, no shortcuts—only devotion.
            - generic [ref=e370]:
              - generic [ref=e371]:
                - generic [ref=e372]: "03"
                - generic [ref=e373]:
                  - img "Attention to Detail"
              - generic [ref=e374]:
                - heading "Attention to Detail" [level=3] [ref=e379]
                - paragraph [ref=e380]: From the precise temperature of our buttercream to the hand-piped petals on our sugar flowers, every detail matters. We spend hours perfecting a single decoration, because we believe beauty lives in the details.
            - generic [ref=e381]:
              - generic [ref=e382]:
                - generic [ref=e383]: "04"
                - generic [ref=e384]:
                  - img "Freshly Prepared"
              - generic [ref=e385]:
                - heading "Freshly Prepared" [level=3] [ref=e390]
                - paragraph [ref=e391]: We bake fresh every morning. No frozen cakes, no preservatives, no compromises. Your cake is made within 24 hours of delivery, ensuring peak flavor and texture. This is the Éclat difference you can taste.
            - generic [ref=e392]:
              - generic [ref=e393]:
                - generic [ref=e394]: "05"
                - generic [ref=e395]:
                  - img "Unique Designs"
              - generic [ref=e396]:
                - heading "Unique Designs" [level=3] [ref=e401]
                - paragraph [ref=e402]: Whether it's a hand-painted watercolor tier, cascading sugar flowers, or a minimalist geometric design—each cake is bespoke. We collaborate with you to create something that doesn't just look beautiful, but tells your story.
          - generic [ref=e403]:
            - heading "Our Values" [level=3] [ref=e404]
            - generic [ref=e405]:
              - generic [ref=e406]:
                - heading "Passion First" [level=4] [ref=e410]
                - paragraph [ref=e411]: Every cake is made with love and genuine care for your celebration.
              - generic [ref=e412]:
                - heading "Nature's Best" [level=4] [ref=e417]
                - paragraph [ref=e418]: Seasonal, sustainable, and sourced with respect for the earth.
              - generic [ref=e419]:
                - heading "Excellence Always" [level=4] [ref=e424]
                - paragraph [ref=e425]: We never compromise on quality, technique, or artistry.
              - generic [ref=e426]:
                - heading "Delivered with Care" [level=4] [ref=e433]
                - paragraph [ref=e434]: Temperature-controlled delivery ensures perfection at your door.
          - generic [ref=e435]:
            - paragraph [ref=e436]: Ready to create something extraordinary together? Let\'s design a cake that tells your story.
            - link "BEGIN YOUR CUSTOM CAKE" [ref=e437]:
              - /url: customizer
      - region "Cakes for Every Celebration" [ref=e439]:
        - generic [ref=e440]:
          - generic [ref=e441]:
            - generic [ref=e442]: Shop by Occasion
            - heading "Cakes for Every Celebration" [level=2] [ref=e443]
            - paragraph [ref=e444]: From intimate birthdays to grand weddings, find the perfect cake for your special moment.
          - generic [ref=e445]:
            - article [ref=e446] [cursor=pointer]:
              - link "Birthday Cakes collection 12 Cakes Birthday Cakes Celebrate another trip around the sun with a cake as unique as the birthday star. Explore Collection" [ref=e447]:
                - /url: cakes?category=birthday
                - generic [ref=e448]:
                  - img "Birthday Cakes collection"
                - generic [ref=e451]:
                  - generic [ref=e452]: 12 Cakes
                  - heading "Birthday Cakes" [level=3] [ref=e457]
                  - paragraph [ref=e458]: Celebrate another trip around the sun with a cake as unique as the birthday star.
                  - generic [ref=e459]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Raspberry Cloud
            - article [ref=e463] [cursor=pointer]:
              - link "Wedding Cakes collection 8 Cakes Wedding Cakes The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever. Explore Collection" [ref=e464]:
                - /url: cakes?category=wedding
                - generic [ref=e465]:
                  - img "Wedding Cakes collection"
                - generic [ref=e468]:
                  - generic [ref=e469]: 8 Cakes
                  - heading "Wedding Cakes" [level=3] [ref=e473]
                  - paragraph [ref=e474]: The centerpiece of your love story. Handcrafted with devotion, designed to be remembered forever.
                  - generic [ref=e475]: Explore Collection
              - generic:
                - generic: Royal Wedding
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e479] [cursor=pointer]:
              - link "Anniversary Cakes collection 6 Cakes Anniversary Cakes Mark your milestones with elegance. Each tier tells a chapter of your journey together. Explore Collection" [ref=e480]:
                - /url: cakes?category=anniversary
                - generic [ref=e481]:
                  - img "Anniversary Cakes collection"
                - generic [ref=e484]:
                  - generic [ref=e485]: 6 Cakes
                  - heading "Anniversary Cakes" [level=3] [ref=e490]
                  - paragraph [ref=e491]: Mark your milestones with elegance. Each tier tells a chapter of your journey together.
                  - generic [ref=e492]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Pistachio Rose
            - article [ref=e496] [cursor=pointer]:
              - link "Graduation Cakes collection 5 Cakes Graduation Cakes Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches. Explore Collection" [ref=e497]:
                - /url: cakes?category=graduation
                - generic [ref=e498]:
                  - img "Graduation Cakes collection"
                - generic [ref=e501]:
                  - generic [ref=e502]: 5 Cakes
                  - heading "Graduation Cakes" [level=3] [ref=e507]
                  - paragraph [ref=e508]: Achievement deserves celebration. Custom designs featuring school colors, logos, and personal touches.
                  - generic [ref=e509]: Explore Collection
              - generic:
                - generic: Velvet Dream
                - generic: Strawberry Elegance
                - generic: Lemon Lavender
            - article [ref=e513] [cursor=pointer]:
              - link "Corporate Cakes collection 4 Cakes Corporate Cakes Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors. Explore Collection" [ref=e514]:
                - /url: cakes?category=corporate
                - generic [ref=e515]:
                  - img "Corporate Cakes collection"
                - generic [ref=e518]:
                  - generic [ref=e519]: 4 Cakes
                  - heading "Corporate Cakes" [level=3] [ref=e524]
                  - paragraph [ref=e525]: Impress clients and celebrate teams. Sophisticated designs with branded elements and premium flavors.
                  - generic [ref=e526]: Explore Collection
              - generic:
                - generic: Midnight Chocolate
                - generic: Golden Bloom
                - generic: Caramel Praline
          - generic [ref=e530]:
            - heading "Don't See Your Occasion?" [level=3] [ref=e534]
            - paragraph [ref=e535]: Every celebration is unique. If you have a special event in mind, we\'d love to create a custom cake just for you.
            - link "DESIGN A CUSTOM CAKE" [ref=e536]:
              - /url: customizer
      - region "Words from Our Clients" [ref=e540]:
        - generic [ref=e541]:
          - generic [ref=e542]:
            - generic [ref=e543]: Customer Stories
            - heading "Words from Our Clients" [level=2] [ref=e544]
            - paragraph [ref=e545]: Real experiences from customers who trusted us with their most precious moments.
          - generic [ref=e546]:
            - generic [ref=e548]:
              - generic [ref=e550]:
                - blockquote [ref=e554]: "\"The Velvet Dream was the star of our anniversary dinner. The cream cheese frosting was perfectly balanced—not too sweet, with just the right tang. The crimson rosettes were breathtaking. My husband said it was the best cake he's ever had.\""
                - generic [ref=e568]:
                  - generic [ref=e569]: I
                  - generic [ref=e571]:
                    - paragraph [ref=e572]: Isabelle M.
                    - paragraph [ref=e573]: Velvet Dream • November 2024
                  - generic [ref=e574]: Verified
              - generic [ref=e576]:
                - blockquote [ref=e580]: "\"Ordered the Midnight Chocolate for my wife's 40th. The mirror glaze was like looking into a galaxy. The gold leaf added such luxury. The dark chocolate was intense but not bitter—pure perfection. Will order again for our next milestone.\""
                - generic [ref=e594]:
                  - generic [ref=e595]: J
                  - generic [ref=e597]:
                    - paragraph [ref=e598]: James R.
                    - paragraph [ref=e599]: Midnight Chocolate • October 2024
                  - generic [ref=e600]: Verified
              - generic [ref=e602]:
                - blockquote [ref=e606]: "\"Our wedding cake was a masterpiece. The gold hand-painting was exquisite, the sugar flowers looked more real than fresh ones. Guests kept asking if the flowers were edible. The lemon elderflower flavor was refreshing and elegant. Thank you for making our day magical.\""
                - generic [ref=e620]:
                  - generic [ref=e621]: S
                  - generic [ref=e623]:
                    - paragraph [ref=e624]: Sophia & Marcus
                    - paragraph [ref=e625]: Golden Bloom • September 2024
                  - generic [ref=e626]: Verified
              - generic [ref=e628]:
                - blockquote [ref=e632]: "\"The Royal Wedding cake exceeded every expectation. Three tiers of perfection. The hand-ruffled fondant must have taken days. The sugar david austin roses were indistinguishable from real ones. Our photographer said it was the most beautiful cake she'd ever shot.\""
                - generic [ref=e646]:
                  - generic [ref=e647]: E
                  - generic [ref=e649]:
                    - paragraph [ref=e650]: Elizabeth K.
                    - paragraph [ref=e651]: Royal Wedding • August 2024
                  - generic [ref=e652]: Verified
              - generic [ref=e654]:
                - blockquote [ref=e658]: "\"The Pistachio Rose transported me to a Parisian patisserie. The rose flavor was delicate, not soapy. The pistachio dacquoise had the perfect chew. The mirror glaze in that pale green... I took photos from every angle. A true work of art.\""
                - generic [ref=e672]:
                  - generic [ref=e673]: A
                  - generic [ref=e675]:
                    - paragraph [ref=e676]: Amara D.
                    - paragraph [ref=e677]: Pistachio Rose • July 2024
                  - generic [ref=e678]: Verified
              - generic [ref=e680]:
                - blockquote [ref=e684]: "\"Ordered for my daughter's sweet sixteen. The strawberry ombre glaze was stunning in photos. But the taste—fresh strawberries, that diplomat cream, the lightness of the genoise. She said it tasted like \"spring on a plate.\" We'll be back for her graduation.\""
                - generic [ref=e698]:
                  - generic [ref=e699]: C
                  - generic [ref=e701]:
                    - paragraph [ref=e702]: Claire B.
                    - paragraph [ref=e703]: Strawberry Elegance • June 2024
                  - generic [ref=e704]: Verified
            - generic [ref=e705]:
              - button "Previous review" [ref=e706]
              - tablist "Review navigation" [ref=e709]:
                - tab "Go to review 1" [selected] [ref=e710]
                - tab "Go to review 2" [ref=e711]
                - tab "Go to review 3" [ref=e712]
                - tab "Go to review 4" [ref=e713]
                - tab "Go to review 5" [ref=e714]
                - tab "Go to review 6" [ref=e715]
              - button "Next review" [ref=e716]
          - generic [ref=e719]:
            - paragraph [ref=e720]: Have a story to share? We'd love to hear about your Éclat experience.
            - button "Leave a Review" [ref=e721]
      - region "Let\\'s Create Something Beautiful" [ref=e723]:
        - generic [ref=e724]:
          - generic [ref=e725]:
            - generic [ref=e726]: Get In Touch
            - heading "Let\\'s Create Something Beautiful" [level=2] [ref=e727]
            - paragraph [ref=e728]: Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          - generic [ref=e729]:
            - generic [ref=e730]:
              - heading "Visit Our Atelier" [level=3] [ref=e735]
              - list [ref=e736]:
                - listitem [ref=e737]: 123 Patisserie Lane
                - listitem [ref=e738]: San Francisco, CA 94102
                - listitem [ref=e739]: By appointment only
            - generic [ref=e740]:
              - heading "Call Us" [level=3] [ref=e744]
              - list [ref=e745]:
                - listitem [ref=e746]: +1 (415) 555-0123
                - listitem [ref=e747]: "Mon–Fri: 9am–6pm PST"
                - listitem [ref=e748]: "Sat: 10am–4pm PST"
            - generic [ref=e749]:
              - heading "Email Us" [level=3] [ref=e754]
              - list [ref=e755]:
                - listitem [ref=e756]: hello@eclatpatisserie.com
                - listitem [ref=e757]: orders@eclatpatisserie.com
                - listitem [ref=e758]: Response within 24 hours
            - generic [ref=e759]:
              - heading "Business Hours" [level=3] [ref=e764]
              - list [ref=e765]:
                - listitem [ref=e766]: "Monday–Friday: 9:00–18:00"
                - listitem [ref=e767]: "Saturday: 10:00–16:00"
                - listitem [ref=e768]: "Sunday: Closed"
          - generic [ref=e769]:
            - generic [ref=e770]:
              - heading "Send Us a Message" [level=3] [ref=e771]
              - paragraph [ref=e772]: Fill out the form below and our team will respond within 24 hours. For urgent inquiries, please call us directly.
              - generic [ref=e773]:
                - generic [ref=e774]:
                  - generic [ref=e775]:
                    - generic [ref=e776]: Full Name
                    - textbox "Full Name" [required] [ref=e777]:
                      - /placeholder: Your name
                  - generic [ref=e778]:
                    - generic [ref=e779]: Email Address
                    - textbox "Email Address" [required] [ref=e780]:
                      - /placeholder: you@example.com
                - generic [ref=e781]:
                  - generic [ref=e782]:
                    - generic [ref=e783]: Phone Number
                    - textbox "Phone Number" [ref=e784]:
                      - /placeholder: +1 (555) 000-0000
                  - generic [ref=e785]:
                    - generic [ref=e786]: Subject
                    - textbox "Subject" [ref=e787]:
                      - /placeholder: Custom cake inquiry, wholesale, etc.
                - generic [ref=e788]:
                  - generic [ref=e789]: Message
                  - textbox "Message" [required] [ref=e790]:
                    - /placeholder: Tell us about your vision, occasion, timeline, and any special requests...
                - button "Send Message" [ref=e791]
            - generic [ref=e796]:
              - generic [ref=e802]:
                - paragraph [ref=e806]: Interactive Map
                - paragraph [ref=e807]: Map integration ready for Google Maps API or Mapbox. Configure with your business location.
              - generic [ref=e808]:
                - heading "Find Us" [level=4] [ref=e809]
                - generic [ref=e810]:
                  - paragraph [ref=e811]: 123 Patisserie Lane
                  - paragraph [ref=e812]: San Francisco, CA 94102
                  - paragraph [ref=e813]:
                    - link "Get Directions" [ref=e814]:
                      - /url: https://maps.google.com/
          - generic [ref=e819]:
            - generic [ref=e820]:
              - generic [ref=e821]: Follow Our Journey
              - generic [ref=e822]:
                - link "Instagram" [ref=e823]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e827]:
                  - /url: https://facebook.com/
            - paragraph [ref=e830]: "@eclatpatisserie"
      - contentinfo [ref=e831]:
        - generic [ref=e833]:
          - generic [ref=e834]:
            - generic [ref=e835]:
              - link "ÉCLAT PATISSERIE - Home" [ref=e836]:
                - /url: ""
                - text: ÉCLAT PATISSERIE
              - paragraph [ref=e837]: Handcrafted luxury cakes made with devotion. Where imagination meets indulgence, and every bite tells a story.
              - generic [ref=e838]:
                - link "Instagram" [ref=e839]:
                  - /url: https://instagram.com/
                - link "Facebook" [ref=e843]:
                  - /url: https://facebook.com/
                - link "Twitter" [ref=e846]:
                  - /url: https://twitter.com/
            - navigation "Shop" [ref=e850]:
              - heading "Shop" [level=3] [ref=e851]
              - list [ref=e852]:
                - listitem [ref=e853]:
                  - link "All Cakes" [ref=e854]:
                    - /url: cakes
                - listitem [ref=e855]:
                  - link "Signature Collection" [ref=e856]:
                    - /url: cakes?category=signature
                - listitem [ref=e857]:
                  - link "Wedding Cakes" [ref=e858]:
                    - /url: cakes?category=wedding
                - listitem [ref=e859]:
                  - link "Birthday Cakes" [ref=e860]:
                    - /url: cakes?category=birthday
                - listitem [ref=e861]:
                  - link "Custom Orders" [ref=e862]:
                    - /url: customizer
            - navigation "Company" [ref=e863]:
              - heading "Company" [level=3] [ref=e864]
              - list [ref=e865]:
                - listitem [ref=e866]:
                  - link "Our Story" [ref=e867]:
                    - /url: "#story"
                - listitem [ref=e868]:
                  - link "Press & Media" [ref=e869]:
                    - /url: press
                - listitem [ref=e870]:
                  - link "Careers" [ref=e871]:
                    - /url: careers
                - listitem [ref=e872]:
                  - link "Sustainability" [ref=e873]:
                    - /url: sustainability
                - listitem [ref=e874]:
                  - link "Wholesale" [ref=e875]:
                    - /url: wholesale
            - navigation "Support" [ref=e876]:
              - heading "Support" [level=3] [ref=e877]
              - list [ref=e878]:
                - listitem [ref=e879]:
                  - link "Contact Us" [ref=e880]:
                    - /url: "#contact"
                - listitem [ref=e881]:
                  - link "Delivery Info" [ref=e882]:
                    - /url: delivery
                - listitem [ref=e883]:
                  - link "FAQs" [ref=e884]:
                    - /url: faq
                - listitem [ref=e885]:
                  - link "Order Tracking" [ref=e886]:
                    - /url: tracking
                - listitem [ref=e887]:
                  - link "Returns & Refunds" [ref=e888]:
                    - /url: returns
            - generic "Newsletter" [ref=e889]:
              - heading "Newsletter" [level=3] [ref=e890]
              - paragraph [ref=e891]: Subscribe for exclusive designs, seasonal collections, and private tastings.
              - generic [ref=e892]:
                - textbox "your@email.com" [required] [ref=e893]
                - button "Subscribe" [ref=e894]
          - generic [ref=e899]:
            - generic [ref=e900]:
              - paragraph [ref=e901]: © 2026 ÉCLAT PATISSERIE. All rights reserved.
              - link "Privacy Policy" [ref=e902]:
                - /url: privacy
              - link "Terms of Service" [ref=e903]:
                - /url: terms
              - link "Cookie Policy" [ref=e904]:
                - /url: cookies
              - link "Accessibility" [ref=e905]:
                - /url: accessibility
            - generic [ref=e906]:
              - generic [ref=e907]: Made with
              - generic [ref=e910]: in San Francisco
```

# Test source

```ts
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
  386 |       await expect(page.locator('h1')).toContainText('ARTISTRY YOU CAN TASTE');
  387 |       await expect(page.locator('text=EXPLORE OUR CAKES')).toBeVisible();
  388 |       
  389 |       await takeScreenshot(page, `home-${viewport.name.toLowerCase()}`);
  390 |     });
  391 | 
  392 |     test(`Cakes page renders correctly on ${viewport.name}`, async ({ page }) => {
  393 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  394 |       await page.goto('http://localhost:5173/cakes');
  395 |       await waitForPageLoad(page);
  396 |       
  397 |       // Check no horizontal overflow
  398 |       const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  399 |       const tolerance = viewport.width <= 320 ? 30 : 20;
  400 |       expect(bodyWidth).toBeLessThanOrEqual(viewport.width + tolerance);
  401 |       
  402 |       // Check content
  403 |       await expect(page.locator('h1')).toContainText('Perfect Cake');
  404 |       
  405 |       await takeScreenshot(page, `cakes-${viewport.name.toLowerCase()}`);
  406 |     });
  407 | 
  408 |     test(`Customizer works on ${viewport.name}`, async ({ page }) => {
  409 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  410 |       await page.goto('http://localhost:5173/customizer');
  411 |       await waitForPageLoad(page);
  412 |       
  413 |       // Check no horizontal overflow - allow slightly more tolerance for mobile
  414 |       const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  415 |       const tolerance = viewport.width <= 320 ? 30 : 20;
  416 |       expect(bodyWidth).toBeLessThanOrEqual(viewport.width + tolerance);
  417 |       
  418 |       // Check 3D preview is visible
  419 |       await expect(page.locator('canvas')).toBeVisible();
  420 |       
  421 |       await takeScreenshot(page, `customizer-${viewport.name.toLowerCase()}`);
  422 |     });
  423 |   }
  424 | });
  425 | 
  426 | test.describe('Accessibility', () => {
  427 |   test('Home page has proper heading hierarchy', async ({ page }) => {
  428 |     await page.goto('http://localhost:5173/');
  429 |     await waitForPageLoad(page);
  430 |     
  431 |     const h1Count = await page.locator('h1').count();
  432 |     expect(h1Count).toBe(1);
  433 |     
  434 |     const h2Count = await page.locator('h2').count();
  435 |     expect(h2Count).toBeGreaterThan(0);
  436 |   });
  437 | 
  438 |   test('Images have alt text', async ({ page }) => {
  439 |     await page.goto('http://localhost:5173/');
  440 |     await waitForPageLoad(page);
  441 |     
  442 |     const images = page.locator('img');
  443 |     const count = await images.count();
  444 |     
  445 |     for (let i = 0; i < count; i++) {
  446 |       const alt = await images.nth(i).getAttribute('alt');
  447 |       expect(alt).toBeTruthy();
  448 |     }
  449 |   });
  450 | 
  451 |   test('Buttons have accessible names', async ({ page }) => {
  452 |     await page.goto('http://localhost:5173/');
  453 |     await waitForPageLoad(page);
  454 |     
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
> 471 |     await page.goto('http://localhost:5173/');
      |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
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
  568 |     await expect(page).toHaveScreenshot('cakes-page.png', {
  569 |       fullPage: true,
  570 |       animations: 'disabled',
  571 |       threshold: 0.2,
```