export type PageRoute = 'home' | 'services' | 'about' | 'contact';

export type ServiceCategory = 'all' | 'upholstery' | 'soft-furnishing' | 'auto-blinds';

export interface CleaningService {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  priceDisplay: string;
  priceType: 'fixed' | 'quote';
  ratePerUnit?: number;
  unitLabel?: string;
  unitPlaceholder: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  optionLabel: string;
  dryingTime: string;
  processHighlights: string[];
  calculatorVariants?: {
    id: string;
    label: string;
    rate: number;
    unit: string;
    defaultQty: number;
  }[];
}

export interface TrustHighlight {
  id: string;
  title: string;
  subtitle: string;
  icon: 'shield' | 'home' | 'wrench' | 'wallet';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'door' | 'gauge' | 'tag' | 'handshake' | 'grid';
  highlight?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  brandShort: 'SAINATH',
  brandSub: 'Cleaning Services',
  fullName: 'Sainath Cleaning Services',
  tagline: 'A Cleaner Home, A Happier You.',
  owner: 'Yuvraj Tomar',
  phoneDisplay: '+91 7284063945',
  phoneTel: 'tel:+917284063945',
  whatsappNumber: '917284063945',
  whatsappUrl: 'https://wa.me/917284063945',
  address: '50 Lala Bapa Nagar Society, Jivan Jyot Society, Ahmedabad – 382415, Gujarat, India.',
  city: 'Ahmedabad',
  website: 'sainathcleaningservices.com',
  hours: 'Monday – Sunday, 9:00 AM – 7:00 PM',
  heroImage: '/src/assets/images/hero_sofa_cleaning_1798467237401.jpg',
  heroAlt: 'Professional cleaners in navy uniforms cleaning a beige luxury sofa with an extraction machine in Ahmedabad',
};

export const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
];

