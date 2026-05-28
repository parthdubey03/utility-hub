import { Service } from '../types';

export const mockServices: Service[] = [
  {
    id: '1',
    slug: 'ac-repair',
    title: 'AC Repair & Service',
    category: 'ac-repair',
    description: 'Professional AC maintenance, repair & gas refill',
    longDescription:
      'Expert AC repair and maintenance services. We handle everything from deep filter cleaning to exact diagnostics and gas refills. Experienced technicians, transparent upfront pricing, and warranty on all service options.',
    icon: 'AirVent',
    image: '/images/ac-service.jpeg',
    startingPrice: 349,
    rating: 4.8,
    reviewCount: 2341,
    serviceInclusions: [
      'Free diagnosis if service is availed',
      'Gas charging (R22 / R410A / R32)',
      'Jet cleaning and deep filter wash',
      '3-month service warranty on repairs',
    ],
    commonIssues: ['AC not cooling', 'Unusual compressor noise', 'Water leakage', 'Gas leakage', 'Remote not working'],
    faqItems: [
      { question: 'How often should I service my AC?', answer: 'We recommend servicing every 3–4 months for best cooling efficiency and long lifespan.' },
      { question: 'Do you provide same-day booking?', answer: 'Yes, our certified technicians reach within 2 hours of booking anywhere in Alwar.' },
      { question: 'What gas types do you refill?', answer: 'We refill R32, R22, R410, and all other standard eco-friendly refrigerants.' },
    ],
    pricingPlans: [
      {
        id: 'ac-visit-charge',
        name: 'AC Visit Charge',
        desc: 'Base visiting and inspection fee. Applies only if no repair work is availed.',
        price: 349,
        popular: false
      },
      {
        id: 'ac-jet-service',
        name: 'AC Jet Service',
        desc: 'Deep cleaning using high pressure jet pump for ultimate cooling.',
        price: 499,
        popular: true
      },
      {
        id: 'ac-2-jet-service',
        name: '2 AC Jet Service Combo',
        desc: 'Complete high pressure jet service for two indoor and outdoor AC units.',
        price: 899,
        popular: false
      },
      {
        id: 'ac-3-jet-service',
        name: '3 AC Jet Service Combo',
        desc: 'Deep jet cleaning service for three indoor and outdoor AC units.',
        price: 1399,
        popular: false
      },
      {
        id: 'ac-jet-foam',
        name: 'AC Deep Cleaning Service',
        desc: 'Eco-friendly chemical foam wash + high pressure jet service for enhanced deep cooling.',
        price: 849,
        popular: false
      },
      {
        id: 'ac-2-jet-foam',
        name: '2 AC Deep Cleaning Combo',
        desc: 'Deep chemical foam wash and jet cleaning combo for two AC units.',
        price: 1499,
        popular: false
      },
      {
        id: 'ac-r32-gas',
        name: 'R32 Gas Charging',
        desc: 'Full refrigerant refill using premium R32 gas.',
        price: 3249,
        note: '+ ₹499 service charge',
        popular: false
      },
      {
        id: 'ac-r22-gas',
        name: 'R22 Gas Charging',
        desc: 'Full refrigerant refill using premium R22 gas.',
        price: 3149,
        note: '+ ₹499 service charge',
        popular: false
      },
      {
        id: 'ac-r410-gas',
        name: 'R410 Gas Charging',
        desc: 'Full refrigerant refill using premium R410 gas.',
        price: 3499,
        note: '+ ₹499 service charge',
        popular: false
      }
    ]
  },
  {
    id: '2',
    slug: 'refrigerator-repair',
    title: 'Refrigerator Repair',
    category: 'refrigerator-repair',
    description: 'Quick fridge repair for all brands & models',
    longDescription: 'Professional refrigerator repair for all major brands. Same-day service available. Transparent pricing and verified technicians for single door, double door, and multi-door fridges.',
    icon: 'Refrigerator',
    image: '/images/fridge.png',
    startingPrice: 349,
    rating: 4.7,
    reviewCount: 1821,
    serviceInclusions: ['Free diagnosis on repair', 'Compressor testing', 'Thermostat replacement', 'Gas charging if required'],
    commonIssues: ['Not cooling', 'Strange motor noise', 'Water pooling at bottom', 'Freezer frost build-up'],
    faqItems: [
      { question: 'How long does a refrigerator repair take?', answer: 'Most repairs are completed within 1–2 hours depending on part availability.' },
      { question: 'Do you carry spare parts?', answer: 'Yes, our technicians carry common genuine spares to fix issues in a single visit.' },
    ],
    pricingPlans: [
      {
        id: 'ref-single-door',
        name: 'Single Door Refrigerator',
        desc: 'Visiting, comprehensive diagnostics, and minor inspection.',
        price: 349,
        note: 'Inspection & Visit',
        popular: false
      },
      {
        id: 'ref-double-door',
        name: 'Double Door Refrigerator',
        desc: 'Visiting, comprehensive diagnostics, and minor inspection.',
        price: 499,
        note: 'Inspection & Visit',
        popular: true
      },
      {
        id: 'ref-triple-door',
        name: 'Triple Door Refrigerator',
        desc: 'Visiting, comprehensive diagnostics, and minor inspection.',
        price: 649,
        note: 'Inspection & Visit',
        popular: false
      },
      {
        id: 'ref-french-door',
        name: 'French / Multi-Door Refrigerator',
        desc: 'Visiting, comprehensive diagnostics, and minor inspection.',
        price: 849,
        note: 'Inspection & Visit',
        popular: false
      }
    ]
  },
  {
    id: '3',
    slug: 'washing-machine-repair',
    title: 'Washing Machine Repair',
    category: 'washing-machine-repair',
    description: 'Expert washing machine service for all models',
    longDescription: 'Comprehensive washing machine repair for all brands and models - front load, top load, and semi-automatic systems.',
    icon: 'WashingMachine',
    image: '/images/washing-machine-repair.png',
    startingPrice: 299,
    rating: 4.9,
    reviewCount: 3102,
    serviceInclusions: ['Complete diagnostics', 'Filter deep cleaning', 'Drum alignment check', 'Electrical wiring test'],
    commonIssues: ['Not spinning', 'Water not draining', 'Loud vibrating noise', 'Water leakage', 'Error code displays'],
    faqItems: [
      { question: 'Do you service automatic machines?', answer: 'Yes, we service all Front Load, Top Load, and Semi-Automatic machines.' },
    ],
    pricingPlans: [
      {
        id: 'wm-semi-automatic',
        name: 'Semi-Automatic',
        desc: 'Visiting, diagnostics, and minor inspection check.',
        price: 299,
        note: 'Service & Diagnostics',
        popular: false
      },
      {
        id: 'wm-top-load',
        name: 'Top Load Automatic',
        desc: 'Visiting, diagnostics, and minor inspection check.',
        price: 499,
        note: 'Service & Diagnostics',
        popular: true
      },
      {
        id: 'wm-front-load',
        name: 'Front Load Automatic',
        desc: 'Visiting, diagnostics, and minor inspection check.',
        price: 799,
        note: 'Service & Diagnostics',
        popular: false
      }
    ]
  },
  {
    id: '4',
    slug: 'microwave-repair',
    title: 'Microwave Repair',
    category: 'microwave-repair',
    description: 'Quick microwave repair with warranty',
    longDescription: 'Professional microwave repair services. Solo, grill, and convection microwaves all covered with genuine parts.',
    icon: 'Microwave',
    image: '/images/microwave.png',
    startingPrice: 499,
    rating: 4.6,
    reviewCount: 1205,
    serviceInclusions: ['Internal magnetron check', 'Capacitor inspection', 'Touchpad test', 'Genuine parts warranty'],
    commonIssues: ['Not heating', 'Touchpad not responding', 'Turntable not rotating', 'Sparking inside chamber'],
    faqItems: [
      { question: 'Is it safe to repair a microwave?', answer: 'Yes, our expert technicians use insulated high-voltage safety tools to work on magnetrons.' },
    ],
    pricingPlans: [
      {
        id: 'mw-visit-service',
        name: 'Microwave Visit & Diagnostics',
        desc: 'Complete inspection and fault diagnostics for solo, grill, or convection models.',
        price: 499,
        popular: true
      }
    ]
  },
  {
    id: '5',
    slug: 'led-tv-repair',
    title: 'LED TV Repair',
    category: 'led-tv-repair',
    description: 'On-site TV repair for all brands',
    longDescription: 'Professional LED/LCD TV repair with rapid on-site service. Smart TVs, curved screens, and all display panel resolutions supported.',
    icon: 'Tv',
    image: '/images/tv-led.png',
    startingPrice: 599,
    rating: 4.7,
    reviewCount: 1876,
    serviceInclusions: ['On-site panels testing', 'Backlight LED array test', 'Power supply motherboard diagnosis'],
    commonIssues: ['Sound okay but no picture', 'No power', 'Double image / vertical lines', 'HDMI ports not working'],
    faqItems: [
      { question: 'Do you replace screen panels?', answer: 'Yes, we replace original LED panels for all screen sizes from 32 to 55+ inches.' },
    ],
    pricingPlans: [
      {
        id: 'tv-32-43-inch',
        name: '32 inch & 43 inch LED TV',
        desc: 'On-site visiting and detailed hardware panel diagnostics.',
        price: 599,
        note: 'Same charge for both',
        popular: true
      },
      {
        id: 'tv-49-55-inch',
        name: '49 inch - 55 inch LED TV',
        desc: 'On-site visiting and detailed hardware panel diagnostics.',
        price: 849,
        popular: false
      }
    ]
  },
  {
    id: '6',
    slug: 'beauty-salon',
    title: 'Salon at Home',
    category: 'beauty-salon',
    description: 'Premium salon services at your doorstep',
    longDescription: 'Premium waxing, mani-pedi, and relaxing massage services delivered right to your home by verified female beauty professionals.',
    icon: 'Scissors',
    image: '/images/salon-at-home.png',
    startingPrice: 300,
    rating: 4.6,
    reviewCount: 4521,
    serviceInclusions: ['Top-brand clean products', 'Female certified beauticians', 'Complete sanitation & clean cleanup afterwards'],
    commonIssues: [],
    faqItems: [
      { question: 'Do I need to arrange anything?', answer: 'Just a quiet space. Our beauticians bring all disposable kits, sheets, and beauty products.' },
    ],
    pricingPlans: [
      // 1. Waxing
      {
        id: 'salon-honey-wax-arms-legs',
        name: 'Honey Wax - Full Arms + Full Legs',
        desc: 'Standard honey wax package for smooth arms and legs.',
        price: 700,
        popular: true,
        subCategory: 'waxing',
        duration: '45 mins'
      },
      {
        id: 'salon-honey-wax-body',
        name: 'Honey Wax - Full Body',
        desc: 'Full body waxing package using standard honey wax.',
        price: 1499,
        popular: false,
        subCategory: 'waxing',
        duration: '60 mins'
      },
      {
        id: 'salon-wax-arms-legs-underarms',
        name: 'Rica/Liposoluble Wax - Full Arms + Full Legs + Underarms',
        desc: 'Premium liposoluble wax for sensitive skin, minimal pain, and deep hair removal.',
        price: 1300,
        popular: false,
        subCategory: 'waxing',
        duration: '60 mins'
      },
      {
        id: 'salon-wax-body-2000',
        name: 'Rica/Liposoluble Wax - Full Body (Standard)',
        desc: 'Full body wax package using premium skin-soothing liposoluble Rica wax.',
        price: 2000,
        popular: false,
        subCategory: 'waxing',
        duration: '75 mins'
      },
      {
        id: 'salon-wax-body-2500',
        name: 'Rica/Liposoluble Wax - Full Body (Premium)',
        desc: 'Full body waxing + face & neck threading and skin soothing treatment.',
        price: 2500,
        popular: false,
        subCategory: 'waxing',
        duration: '90 mins'
      },

      // 2. Hair Care
      {
        id: 'salon-hair-cut',
        name: 'Hair Cutting',
        desc: 'Professional haircut and hair styling by verified stylists.',
        price: 550,
        popular: false,
        subCategory: 'hair-care',
        duration: '30 mins'
      },
      {
        id: 'salon-head-massage',
        name: 'Head Massage',
        desc: 'Relaxing head massage with premium nourishing hair oil to relieve stress.',
        price: 350,
        popular: false,
        subCategory: 'hair-care',
        duration: '20 mins'
      },
      {
        id: 'salon-hair-colour-mehendi',
        name: 'Hair Colour / Mehendi Application',
        desc: 'Professional hair color or henna/mehendi application (only application, color/henna to be provided by client).',
        price: 700,
        popular: false,
        subCategory: 'hair-care',
        duration: '45 mins'
      },
      {
        id: 'salon-hair-spa',
        name: 'Hair Spa & Deep Conditioning',
        desc: 'Deep nourishing hair mask with steam and relaxing scalp massage.',
        price: 899,
        popular: false,
        subCategory: 'hair-care',
        duration: '45 mins'
      },
      {
        id: 'salon-hair-smoothening',
        name: 'Hair Smoothening & Nourish',
        desc: 'Premium protein treatment for frizz-free, shiny, and smooth hair.',
        price: 2499,
        popular: true,
        subCategory: 'hair-care',
        duration: '120 mins'
      },
      {
        id: 'salon-hair-wash',
        name: 'Hair Wash & Blow Dry',
        desc: 'Deep cleansing hair wash with professional styling blowout.',
        price: 499,
        popular: false,
        subCategory: 'hair-care',
        duration: '30 mins'
      },
      {
        id: 'salon-hair-styling',
        name: 'Premium Hair Styling',
        desc: 'Elegant curls, straightening, or professional party styling.',
        price: 599,
        popular: false,
        subCategory: 'hair-care',
        duration: '45 mins'
      },

      // 3. Facials & Cleanup
      {
        id: 'salon-brightening-cleanup',
        name: 'Brightening Cleanup',
        desc: 'Deep pore cleansing, exfoliation, blackhead removal, and glow pack.',
        price: 599,
        popular: false,
        subCategory: 'facials',
        duration: '30 mins'
      },
      {
        id: 'salon-facial-o3',
        name: 'O3+ Luxury Facial',
        desc: 'Premium multi-step luxury facial kit by O3+ for absolute skin brightening.',
        price: 1899,
        popular: true,
        subCategory: 'facials',
        duration: '60 mins'
      },
      {
        id: 'salon-tan-facepack',
        name: 'Tan Removal Face Pack',
        desc: 'Instantly cooling tan clearance mask for face & neck.',
        price: 399,
        popular: false,
        subCategory: 'facials',
        duration: '20 mins'
      },
      {
        id: 'salon-facial-casmara-goji',
        name: 'Casmara Goji Treatment',
        desc: 'Premium high-end antioxidant facial treatment using premium Casmara Goji peel-off mask.',
        price: 3500,
        popular: false,
        subCategory: 'facials',
        duration: '75 mins'
      },
      {
        id: 'salon-facial-vlcc-fruit',
        name: 'VLCC / Fruit Facial',
        desc: 'Natural fruit extract facial treatment by VLCC to refresh and hydrate dull skin.',
        price: 800,
        popular: false,
        subCategory: 'facials',
        duration: '45 mins'
      },
      {
        id: 'salon-facial-anti-tan',
        name: 'Anti Tan Facial',
        desc: 'Specialized tan clearing facial that restores natural skin glow and removes sun damage.',
        price: 999,
        popular: false,
        subCategory: 'facials',
        duration: '50 mins'
      },
      {
        id: 'salon-facial-o3-shine-glow',
        name: 'Sine Glow by O3 Facial',
        desc: 'Oxygenating skin restoration and shine glow treatment by O3+.',
        price: 1999,
        popular: false,
        subCategory: 'facials',
        duration: '60 mins'
      },
      {
        id: 'salon-facial-insta-glow',
        name: 'Insta Glow Facial',
        desc: 'Instant glow facial for rapid radiance and skin brightening before parties or events.',
        price: 1050,
        popular: false,
        subCategory: 'facials',
        duration: '40 mins'
      },
      {
        id: 'salon-facial-o3-anti-aging',
        name: 'Anti Aging by O3',
        desc: 'Professional age-defying skin treatment to reduce fine lines and firm facial tissues.',
        price: 1199,
        popular: false,
        subCategory: 'facials',
        duration: '60 mins'
      },
      {
        id: 'salon-facial-lotus-gold',
        name: 'LOTUS Gold Facial',
        desc: 'Luxurious skin glow and hydration facial using premium Lotus Gold kit.',
        price: 999,
        popular: false,
        subCategory: 'facials',
        duration: '50 mins'
      },
      {
        id: 'salon-facial-lotus-pearl',
        name: 'Lotus Pearl Facial',
        desc: 'Skin whitening and uniform glow therapy using natural Lotus Pearl kit.',
        price: 950,
        popular: false,
        subCategory: 'facials',
        duration: '50 mins'
      },
      {
        id: 'salon-facial-sara-diamond',
        name: 'Diamond Glow by Sara',
        desc: 'Diamond dust infused skin exfoliation and intense glow facial by Sara.',
        price: 1250,
        popular: false,
        subCategory: 'facials',
        duration: '60 mins'
      },
      {
        id: 'salon-facial-sara-golden',
        name: 'Golden Glow by Sara',
        desc: 'Shine enhancement and restorative golden glow facial treatment by Sara.',
        price: 1250,
        popular: false,
        subCategory: 'facials',
        duration: '60 mins'
      },

      // 4. Manicure & Pedicure
      {
        id: 'salon-nail-polish',
        name: 'Nail-Cut, File & Polish',
        desc: 'Basic nail shaping, cuticles cleanup, and premium polish application.',
        price: 300,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '15 mins'
      },
      {
        id: 'salon-classic-manicure',
        name: 'Classic Manicure',
        desc: 'Nails cleanup, relaxing hand massage, and professional polishing.',
        price: 699,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '30 mins'
      },
      {
        id: 'salon-classic-pedicure',
        name: 'Classic Pedicure',
        desc: 'Relaxing hot water feet soak, scrub, cuticles clean, and massage.',
        price: 799,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '45 mins'
      },
      {
        id: 'salon-manicure-o3',
        name: 'Manicure by O3+',
        desc: 'Luxury brightening hand spa manicure using premium professional O3+ kits.',
        price: 899,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '40 mins'
      },
      {
        id: 'salon-pedicure-o3',
        name: 'Pedicure by O3+',
        desc: 'Luxury brightening feet spa pedicure using professional O3+ foot care kits.',
        price: 999,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '50 mins'
      },
      {
        id: 'salon-mani-pedi-combo',
        name: 'Mani + Pedi Combo',
        desc: 'Classic manicure and pedicure package together for full rejuvenation.',
        price: 1599,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '75 mins'
      },
      {
        id: 'salon-body-polishing-o3',
        name: 'Ozone Hydrate Body Polishing',
        desc: 'Relaxing full body scrub, hydrate massage, and glowing skin polishing.',
        price: 1999,
        popular: false,
        subCategory: 'manicure-pedicure',
        duration: '90 mins'
      },

      // 5. Bridal & Makeup
      {
        id: 'salon-party-makeup',
        name: 'Elegant Party Makeup',
        desc: 'Professional makeup, base, eye makeup, and hairstyle setup.',
        price: 1999,
        popular: false,
        subCategory: 'makeup',
        duration: '60 mins'
      },
      {
        id: 'salon-bridal-makeup',
        name: 'Bridal Makeup & Draping Combo',
        desc: 'Complete luxury bridal makeup, hair setting, and saree/lehenga draping.',
        price: 4999,
        popular: true,
        subCategory: 'makeup',
        duration: '150 mins'
      }
    ]
  },
  {
    id: '7',
    slug: 'plumbing',
    title: 'Plumbing Services',
    category: 'plumbing',
    description: 'Certified plumbers for all household needs',
    longDescription: 'Expert plumbing solutions. Leaks, blockages, new pipe fittings, and geyser installations - handled safely and cleanly.',
    icon: 'Wrench',
    image: '/images/pumbing-service.png',
    startingPrice: 499,
    rating: 4.8,
    reviewCount: 2854,
    serviceInclusions: ['Tap/leak diagnosis', 'Drain clearance equipment', 'Genuine valves & accessories replacement'],
    commonIssues: ['Leaking faucets', 'Clogged kitchen sink', 'High/low water pressure', 'Geyser installation'],
    faqItems: [
      { question: 'Do you charge extra for parts?', answer: 'Yes, cost of replacement items (pipes, taps, valves) is extra and billed as per retail rates.' },
    ],
    pricingPlans: [
      {
        id: 'plumb-base-visit',
        name: 'Inspection & Visiting',
        desc: 'Base visiting charge. A detailed quote will be provided on-site depending on the complexity of the task.',
        price: 499,
        note: 'Task-based final pricing',
        popular: true
      }
    ]
  },
  {
    id: '8',
    slug: 'electrician',
    title: 'Electrician Services',
    category: 'electrician',
    description: 'Certified electricians for all home needs',
    longDescription: 'Professional electrical repair and installation services. Safety-first approach with licensed technicians for switches, fans, MCBs, and home rewiring.',
    icon: 'Zap',
    image: '/images/electrcian-service.png',
    startingPrice: 299,
    rating: 4.7,
    reviewCount: 3421,
    serviceInclusions: ['Circuit short testing', 'Heavy load appliances socket check', 'Fan/light diagnostics'],
    commonIssues: ['Frequent short circuits', 'MCB tripping', 'Flickering lights', 'Dead power sockets'],
    faqItems: [
      { question: 'Are your electricians verified?', answer: 'Yes, all electricians are fully certified, undergo background checks, and follow ISI safety guidelines.' },
    ],
    pricingPlans: [
      {
        id: 'elec-base-visit',
        name: 'Inspection & Visiting',
        desc: 'Base visiting charge. A detailed quote will be provided on-site depending on the complexity of the task.',
        price: 299,
        note: 'Task-based final pricing',
        popular: true
      }
    ]
  }
];
