import { PortfolioProject, ServiceItem, FAQItem } from '../types';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export const AGENCY_SERVICES: ServiceItem[] = [
  {
    id: 'restaurant_websites',
    title: 'Restaurant & Café Websites',
    tagline: 'Custom-built hospitality websites designed to convert online visitors into dine-in guests.',
    description:
      'We design and build fast, mobile-first websites for independent restaurants, boutique bistros, specialty coffee roasters, and bakeries. Every site highlights your dishes, location hours, and reservations cleanly.',
    features: [
      'Responsive layout engineered for iOS, Android, tablets, and desktop screens',
      'Integrated interactive menus with instant dietary and allergen filters',
      'Interactive Google Maps location links and direct reservation/WhatsApp booking',
      'Bilingual English and Arabic typography with native Right-to-Left (RTL) support',
      'Fast page load performance tailored for Instagram and TikTok traffic',
    ],
    deliverables: [
      'Custom responsive website hosted on your restaurant domain',
      'Local search optimization (SEO) structured for diners in your area',
      'Optimized food photography and visual storytelling layout',
      'Simple editing workflow for seasonal hours and chef specials',
    ],
    badge: 'Core Service',
  },
  {
    id: 'digital_menu',
    title: 'Interactive Digital Menus & QR Codes',
    tagline: 'Instant, app-free smartphone menus accessible directly from your tables.',
    description:
      'Replace slow PDFs with structured digital menus that open in under a second when guests scan your tabletop QR code. Diners browse clear food photography, descriptions, nutritional details, and prices effortlessly.',
    features: [
      'Opens directly in any mobile browser without requiring an app download',
      'Category jumping and dietary filters (Keto, High-Protein, Vegetarian, Gluten-Free)',
      'Custom branded QR code artwork for table stands, window decals, and receipts',
      'Quick price edits and out-of-stock toggles with zero reprinting expense',
      'Optional table tray or WhatsApp order summary integration',
    ],
    deliverables: [
      'Mobile-first interactive web menu application',
      'Print-ready vector QR code files (SVG & PDF)',
      'Tabletop standee layouts aligned with your restaurant branding',
      'Menu structure ready for immediate price and item updates',
    ],
    badge: 'Most Requested',
  },
  {
    id: 'menu_board',
    title: 'Digital Menu Boards (TV Displays)',
    tagline: 'Clear widescreen counter displays built for queue readability and dayparting.',
    description:
      'Turn behind-the-counter screens into crisp 4K menu boards. We structure high-contrast typography and clean food visuals so guests in line can read prices easily from across the room.',
    features: [
      'True 16:9 4K widescreen layouts calibrated for commercial counter TVs',
      'Separate dayparting screens for Morning Coffee, Lunch, and Evening menus',
      'High-contrast typography engineered for readability from 10–15 feet away',
      'Dedicated spotlight zones for combo meals and signature items',
      'Plug-and-play compatibility with Smart TVs and signage players',
    ],
    deliverables: [
      'High-resolution 4K digital menu board screens',
      'Morning and evening menu shift layouts',
      'Setup and display calibration guide for your counter staff',
    ],
    badge: 'Counter Display',
  },
  {
    id: 'branding',
    title: 'Hospitality Branding & Packaging',
    tagline: 'Cohesive logos, typography, and takeaway packaging built for food businesses.',
    description:
      'From primary wordmarks and coffee cups to pastry boxes and kraft takeaway bags, we craft consistent visual identities that make your restaurant recognizable both online and in guests’ hands.',
    features: [
      'Primary restaurant logo suite, wordmark, and simplified stamp icon',
      'Cup sleeves, pastry box, and takeaway bag packaging artwork',
      'Curated hospitality color palette and font system',
      'Custom wrapping paper patterns and seal sticker graphics',
    ],
    deliverables: [
      'Master vector logo package (SVG, EPS, PNG)',
      'Print-ready packaging mechanicals with bleed and die-lines',
      'Clear brand style guide for printers and signage teams',
    ],
    badge: 'Identity System',
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell Us About Your Venue',
    description:
      'Share your restaurant or café name, cuisine style, existing menu, and goals. Whether you run a specialty coffee bar, casual burger spot, or dine-in restaurant, we tailor the layout to your guests.',
    tag: '2-Minute Brief',
  },
  {
    number: '02',
    title: 'Request a Free Preview',
    description:
      'Submit the preview form with zero upfront payment. Our team starts building a custom design concept tailored specifically to your menu and atmosphere.',
    tag: 'No Upfront Payment',
  },
  {
    number: '03',
    title: 'Test Your Custom Design',
    description:
      'We build a working interactive preview featuring your menu items, typography, color harmony, and mobile layout so you can test it directly on your own phone.',
    tag: 'Interactive Concept',
  },
  {
    number: '04',
    title: 'Review & Refine Details',
    description:
      'Inspect item prices, navigation speed, categories, and photography. Tell us what to adjust—we refine every detail collaboratively until it fits your brand.',
    tag: 'Collaborative Edits',
  },
  {
    number: '05',
    title: 'Agree on Clear Scope',
    description:
      'Once you have seen and approved your live preview, we agree on transparent pricing and launch scope. No hidden retainers or surprise fees.',
    tag: 'Transparent Scope',
  },
  {
    number: '06',
    title: 'Launch & Handover',
    description:
      'We connect your custom domain, deliver print-ready table QR codes, and launch your restaurant website, digital menu, or counter board ready for guests.',
    tag: 'Launch Ready',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'zerocarb',
    name: 'Zero Carb Kuwait',
    category: 'Interactive Restaurant Menu Concept',
    tagline: 'Healthy Dining, Macro Transparency & Interactive Digital Ordering',
    description:
      'A custom interactive digital menu concept built for Zero Carb Kuwait, showcasing chicken-crust keto pizzas, prime burgers, protein bowls, and clear macronutrient breakdowns.',
    overview:
      'Zero Carb operates health-conscious kitchens across Kuwait (including Jabriya, Riggae, Mahboula, and Jahra). We engineered this interactive menu showcase to show how a macro-focused restaurant can combine clean dish photography with transparent nutrition counts, bilingual English and Arabic labels, customizable meal options, and a simulated Kuwait order tray.',
    coverImage: 'https://talabat.dhmedia.io/image/talabat/MenuItems/9A962192007F715D1CB7C9029B340BB6?width=800',
    secondaryImages: [
      'https://talabat.dhmedia.io/image/talabat/MenuItems/8FAABE4543C6DB2223AEC98D33CE24C9?width=800',
      'https://talabat.dhmedia.io/image/talabat/MenuItems/BCAC5B6AB406F448AD0526B57C21C08B?width=800',
      'https://talabat.dhmedia.io/image/talabat/MenuItems/EE26612AF9B13FEBB002DD292CAC183C?width=800',
    ],
    designFeatures: [
      {
        title: 'Macronutrient Clarity',
        description:
          'Exact calories, protein, net carbs, and fat per dish, complete with High Protein (30g+) and Under 450 kcal filters.',
      },
      {
        title: 'Chicken-Crust Pizza Spotlight',
        description:
          'Clear visual categorization highlighting Zero Carb’s chicken-dough keto pizzas alongside classic bowls and burgers.',
      },
      {
        title: 'Bilingual English & Arabic',
        description:
          'Clean English and Arabic dish names formatted consistently alongside 3-decimal Kuwaiti Dinar (KD) pricing.',
      },
      {
        title: 'Interactive Order Tray',
        description:
          'Live item customization and area-based Kuwait delivery/pickup calculation in an effortless slide-over tray.',
      },
    ],
    menuDesignHighlights: [
      'Keto Energy Pizza with chicken crust & avocado (30g protein, 4g carbs, 540 kcal)',
      'Zero Carb Burger wrapped in crisp iceberg lettuce (35g protein, 0g carbs, 325 kcal)',
      'Beef Guacamole Bowl with sweet potatoes & edamame (42g protein, 493 kcal)',
      'Dynamite Shrimp oven-baked with sesame (33g protein, 478 kcal)',
    ],
    mobileExperienceNotes:
      'Built mobile-first for one-thumb browsing with sticky category tabs, instant search, uniform 1:1 dish cards, and slide-over tray controls.',
    isConcept: true,
  },
  {
    id: 'botanica',
    name: 'Botanica Coffee Roastery',
    category: 'Specialty Café & QR Menu Concept',
    tagline: 'Single-Origin Pour-Overs, Pastries & Tabletop QR Ordering',
    description:
      'A calm, editorial mobile menu concept designed for specialty coffee bars and neighborhood artisan bakeries.',
    overview:
      'Botanica needed a fast mobile menu so counter guests and outdoor patio diners could inspect brew methods, roast origins, milk alternatives, and freshly baked pastries without crowding the espresso bar.',
    coverImage: '/src/assets/images/botanica_cafe_roastery_1794910683581.jpg',
    secondaryImages: [
      '/src/assets/images/agency_boutique_branding_1793177803294.jpg',
      '/src/assets/images/zero_carb_citrus_shake_1793295757983.jpg',
      '/src/assets/images/zero_carb_protein_bites_1794564338022.jpg',
    ],
    designFeatures: [
      {
        title: 'Origin & Tasting Notes',
        description: 'Clean typographic hierarchy displaying roast profile, tasting notes, and brew method.',
      },
      {
        title: 'Tabletop QR Standees',
        description: 'Custom-sized QR cards engineered for rapid smartphone scanning in morning queues.',
      },
      {
        title: 'Dietary & Milk Modifiers',
        description: 'Clear options for oat, almond, or whole milk plus gluten-free pastry badges.',
      },
      {
        title: 'Instant Availability Toggles',
        description: 'Allows baristas to mark limited morning bakes as sold out in seconds.',
      },
    ],
    menuDesignHighlights: [
      'Honduras Finca Sofia V60 Pour-Over with stone fruit notes',
      'Pistachio Pain au Chocolat laminated with French butter',
      'Iced Single-Origin Cold Brew Concentrate',
      'Cardamom Almond Morning Bun',
    ],
    mobileExperienceNotes:
      'Lightweight assets and clear contrast designed for rapid scanning both indoors and in bright daylight.',
    isConcept: true,
  },
  {
    id: 'fiore',
    name: 'Fiore Trattoria',
    category: 'Contemporary Dining Website Concept',
    tagline: 'Handcrafted Pasta Showcase & Evening Digital Menu',
    description:
      'A refined editorial website and mobile dinner menu tailored for full-service contemporary restaurants.',
    overview:
      'Fiore wanted to replace frequently outdated paper inserts with a clean digital companion. We structured an uncluttered mobile layout featuring handmade pasta notes, chef specials, and quick table booking actions.',
    coverImage: '/src/assets/images/fiore_trattoria_pasta_1794910683955.jpg',
    secondaryImages: [
      '/src/assets/images/zero_carb_fettuccine_alfredo_1793295742884.jpg',
      '/src/assets/images/zero_carb_steak_medallion_1793177804294.jpg',
      '/src/assets/images/restaurant_rescue_editorial_1794564309462.jpg',
    ],
    designFeatures: [
      {
        title: 'Evening Readability',
        description: 'Balanced contrast and generous font sizing for effortless reading in softly lit dining rooms.',
      },
      {
        title: 'Daily Specials Zone',
        description: 'Dedicated top banner for seasonal specials and limited kitchen dishes.',
      },
      {
        title: 'Course-by-Course Navigation',
        description: 'Fast section jumping between Antipasti, Handmade Pasta, Mains, and Dolci.',
      },
      {
        title: 'Allergen Clarity',
        description: 'Plain-text dietary indicators for dairy, gluten, and tree nuts without visual clutter.',
      },
    ],
    menuDesignHighlights: [
      'Handcrafted Tagliatelle with 12-Hour Braised Short Rib Ragù',
      'Seared Beef Tenderloin Medallion with Wild Mushroom Reduction',
      'Fettuccine Chicken Alfredo with Aged Parmigiano',
      'San Marzano & Fresh Basil Wood-Fired Pinsa',
    ],
    mobileExperienceNotes:
      'Generous touch targets and calm editorial spacing tailored for table browsing.',
    isConcept: true,
  },
];

