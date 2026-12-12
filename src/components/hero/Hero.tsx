import { motion } from 'framer-motion';
import { ArrowRight, MousePointer, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';

const CHOCOLATE_DRIP_SVG = (
  <svg
    className="chocolate-drip-svg"
    viewBox="0 0 1440 220"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '190px',
      position: 'absolute',
      top: 0,
      left: 0,
      pointerEvents: 'none',
      zIndex: 10,
      filter: 'drop-shadow(0 8px 12px rgba(30, 12, 5, 0.28))'
    }}
    aria-hidden="true"
  >
    <defs>
      {/* Dark chocolate gradient from top to drip tips */}
      <linearGradient id="chocGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#240D05" />
        <stop offset="30%" stopColor="#2E1106" />
        <stop offset="55%" stopColor="#3A1608" />
        <stop offset="80%" stopColor="#461B0B" />
        <stop offset="100%" stopColor="#4E200E" />
      </linearGradient>
    </defs>

    {/* Main chocolate shape - single continuous path from top-left to top-right with 9 drips */}
    <path
      fill="url(#chocGrad)"
      filter="drop-shadow(0 8px 12px rgba(30, 12, 5, 0.28))"
      d="
        M 0,0
        H 1440
        V 35
        /* Drip 1 at x=80, tip y=155 */
        C 1420,35 1380,40 1380,60
        C 1380,80 1370,90 1360,95
        C 1350,100 1330,105 1310,105
        C 1290,105 1270,100 1255,90
        C 1240,80 1235,70 1235,50
        C 1235,35 1220,30 1200,35
        
        /* Drip 1 at x=80, tip y=155 */
        C 1100,40 1020,45 960,45
        C 900,45 850,45 820,48
        C 790,51 775,65 765,85
        C 755,105 748,130 748,155
        C 748,180 755,195 765,205
        C 775,220 785,225 815,225
        C 845,225 865,220 885,205
        C 905,190 920,170 930,145
        C 940,120 950,90 960,65
        C 970,40 985,35 1010,35
        
        /* Drip 2 at x=230, tip y=95 */
        C 900,35 820,35 760,40
        C 700,45 650,45 620,48
        C 590,51 575,65 565,85
        C 555,105 548,120 548,140
        C 548,165 555,175 565,185
        C 575,195 585,200 595,200
        C 605,200 620,195 640,185
        C 660,175 680,155 700,130
        C 720,105 740,75 760,55
        C 780,35 810,35 850,35
        
        /* Drip 3 at x=390, tip y=195 */
        C 780,35 720,38 680,42
        C 640,46 600,52 580,60
        C 560,68 545,82 535,100
        C 525,118 518,140 518,170
        C 518,200 525,220 535,230
        C 545,240 560,245 580,245
        C 600,245 620,240 630,230
        C 640,220 655,200 665,175
        C 675,150 690,120 710,90
        C 730,60 760,40 800,35
        
        /* Drip 4 at x=560, tip y=115 */
        C 720,35 660,35 600,40
        C 540,45 500,45 480,48
        C 460,51 445,65 435,85
        C 425,105 418,120 418,135
        C 418,150 425,160 435,165
        C 445,170 460,170 480,165
        C 500,160 520,145 540,125
        C 560,105 590,80 620,55
        C 650,30 690,35 730,35
        
        /* Drip 5 at x=740, tip y=175 */
        C 660,35 600,35 560,40
        C 500,45 450,45 420,48
        C 390,51 370,65 360,95
        C 350,125 345,145 345,160
        C 345,175 355,185 365,185
        C 375,185 390,180 405,170
        C 420,150 445,125 475,100
        C 510,75 560,50 600,35
        
        /* Drip 6 at x=920, tip y=90 */
        C 840,35 800,35 760,40
        C 720,45 680,45 700,48
        C 680,51 665,65 655,85
        C 645,105 638,115 638,125
        C 638,135 645,140 655,140
        C 665,145 680,145 700,140
        C 720,135 750,120 780,100
        C 820,80 860,55 900,40
        C 940,25 980,35 1020,35
        
        /* Drip 7 at x=1100, tip y=210 */
        C 960,35 900,35 860,40
        C 820,45 780,45 800,48
        C 780,51 765,65 755,95
        C 745,125 740,145 740,170
        C 740,190 750,200 760,200
        C 770,210 785,210 795,210
        C 805,210 820,205 830,195
        C 840,185 855,170 865,150
        C 875,130 890,100 910,70
        C 930,40 970,35 1020,35
        
        /* Drip 8 at x=1260, tip y=120 */
        C 1140,35 1100,35 1060,40
        C 1020,45 980,45 960,48
        C 940,51 925,65 915,85
        C 905,105 898,115 898,125
        C 898,140 905,150 915,150
        C 925,155 940,155 955,150
        C 965,145 980,135 1000,110
        C 1020,85 1050,60 1080,40
        C 1120,20 1160,35 1200,35
        
        /* Drip 9 at x=1380, tip y=165 */
        C 1300,35 1260,35 1240,40
        C 1220,45 1200,45 1190,48
        C 1180,51 1165,65 1155,95
        C 1145,125 1140,140 1140,145
        C 1140,150 1150,155 1160,155
        C 1170,155 1185,150 1195,140
        C 1205,130 1220,110 1240,85
        C 1260,60 1290,40 1330,35
        C 1370,30 1400,35 1440,35
        
        V 0
        H 0
        Z
      "
    />

    {/* Glossy cream-white highlight curves on left-bottom of each teardrop tip */}
    <g stroke="#FFF3E0" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M 748,155 C 740,170 735,180 730,185 C 725,190 720,195 715,198" />
      <path d="M 548,140 C 540,150 535,158 530,162 C 525,166 520,168 515,168" />
      <path d="M 518,170 C 510,182 505,190 500,195 C 495,200 490,202 485,202" />
      <path d="M 418,135 C 410,145 405,152 400,155 C 395,158 390,158 385,156" />
      <path d="M 345,160 C 337,170 332,177 327,180 C 322,183 317,183 312,179" />
      <path d="M 638,125 C 630,135 625,142 620,145 C 615,148 610,148 605,145" />
      <path d="M 740,145 C 732,155 727,162 722,165 C 717,168 712,168 707,164" />
      <path d="M 898,125 C 890,135 885,142 880,145 C 875,148 870,148 865,143" />
      <path d="M 1140,145 C 1132,153 1127,158 1122,160 C 1117,163 1112,163 1107,160" />
    </g>
  </svg>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0">
        {/* Cream background */}
        <div className="absolute inset-0 bg-eclat-cream" />
        
        {/* Photorealistic Molten Chocolate Drip Overlay - Full width at top edge */}
        <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ zIndex: 10, height: '190px' }}>
          {CHOCOLATE_DRIP_SVG}
        </div>

        {/* Subtle gold geometric pattern */}
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23C9A876\' fill-opacity=\'0.08\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H0v4H4v2h4v4H6v-2H2v-4zm0-30V0H0v4H4v2h4v4H6V6H2V4z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        
        {/* Radial glow accents */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(201,168,118,0.08)_0%,transparent_50%),radial-gradient(ellipse_at_80%_80%,rgba(212,165,154,0.06)_0%,transparent_50%),radial-gradient(ellipse_at_50%_100%,rgba(61,43,31,0.04)_0%,transparent_40%)]" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-5rem)]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:pr-12 pt-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-4 py-1.5 rounded-full bg-eclat-gold/20 text-eclat-gold text-xs font-medium tracking-widest uppercase mb-6"
            >
              Handcrafted Luxury Since 2019
            </motion.span>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif hero-title text-eclat-charcoal tracking-tight"
            >
              ARTISTRY{' '}
              <span className="text-eclat-gold">YOU CAN</span>{' '}
              <br />
              TASTE.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 text-fluid-body text-eclat-chocolate/70 leading-relaxed max-w-xl"
            >
              Where imagination meets indulgence. Handcrafted cakes, designed to make every moment unforgettable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" variant="primary" href="/cakes" className="group">
                EXPLORE OUR CAKES
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="secondary" href="/customizer">
                CREATE YOUR CAKE
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-10 feature-strip"
            >
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Premium Ingredients</span>
              </div>
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Handcrafted Daily</span>
              </div>
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Custom Designs</span>
              </div>
              <div className="feature-pill">
                <span className="w-2 h-2 rounded-full bg-eclat-gold inline-block mr-2" />
                <span className="text-sm text-eclat-chocolate/50">Nationwide Delivery</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] lg:aspect-square rounded-2xl overflow-hidden bg-eclat-ivory">
              <motion.img
                src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80"
                alt="Rich chocolate brownie tiramisu"
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eclat-charcoal/40 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(29,27,25,0.3)_100%)]" />
            </div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-eclat-cream/70"
            >
              <MousePointer className="w-6 h-6" />
              <span className="text-xs tracking-wider uppercase">Scroll to explore</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-eclat-chocolate/50"
      >
        <span className="text-xs tracking-widest uppercase">Scroll to discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}