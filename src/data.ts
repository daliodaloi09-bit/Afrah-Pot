import { Project, TimelineEvent, Skill, Testimonial, ProcessStep } from './types';

export const portfolioProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'The Aura Abaya Collection',
    category: 'Abaya Collections',
    description: 'A contemporary restyling of traditional abayas featuring sweeping fluid silhouettes, integrated champagne gold details, and premium Japanese crepe.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=850&q=85',
    details: [
      'Engineered with premium lightweight moisture-wicking crepe for Dubai and GCC climate comfort.',
      'Serrated fine gold thread piping hand-stitched on collars and dynamic kimono sleeves.',
      'Innovative inner-snap button layouts for versatile wear styles (open and closed abaya options).'
    ],
    year: '2025'
  },
  {
    id: 'proj-2',
    title: 'Serene Linen Modestwear Suite',
    category: 'Luxury Modestwear',
    description: 'Minimalist high-fashion modest matching sets designed for the cosmopolitan woman. High-contrast layering of warm ivories and luxurious drapes.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=850&q=85',
    details: [
      'Tailored from 100% sustainable organic flax linen with sand-washed finishes.',
      'Loose-fit trousers paired with double-breasted extra-long dusters.',
      'Neutral earth-toned palette maximizing breathability and sophisticated daytime elegance.'
    ],
    year: '2024'
  },
  {
    id: 'proj-3',
    title: 'Imperial Twilight Couture',
    category: 'Couture Designs',
    description: 'Bespoke custom evening modesty wear featuring structural bodice support, handcrafted beadwork, and heavy satin train attachments.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=850&q=85',
    details: [
      'Over 120 hours of hand-embroidery featuring gold champagne bugle beads and Swarovski crystals.',
      'Structured modest necklines with integrated micro-mesh details and interior corsetry.',
      'Premier silk-satin backing sourced from historic Italian silk houses.'
    ],
    year: '2023'
  },
  {
    id: 'proj-4',
    title: 'Gulf Sovereign Production Blueprint',
    category: 'Production Projects',
    description: 'End-to-end production management workflow overhaul for a premium boutique. Scaling collection output by 40% while preserving zero-defect standards.',
    image: 'https://images.unsplash.com/photo-1485125639709-a60c6a4002e0?auto=format&fit=crop&w=850&q=85',
    details: [
      'Designed and coded exhaustive visual Tech Packs reducing studio-to-factory rework loops to null.',
      'Pioneered laser cutter nested layouts, reducing sheer fabric waste by 18%.',
      'Established dual-tier Quality Control benchmarks at stitching and finishing cycles.'
    ],
    year: '2024'
  },
  {
    id: 'proj-5',
    title: 'The Modern Silk-Crepe Abaya Edit',
    category: 'Abaya Collections',
    description: 'An elegant resort wear edit focusing on cascading asymmetric hemlines and subtle gold embellishments.',
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=850&q=85',
    details: [
      'Asymmetric draping mimicking waves of sand, generating graceful motion on the move.',
      'Luxurious silk-satin blended crepe providing unparalleled natural sheen & structure.',
      'Sleek concealed pockets engineered within hidden side drapery.'
    ],
    year: '2024'
  },
  {
    id: 'proj-6',
    title: 'Textile Innovation & Trend Study',
    category: 'Fashion Development',
    description: 'Research, material sourcing, and prototype modeling of eco-conscious tencel blends optimized for luxury modest drape structures.',
    image: 'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=850&q=85',
    details: [
      'Curated an extensive digital and material library of 45 sustainable high-yarn-count textiles.',
      'Conducted stress-testing relative to sweat, ambient heat, and dry-clean degradation cycles.',
      'Synthesized trend reports for Middle Eastern luxury cohorts, accurately mapping gold/earth gradient shifts.'
    ],
    year: '2023'
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'time-1',
    title: 'Production Manager & Fashion Designer',
    institution: 'Creative Boutique UAE',
    location: 'Dubai, UAE',
    period: '2024 - Present',
    description: [
      'Orchestrating end-to-end product lifecycles for high-end modestwear and abaya lines across the GCC target market.',
      'Crafting highly detailed tech packs, negotiating with bulk mills, and directing in-house sample ateliers.',
      'Achieved a 40% increase in manufacturing efficiency while securing 0% defect margins across multiple seasonal launches.'
    ]
  },
  {
    id: 'time-2',
    title: 'Fashion Instructor & Creative Mentor',
    institution: 'Design Institute & Industry Mentorship',
    location: 'UAE / GCC',
    period: '2022 - 2023',
    description: [
      'Instructed advanced cohorts in professional fashion design, pattern engineering, and luxury drape structures.',
      'Mentored emerging designers on collection commercialization, garment construction, and sourcing ethics.',
      'Curated public fashion exhibitions demonstrating modern modestwear styling principles.'
    ]
  },
  {
    id: 'time-3',
    title: 'Custom Fashion Designer & Couture Consultant',
    institution: 'Afrah Mohamed Couture Atelier',
    location: 'Egypt',
    period: '2020 - 2022',
    description: [
      'Handcrafted premium evening wear and bespoke custom modern bridal garments for VIP clientele.',
      'Expertly managed fabric sourcing, hand embellishments, custom fitting cycles, and intricate tailoring.',
      'Enhanced local brand reputation by mixing traditional silhouettes with modern minimalistic lines.'
    ]
  },
  {
    id: 'time-4',
    title: 'Abaya Fashion Designer',
    institution: 'Sweetlady Dubai',
    location: 'Dubai, UAE',
    period: '2017 - 2019',
    description: [
      'Designed bestselling ready-to-wear abaya lines which scaled across luxury retail channels in UAE and KSA.',
      'Collaborated closely with marketing teams to forecast Middle Eastern luxury trends and manage photoshoots.',
      'Created refined digital patterns and spec-sheets that optimized sample-making processes.'
    ]
  },
  {
    id: 'time-5',
    title: 'Fashion Assistant Teacher',
    institution: 'Higher Fashion & Design Academics',
    location: 'Riyadh, KSA',
    period: '2016 - 2017',
    description: [
      'Co-led academic lectures covering textile physics, fashion history, and foundational pattern making.',
      'Assisted students with industrial sewing machinery, sizing algorithms, and portfolio creation.',
      'Organized local university-wide runway shows displaying young Saudi fashion innovation.'
    ]
  }
];