export const AGENCY_FAQS: FAQItem[] = [
  {
    question: 'How does the Free Preview process work?',
    answer:
      'Tell us about your restaurant or café and share a link, photo, or note about your current menu. We design a tailored interactive preview of your website or digital menu and send you a private link to test on your phone—with zero upfront cost or obligation.',
  },
  {
    question: 'Do my guests need to download an app to use the digital menu?',
    answer:
      'No. Guests simply point their phone camera at your tabletop QR code and the menu opens directly in Safari or Chrome in about one second.',
  },
  {
    question: 'How easily can we update dish prices or mark sold-out items?',
    answer:
      'Menu structures are built for rapid updates—changing a price, adding a seasonal special, or hiding a sold-out dish takes seconds without reprinting paper menus.',
  },
  {
    question: 'Do you design digital menu boards for counter TV screens?',
    answer:
      'Yes. We design clean 16:9 4K widescreen displays built for readability from across the counter, including separate layouts for morning breakfast/coffee and lunch/dinner menus.',
  },
  {
    question: 'Can you provide bilingual menus (English and Arabic)?',
    answer:
      'Yes. We regularly design bilingual English and Arabic hospitality experiences with clean Right-to-Left (RTL) typography and KD pricing.',
  },
  {
    question: 'What happens after we approve the preview?',
    answer:
      'Once you review the preview and approve the scope and price, we connect your custom domain, export print-ready vector QR codes for your tables, and support your launch.',
  },
];