export const CLEANING_SERVICES: CleaningService[] = [
  {
    id: 'sofa-cleaning',
    name: 'Sofa Cleaning',
    shortDesc: 'Deep extraction and stain removal for fabric and leatherette sofas at your home.',
    fullDesc: 'Multi-stage vacuuming, gentle upholstery shampooing, targeted spot treatment, and deep moisture extraction tailored for fabric, suede, and leatherette sofa sets.',
    priceDisplay: '₹200 / seat',
    priceType: 'fixed',
    ratePerUnit: 200,
    unitLabel: 'seat',
    unitPlaceholder: 'e.g. 5 seats',
    category: 'upholstery',
    categoryLabel: 'Upholstery',
    image: '/src/assets/images/service_sofa_cleaning_1798467238180.jpg',
    alt: 'Professional Sofa Cleaning Services in Ahmedabad',
    optionLabel: 'Sofa Cleaning (₹200/seat)',
    dryingTime: '3 – 5 hours',
    processHighlights: [
      'Dry HEPA vacuuming to pull embedded dust and pet hair',
      'Fabric-safe foam conditioning and soft brushing',
      'Targeted spot treatment for food, tea, and everyday stains',
      'High-suction wet extraction for quick drying',
    ],
    calculatorVariants: [
      { id: 'sofa-seat', label: 'Standard Sofa Seat', rate: 200, unit: 'seats', defaultQty: 5 },
    ],
  },
  {
    id: 'chair-cleaning',
    name: 'Chair Cleaning',
    shortDesc: 'Thorough upholstery sanitization for dining chairs, study chairs, and accent seating.',
    fullDesc: 'Restore upholstered dining, office, and accent chairs with careful fabric brushing, stain lifting, and hygienic extraction without soaking wooden or metal frames.',
    priceDisplay: '₹100 / chair',
    priceType: 'fixed',
    ratePerUnit: 100,
    unitLabel: 'chair',
    unitPlaceholder: 'e.g. 6 dining chairs',
    category: 'upholstery',
    categoryLabel: 'Upholstery',
    image: '/src/assets/images/service_chair_cleaning_1798467238691.jpg',
    alt: 'Chair Cleaning Services in Ahmedabad',
    optionLabel: 'Chair Cleaning (₹100/chair)',
    dryingTime: '2 – 4 hours',
    processHighlights: [
      'Frame-safe dusting and seam crevice vacuuming',
      'Gentle foam agitation for seat pads and backrests',
      'Deep extraction to remove odors and spills',
      'Quick touch-dry wipe on arms and legs',
    ],
    calculatorVariants: [
      { id: 'chair-unit', label: 'Upholstered Chair', rate: 100, unit: 'chairs', defaultQty: 6 },
    ],
  },
  {
    id: 'mattress-cleaning',
    name: 'Mattress Cleaning',
    shortDesc: 'Dust-mite extraction and hygienic deep cleaning for a fresher, healthier sleep surface.',
    fullDesc: 'Deep sanitization for single, queen, and king mattresses designed to lift fine allergens, dust mites, sweat marks, and trapped odors directly in your bedroom.',
    priceDisplay: '4×4: ₹500 | 6×6: ₹750',
    priceType: 'fixed',
    ratePerUnit: 750,
    unitLabel: 'mattress',
    unitPlaceholder: 'e.g. 1 king (6×6) mattress',
    category: 'soft-furnishing',
    categoryLabel: 'Soft Furnishing',
    image: '/src/assets/images/service_mattress_cleaning_1798467238593.jpg',
    alt: 'Mattress Cleaning Services in Ahmedabad',
    optionLabel: 'Mattress Cleaning (₹500 / ₹750)',
    dryingTime: '3 – 5 hours',
    processHighlights: [
      'High-suction dry extraction across top, sides, and piping',
      'Targeted deodorizing and gentle stain treatment',
      'Low-moisture foam sanitization safe for family beds',
      'Thorough extraction so mattresses air-dry comfortably',
    ],
    calculatorVariants: [
      { id: 'mattress-4x4', label: 'Single / 4×4 ft Mattress', rate: 500, unit: 'mattresses', defaultQty: 1 },
      { id: 'mattress-6x6', label: 'Double / 6×6 ft Mattress', rate: 750, unit: 'mattresses', defaultQty: 1 },
    ],
  },
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    shortDesc: 'Deep-pile dirt extraction and spot treatment for living room rugs and wall-to-wall carpets.',
    fullDesc: 'Revive flattened carpet pile and lift grit tracked inside living rooms and hallways using commercial extraction wands calibrated for area rugs and wall-to-wall carpeting.',
    priceDisplay: '₹15 / sq. ft.',
    priceType: 'fixed',
    ratePerUnit: 15,
    unitLabel: 'sq. ft.',
    unitPlaceholder: 'e.g. 120 sq. ft. rug',
    category: 'soft-furnishing',
    categoryLabel: 'Soft Furnishing',
    image: '/src/assets/images/service_carpet_cleaning_1798467239380.jpg',
    alt: 'Carpet Cleaning Services in Ahmedabad',
    optionLabel: 'Carpet Cleaning (₹15/sq. ft.)',
    dryingTime: '4 – 6 hours',
    processHighlights: [
      'Pre-vacuuming to release dry sand and deep-pile grit',
      'Color-safe shampoo application across high-traffic zones',
      'Spot attention for spilled beverages and footprints',
      'Powerful rinse extraction to restore natural softness',
    ],
    calculatorVariants: [
      { id: 'carpet-sqft', label: 'Carpet / Area Rug Area', rate: 15, unit: 'sq. ft.', defaultQty: 100 },
    ],
  },
  {
    id: 'curtain-cleaning',
    name: 'Curtain Cleaning',
    shortDesc: 'Gentle dust and allergen removal for hanging drapes without fabric shrinkage.',
    fullDesc: 'Keep tall window drapes fresh right where they hang—no unmounting, folding, or dry-cleaning delays. Gentle suction and fabric-safe refresh preserve pleats and sheen.',
    priceDisplay: '₹50 / clip',
    priceType: 'fixed',
    ratePerUnit: 50,
    unitLabel: 'clip',
    unitPlaceholder: 'e.g. 16 clips',
    category: 'soft-furnishing',
    categoryLabel: 'Soft Furnishing',
    image: '/src/assets/images/service_curtain_cleaning_1798467239035.jpg',
    alt: 'Curtain Cleaning Services in Ahmedabad',
    optionLabel: 'Curtain Cleaning (₹50/clip)',
    dryingTime: '1 – 2 hours',
    processHighlights: [
      'On-rod cleaning without taking heavy drapes down',
      'Fine dust extraction along pleats, hems, and pelmets',
      'Gentle fabric refresh to lift city dust and odors',
      'Zero shrinkage or harsh chemical residue',
    ],
    calculatorVariants: [
      { id: 'curtain-clip', label: 'Hanging Curtain Clip', rate: 50, unit: 'clips', defaultQty: 12 },
    ],
  },
  {
    id: 'car-interior-cleaning',
    name: 'Car Interior Cleaning',
    shortDesc: 'Detailed seat, floor mat, roof lining, and cabin vacuuming right at your parking spot.',
    fullDesc: 'Doorstep interior detailing for hatchbacks, sedans, and SUVs. We deep-clean fabric or leatherette seats, carpets, floor mats, dashboard trims, and door panels right where you park.',
    priceDisplay: 'Get a Quote',
    priceType: 'quote',
    unitPlaceholder: 'e.g. 5-seater SUV / Sedan',
    category: 'auto-blinds',
    categoryLabel: 'Auto & Blinds',
    image: '/src/assets/images/service_car_interior_1798468160309.jpg',
    alt: 'Car Interior Cleaning Services in Ahmedabad',
    optionLabel: 'Car Interior Cleaning (Quote)',
    dryingTime: '3 – 4 hours',
    processHighlights: [
      'Complete cabin, seat crevice, and boot vacuuming',
      'Foam cleaning and extraction for seats and carpets',
      'Careful wipe-down of dashboard, console, and door cards',
      'Roof lining spot refresh with low-moisture tools',
    ],
  },
  {
    id: 'roman-blind-cleaning',
    name: 'Roman Blind Cleaning',
    shortDesc: 'Careful fold-by-fold cleaning to keep pleated fabric Roman blinds crisp and spotless.',
    fullDesc: 'Gentle, structured cleaning for pleated Roman window blinds in homes and workspaces—removing accumulated dust along folds and cords while maintaining crisp drape lines.',
    priceDisplay: 'Get a Quote',
    priceType: 'quote',
    unitPlaceholder: 'e.g. 3 Roman blinds (size)',
    category: 'auto-blinds',
    categoryLabel: 'Auto & Blinds',
    image: '/src/assets/images/service_roman_blind_1798468161725.jpg',
    alt: 'Roman Blind Cleaning Services in Ahmedabad',
    optionLabel: 'Roman Blind Cleaning (Quote)',
    dryingTime: '1 – 2 hours',
    processHighlights: [
      'Fold-by-fold soft brushing and gentle dust extraction',
      'Safe handling around backing rods and pull mechanisms',
      'Spot attention for light marks along lower folds',
      'Crisp alignment check upon completion',
    ],
  },
  {
    id: 'roller-blind-cleaning',
    name: 'Roller Blind Cleaning',
    shortDesc: 'Precision surface cleaning for sunscreen and blackout roller blinds in homes and offices.',
    fullDesc: 'Streak-free surface dusting and safe wipe-cleaning for residential and office sunscreen or blackout roller blinds, keeping window treatments bright and smooth-rolling.',
    priceDisplay: 'Get a Quote',
    priceType: 'quote',
    unitPlaceholder: 'e.g. 4 roller blinds',
    category: 'auto-blinds',
    categoryLabel: 'Auto & Blinds',
    image: '/src/assets/images/service_roller_blind_1798468159802.jpg',
    alt: 'Roller Blind Cleaning Services in Ahmedabad',
    optionLabel: 'Roller Blind Cleaning (Quote)',
    dryingTime: '1 hour',
    processHighlights: [
      'Soft-surface dust removal for both front and back faces',
      'Safe care for PVC, sunscreen mesh, and blackout coatings',
      'Bracket and bottom-rail wipe-down',
      'No warping, creasing, or moisture pooling',
    ],
  },
];

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    id: 'professional',
    title: 'Professional Cleaning Solutions',
    subtitle: 'Quality-focused upholstery & home care',
    icon: 'shield',
  },
  {
    id: 'convenience',
    title: 'Home Service Convenience',
    subtitle: 'On-site doorstep visits across Ahmedabad',
    icon: 'home',
  },
  {
    id: 'equipment',
    title: 'Modern Cleaning Equipment',
    subtitle: 'Deep extraction & fabric-safe tools',
    icon: 'wrench',
  },
  {
    id: 'pricing',
    title: 'Transparent Pricing',
    subtitle: 'Clear per-unit rates with no surprises',
    icon: 'wallet',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'solutions',
    title: 'Professional Cleaning Solutions',
    description: 'Methodical cleaning tailored to delicate upholstery, mattresses, carpets, and window blinds.',
    icon: 'sparkles',
  },
  {
    id: 'doorstep',
    title: 'Home Service Convenience',
    description: 'No need to transport heavy furniture or carpets—we bring everything to your doorstep.',
    icon: 'door',
  },
  {
    id: 'modern',
    title: 'Modern Equipment',
    description: 'Commercial-grade extraction machines remove deep-seated dust, allergens, and moisture.',
    icon: 'gauge',
  },
  {
    id: 'transparent',
    title: 'Transparent Pricing',
    description: 'Clear per-seat, per-chair, and per-sq.-ft. rates published upfront with no hidden charges.',
    icon: 'tag',
    highlight: true,
  },
  {
    id: 'customer',
    title: 'Customer-Focused Service',
    description: 'Direct WhatsApp coordination and respectful care inside your home from arrival to completion.',
    icon: 'handshake',
  },
  {
    id: 'multiple',
    title: 'Multiple Cleaning Services',
    description: 'One trusted team for sofas, chairs, mattresses, carpets, curtains, car interiors, and blinds.',
    icon: 'grid',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-to-book',
    question: 'How do I book a cleaning service in Ahmedabad?',
    answer:
      'Click any "Book Now" button on our website, enter your service details and preferred slot, and click "Continue to WhatsApp". Our team will confirm your appointment directly on WhatsApp.',
  },
  {
    id: 'equipment',
    question: 'Do I need to provide any cleaning equipment or chemicals?',
    answer:
      'No. Our team brings all required professional extraction machines and cleaning solutions to your home. We only need access to a standard power socket and water.',
  },
  {
    id: 'drying',
    question: 'How long does a sofa or mattress take to dry after cleaning?',
    answer:
      'Our extraction machines remove most moisture during cleaning, so sofas and mattresses typically dry within 3 to 5 hours with normal fan or room ventilation.',
  },
  {
    id: 'pricing',
    question: 'Are the listed prices final?',
    answer:
      'Yes. Sofa cleaning is ₹200 per seat, chair cleaning is ₹100 per chair, mattress cleaning is ₹500 (4×4) or ₹750 (6×6), carpet cleaning is ₹15 per sq. ft., and curtain cleaning is ₹50 per clip. Car interior and blind cleaning are quoted based on vehicle or blind size.',
  },
];

export const AHMEDABAD_AREAS = [
  'Bapunagar',
  'Nikol',
  'Odhav',
  'Vastral',
  'Naroda',
  'Maninagar',
  'Navrangpura',
  'Satellite',
  'Prahlad Nagar',
  'Bodakdev',
  'Thaltej',
  'Gota',
  'Chandkheda',
  'Motera',
  'SG Highway',
  'Jivan Jyot & Nearby',
];

export function buildWhatsAppBookingUrl(details: {
  name: string;
  phone: string;
  service: string;
  qty: string;
  address: string;
  date: string;
  time: string;
  notes?: string;
}): { url: string; message: string } {
  const message = [
    'Hello Sainath Cleaning Services, I would like to request a cleaning booking:',
    `Name: ${details.name}`,
    `Mobile: ${details.phone}`,
    `Service: ${details.service}`,
    `Quantity / Size: ${details.qty}`,
    `Address: ${details.address}`,
    `Preferred Date: ${details.date}`,
    `Preferred Time: ${details.time}`,
    details.notes ? `Instructions: ${details.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return {
    url: `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`,
    message,
  };
}