export const skillSet: Skill[] = [
  // Design
  { name: 'Fashion Illustration & CAD', level: 95, category: 'Design' },
  { name: 'Abaya & Modestwear Design', level: 98, category: 'Design' },
  { name: 'Couture Hand Embellishments', level: 90, category: 'Design' },
  { name: 'Trend Forecasting', level: 92, category: 'Design' },
  // Technical
  { name: 'Tech Pack Creation & Drafting', level: 96, category: 'Technical' },
  { name: 'Draping & Pattern Making', level: 94, category: 'Technical' },
  { name: 'Garment Construction & Sewing', level: 92, category: 'Technical' },
  { name: 'Textile Sourcing & Physics', level: 88, category: 'Technical' },
  // Management
  { name: 'Atelier & Production Planning', level: 96, category: 'Management' },
  { name: 'Quality Control Standards', level: 95, category: 'Management' },
  { name: 'Vendor & Supply Chain Relations', level: 90, category: 'Management' }
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Research & Moodboard',
    description: 'Analyzing global and regional GCC trend shifts, sourcing initial textile swatches, and mapping out the cohesive aesthetic narrative.',
    iconName: 'Search'
  },
  {
    step: '02',
    title: 'Creative Sketching',
    description: 'Transforming theoretical ideas into digital custom silhouettes, balancing elegant proportions with modest drapery contours.',
    iconName: 'PenTool'
  },
  {
    step: '03',
    title: 'Pattern & Tech Pack',
    description: 'Translating concepts into technical reality. Drawing up highly specific measurement matrices, CAD specifications, and stitch guidelines.',
    iconName: 'FileText'
  },
  {
    step: '04',
    title: 'Sampling & Fitting',
    description: 'Stitching primary samples on muslin, conducting luxury fitting sessions, and iterating physical adjustments in drapery and fluid weight.',
    iconName: 'Layers'
  },
  {
    step: '05',
    title: 'Production Oversight',
    description: 'Supervising high-end tailored assembly, optimizing cutter Nesting, managing skilled seamstresses, and applying strict zero-defect parameters.',
    iconName: 'Settings'
  },
  {
    step: '06',
    title: 'Final Haute Creation',
    description: 'The ultimate presentation. Hand-finishing, gold-tagging, editorial photo staging, and preparing the immaculate runway or retail release.',
    iconName: 'ShieldCheck'
  }
];

export const clientReviews: Testimonial[] = [
  {
    id: 'test-1',
    quote: "Afrah Mohamed Abdella brings a rare intersection of high-concept elegant hand-illustration and rigid industrial production knowledge. Her abaya collections for Sweetlady were design triumphs that translated seamlessly to retail peaks.",
    author: "Lina Al Maktoum",
    role: "Brand Director",
    company: "Sweetlady Dubai"
  },
  {
    id: 'test-2',
    quote: "Her meticulous dedication to drafting spotless Tech Packs saved our production team hundreds of hours in re-sampling. A professional production manager who lives, breathes, and executes structural luxury modestwear.",
    author: "Tariq Ibrahim",
    role: "General Manager",
    company: "Creative Boutique UAE"
  },
  {
    id: 'test-3',
    quote: "Afrah doesn't just sketch designs; she models the exact drape of heavy materials, ensuring the wear experience feels rich and authentic. Her understanding of sustainable textile physics is highly impressive.",
    author: "Dr. Amira Farouk",
    role: "Department Chair",
    company: "Fashion and Art Academic Councils"
  }
];
