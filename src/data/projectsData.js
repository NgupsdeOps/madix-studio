/**
 * MADIX Studio Portfolio Projects Data
 * Note: All demonstration entries are strictly labelled as Concept Projects.
 * To add genuine client work later, append a new object with isConcept: false.
 */
export const projectsData = [
  {
    id: 'apex-financial-solutions',
    title: 'Apex Financial Solutions',
    category: 'Business Websites',
    isConcept: true,
    shortDescription:
      'A high-trust corporate web presence designed for a Johannesburg-based advisory firm with clear service pathways and consultation booking.',
    accentColor: '#B7F34A',
    visualLayout: 'corporate',
    overview:
      'Apex Financial Solutions is a demonstration concept showcasing how MADIX Studio structures authority-driven websites for corporate consultancies and professional service firms.',
    challenge:
      'Financial and advisory firms often struggle with cluttered, text-heavy websites that overwhelm prospective clients and obscure primary contact actions.',
    objectives: [
      'Establish immediate visual credibility through structured editorial typography.',
      'Simplify complex service offerings into scannable, conversion-focused sections.',
      'Provide frictionless consultation enquiry pathways across desktop and mobile.',
    ],
    designDirection:
      'High-contrast dark and slate surfaces paired with restrained Electric Lime callouts, generous whitespace, and clear typographic hierarchy.',
    developmentApproach:
      'Built with modular React components, semantic HTML5 landmarks, fast-loading vector graphics, and mobile-first CSS grid layouts.',
    technologies: ['React', 'Vite', 'Modern CSS3', 'Semantic HTML5', 'Responsive Grid'],
  },
  {
    id: 'vogue-luxe-boutique',
    title: 'Vogue Luxe Boutique',
    category: 'E-commerce',
    isConcept: true,
    shortDescription:
      'An editorial online fashion storefront engineered for effortless product discovery, category filtering, and streamlined mobile checkout.',
    accentColor: '#B7F34A',
    visualLayout: 'ecommerce',
    overview:
      'Vogue Luxe Boutique demonstrates an e-commerce storefront architecture built to spotlight visual merchandise while keeping cart and checkout interactions fast and intuitive.',
    challenge:
      'Mobile shoppers frequently abandon online stores due to slow page transitions, confusing variant selectors, and multi-page checkout bottlenecks.',
    objectives: [
      'Create an editorial lookbook feel without sacrificing e-commerce usability.',
      'Enable instant category filtering and clear product sizing/pricing visibility.',
      'Architect a secure checkout flow ready for Paystack payment integration.',
    ],
    designDirection:
      'Minimalist gallery framing that lets product imagery take center stage, complemented by sharp borders and tactile hover states.',
    developmentApproach:
      'Component-driven state management for cart interactions, responsive product grids, and clean API readiness for backend inventory and payment verification.',
    technologies: ['React', 'JavaScript ES6+', 'CSS Custom Properties', 'Paystack-Ready Flow'],
  },
  {
    id: 'lebo-custom-motorsport',
    title: 'Kazi Automotive Detailing',
    category: 'Business Websites',
    isConcept: true,
    shortDescription:
      'A bold, performance-inspired service showcase and booking enquiry platform tailored for a specialist automotive care studio.',
    accentColor: '#B7F34A',
    visualLayout: 'automotive',
    overview:
      'Kazi Automotive Detailing is a concept build illustrating how local service businesses in Gauteng can present tiered detailing packages and capture WhatsApp or web bookings.',
    challenge:
      'Service businesses relying solely on social media feeds often lose high-intent clients who want clear package comparisons and instant booking options.',
    objectives: [
      'Present service tiers clearly so vehicle owners can compare options effortlessly.',
      'Integrate direct WhatsApp enquiry buttons alongside a structured booking form.',
      'Deliver a sharp, high-contrast aesthetic aligned with premium automotive culture.',
    ],
    designDirection:
      'Midnight Black and Graphite surfaces accented with razor-sharp geometric dividers and Electric Lime status highlights.',
    developmentApproach:
      'Lightweight single-page application architecture optimized for fast loading on mobile cellular networks.',
    technologies: ['React', 'React Router', 'Lucide Icons', 'Mobile-First CSS'],
  },
  {
    id: 'sipho-ndlovu-architect',
    title: 'Sipho Ndlovu — Architectural Portfolio',
    category: 'Portfolio Websites',
    isConcept: true,
    shortDescription:
      'A minimalist digital portfolio and CV platform created for an independent architect and spatial designer to win international commissions.',
    accentColor: '#B7F34A',
    visualLayout: 'portfolio',
    overview:
      'This concept portfolio demonstrates how independent professionals, creatives, and consultants can present their credentials and body of work with studio-grade polish.',
    challenge:
      'Standard PDF portfolios are difficult to view on mobile devices and lack interactive project storytelling or direct client enquiry tracking.',
    objectives: [
      'Showcase architectural case studies with clean spatial rhythm and zero visual clutter.',
      'Provide a downloadable CV/profile alongside an interactive commission enquiry form.',
      'Ensure effortless navigation across all viewport sizes.',
    ],
    designDirection:
      'Swiss-inspired grid alignment, bold Space Grotesk headings, and disciplined spacing that mirrors architectural drafting.',
    developmentApproach:
      'Accessible modal previews, keyboard-navigable project cards, and clean semantic markup.',
    technologies: ['React', 'CSS Grid', 'WCAG AA Accessibility', 'Responsive UI'],
  },
  {
    id: 'horizon-logistics-redesign',
    title: 'Horizon Freight & Logistics',
    category: 'Website Redesign',
    isConcept: true,
    shortDescription:
      'A complete visual and structural overhaul transforming a dated, non-responsive freight brochure site into a modern B2B platform.',
    accentColor: '#B7F34A',
    visualLayout: 'redesign',
    overview:
      'Horizon Freight & Logistics illustrates MADIX Studio’s website redesign methodology—taking an outdated legacy web presence and rebuilding its UX, speed, and mobile usability.',
    challenge:
      'Legacy B2B websites often suffer from broken mobile layouts, buried contact numbers, and outdated styling that undermines trust with enterprise partners.',
    objectives: [
      'Reorganise fragmented pages into an intuitive, logical navigation structure.',
      'Upgrade visual branding with modern typography and high-contrast readability.',
      'Make quote requests accessible within one click from any screen.',
    ],
    designDirection:
      'Industrial precision meets modern tech-agency clarity, using structured data cards and clear directional cues.',
    developmentApproach:
      'Full frontend rebuild replacing legacy table/float layouts with modern responsive CSS flexbox and grid architecture.',
    technologies: ['React', 'Vite', 'Modern UI/UX', 'Performance Optimization'],
  },
];