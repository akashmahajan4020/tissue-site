/**
 * Centralized Product Catalogue for Relax.
 *
 * Structured around the 6 core tissue paper SKUs (2 sheet sizes x 3 softness
 * grades, 60 pulls per pack). Specs not confirmed in production remain clearly
 * marked as editable placeholders until verified for quotation.
 */

export interface ProductSpec {
  label: string;
  value: string;
}

export type SheetSize = '27 CM × 27 CM' | '27 CM × 30 CM';
export type SoftnessGrade = 'Regular' | 'Soft' | 'Extra Soft';

export interface ProductItem {
  id: string;
  slug: string;
  shortLabel: string;
  name: string;
  subtitle: string;
  size: SheetSize;
  pulls: string;
  grade: SoftnessGrade;
  featuredBadge?: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  specifications: ProductSpec[];
  applications: string[];
  customizable: boolean;
}

export const products: ProductItem[] = [
  {
    id: 'regular-27x27',
    slug: 'regular-tissue-paper-27x27',
    shortLabel: 'Regular 27 CM × 27 CM',
    name: 'Regular Tissue Paper',
    subtitle: '60 Pulls per Pack',
    size: '27 CM × 27 CM',
    pulls: '60 Pulls',
    grade: 'Regular',
    shortDescription:
      'Reliable and practical tissue paper suitable for everyday use. Balanced absorbency and strength for daily household and quick commercial usage.',
    fullDescription:
      'Relax Regular Tissue Paper (27 CM × 27 CM, 60 Pulls) offers dependable everyday performance for dining tables, cafés, offices, and wholesale retail packs. Balanced for clean absorption and practical dispensing, it supports consistent day-to-day replenishment.',
    highlights: [
      'High absorbency & liquid retention',
      'Lint-free texture for clean wipes',
      'Hygienic single pull dispensing',
    ],
    image: '/images/cat-table-tissue.jpg',
    imageAlt: 'Folded white regular 27 × 27 cm tissue paper stacked beside a matte ceramic holder on warm linen',
    specifications: [
      { label: 'Product Grade', value: 'Regular' },
      { label: 'Sheet Size', value: '27 CM × 27 CM' },
      { label: 'Pulls per Pack', value: '60 Pulls' },
      { label: 'Ply / GSM', value: 'Configurable (confirm SKU details during quotation)' },
      { label: 'Packaging', value: 'Standard pack or custom private-label sleeve' },
      { label: 'MOQ / Lead Time', value: 'Confirmed during quotation' },
    ],
    applications: ['Restaurants and Cafés', 'Wholesale Distributors', 'Offices and Corporate Buyers', 'Retailers and Supermarkets'],
    customizable: true,
  },
  {
    id: 'soft-27x27',
    slug: 'soft-tissue-paper-27x27',
    shortLabel: 'Soft 27 CM × 27 CM',
    name: 'Soft Tissue Paper',
    subtitle: '60 Pulls per Pack',
    size: '27 CM × 27 CM',
    pulls: '60 Pulls',
    grade: 'Soft',
    featuredBadge: 'Popular Choice',
    shortDescription:
      'Soft and comfortable tissue paper designed for a pleasant everyday experience. Extra gentle on skin with refined micro-embossed softness.',
    fullDescription:
      'Relax Soft Tissue Paper (27 CM × 27 CM, 60 Pulls) blends delicate tactile softness with everyday durability. Well-suited for restaurants, guest suites, offices, and retail shelves seeking a gentle, cleanly finished tissue pack.',
    highlights: [
      'Silky smooth texture for everyday skin care',
      'Micro-embossed layer finish',
      'Gentle, clean, unperfumed sheets',
    ],
    image: '/images/cat-facial-tissue.jpg',
    imageAlt: 'Soft white 27 × 27 cm facial tissue sheet emerging cleanly from a matte warm ivory box',
    specifications: [
      { label: 'Product Grade', value: 'Soft' },
      { label: 'Sheet Size', value: '27 CM × 27 CM' },
      { label: 'Pulls per Pack', value: '60 Pulls' },
      { label: 'Ply / GSM', value: 'Configurable (confirm SKU details during quotation)' },
      { label: 'Texture', value: 'Micro-embossed soft finish' },
      { label: 'MOQ / Lead Time', value: 'Confirmed during quotation' },
    ],
    applications: ['Hotels and Resorts', 'Restaurants and Cafés', 'Offices and Corporate Buyers', 'Retailers and Supermarkets'],
    customizable: true,
  },
  {
    id: 'extra-soft-27x27',
    slug: 'extra-soft-tissue-paper-27x27',
    shortLabel: 'Extra Soft 27 CM × 27 CM',
    name: 'Extra Soft Tissue Paper',
    subtitle: '60 Pulls per Pack',
    size: '27 CM × 27 CM',
    pulls: '60 Pulls',
    grade: 'Extra Soft',
    shortDescription:
      'A softer and more comfortable tissue option for customers who prefer elevated comfort. Plush feel suited for hospitality and premium spaces.',
    fullDescription:
      'Relax Extra Soft Tissue Paper (27 CM × 27 CM, 60 Pulls) is tailored for boutique hotels, fine dining venues, executive suites, and discerning buyers looking for a noticeably cushioned, gentle sheet feel without artificial fragrance.',
    highlights: [
      'Plush extra-cushion softness',
      'Fragrance-free clean white finish',
      'Gentle velvet-like touch',
    ],
    image: '/images/cat-paper-napkins.jpg',
    imageAlt: 'Crisp stacked white extra-soft 27 × 27 cm embossed tissue paper on a pale stone plinth',
    specifications: [
      { label: 'Product Grade', value: 'Extra Soft' },
      { label: 'Sheet Size', value: '27 CM × 27 CM' },
      { label: 'Pulls per Pack', value: '60 Pulls' },
      { label: 'Ply / GSM', value: 'Multi-ply cushioned option (confirm SKU specs)' },
      { label: 'Fragrance', value: 'Unscented' },
      { label: 'MOQ / Lead Time', value: 'Confirmed during quotation' },
    ],
    applications: ['Hotels and Resorts', 'Fine Dining & Cafés', 'Executive Offices', 'Private-Label Retail'],
    customizable: true,
  },
  {
    id: 'regular-27x30',
    slug: 'regular-tissue-paper-27x30',
    shortLabel: 'Regular 27 CM × 30 CM',
    name: 'Regular Tissue Paper',
    subtitle: '60 Pulls per Pack',
    size: '27 CM × 30 CM',
    pulls: '60 Pulls',
    grade: 'Regular',
    shortDescription:
      'Extended-format everyday tissue paper offering practical coverage and reliable absorbency for dining, hospitality, and commercial use.',
    fullDescription:
      'Relax Regular Tissue Paper in the wider 27 CM × 30 CM format (60 Pulls) delivers generous sheet coverage with balanced absorbency and tear resistance. Ideal for food service counters, catering teams, offices, and high-turnover wholesale accounts.',
    highlights: [
      'High absorbency & liquid retention',
      'Lint-free texture for clean wipes',
      'Hygienic single pull dispensing',
    ],
    image: '/images/cat-mfold-cfold.jpg',
    imageAlt: 'Neatly aligned white folded 27 × 30 cm regular tissue paper stacks on soft stone',
    specifications: [
      { label: 'Product Grade', value: 'Regular' },
      { label: 'Sheet Size', value: '27 CM × 30 CM' },
      { label: 'Pulls per Pack', value: '60 Pulls' },
      { label: 'Ply / GSM', value: 'Configurable (confirm SKU details during quotation)' },
      { label: 'Packaging', value: 'Standard pack or custom private-label sleeve' },
      { label: 'MOQ / Lead Time', value: 'Confirmed during quotation' },
    ],
    applications: ['Restaurants and Cafés', 'Event & Institutional Catering', 'Wholesale Distributors', 'Offices and Corporate Buyers'],
    customizable: true,
  },
  {
    id: 'soft-27x30',
    slug: 'soft-tissue-paper-27x30',
    shortLabel: 'Soft 27 CM × 30 CM',
    name: 'Soft Tissue Paper',
    subtitle: '60 Pulls per Pack',
    size: '27 CM × 30 CM',
    pulls: '60 Pulls',
    grade: 'Soft',
    featuredBadge: 'Popular Choice',
    shortDescription:
      'Generously sized soft tissue paper crafted for comfortable everyday dining and guest care, featuring a gentle micro-embossed texture.',
    fullDescription:
      'Relax Soft Tissue Paper (27 CM × 30 CM, 60 Pulls) combines an extended sheet dimension with soft micro-embossed finishing. A favorite format for restaurants, hotels, conference spaces, and modern retail distribution.',
    highlights: [
      'Silky smooth texture for everyday skin care',
      'Micro-embossed layer finish',
      'Gentle, clean, unperfumed sheets',
    ],
    image: '/images/cat-popup-box.jpg',
    imageAlt: 'Two minimalist unbranded warm ivory and white pop-up tissue boxes representing the 27 × 30 cm soft series',
    specifications: [
      { label: 'Product Grade', value: 'Soft' },
      { label: 'Sheet Size', value: '27 CM × 30 CM' },
      { label: 'Pulls per Pack', value: '60 Pulls' },
      { label: 'Ply / GSM', value: 'Configurable (confirm SKU details during quotation)' },
      { label: 'Texture', value: 'Micro-embossed soft finish' },
      { label: 'MOQ / Lead Time', value: 'Confirmed during quotation' },
    ],
    applications: ['Hotels and Resorts', 'Restaurants and Cafés', 'Retailers and Supermarkets', 'Offices and Corporate Buyers'],
    customizable: true,
  },
  {
    id: 'extra-soft-27x30',
    slug: 'extra-soft-tissue-paper-27x30',
    shortLabel: 'Extra Soft 27 CM × 30 CM',
    name: 'Extra Soft Tissue Paper',
    subtitle: '60 Pulls per Pack',
    size: '27 CM × 30 CM',
    pulls: '60 Pulls',
    grade: 'Extra Soft',
    shortDescription:
      'Our largest and most cushioned tissue paper option designed for premium hospitality tables, guest lounges, and custom-branded packs.',
    fullDescription:
      'Relax Extra Soft Tissue Paper (27 CM × 30 CM, 60 Pulls) pairs generous dimensions with plush extra-cushion softness. Built for premium hospitality, boutique cafés, executive boardrooms, and private-label collections seeking refined presentation.',
    highlights: [
      'Plush extra-cushion softness',
      'Fragrance-free clean white finish',
      'Gentle velvet-like touch',
    ],
    image: '/images/cat-custom-branded.jpg',
    imageAlt: 'Curated unbranded ivory box, white cube box, and sage-banded 27 × 30 cm extra-soft tissue packs on travertine',
    specifications: [
      { label: 'Product Grade', value: 'Extra Soft' },
      { label: 'Sheet Size', value: '27 CM × 30 CM' },
      { label: 'Pulls per Pack', value: '60 Pulls' },
      { label: 'Ply / GSM', value: 'Multi-ply cushioned option (confirm SKU specs)' },
      { label: 'Fragrance', value: 'Unscented' },
      { label: 'MOQ / Lead Time', value: 'Confirmed during quotation' },
    ],
    applications: ['Hotels and Resorts', 'Fine Dining & Cafés', 'Corporate Lounges', 'Private-Label Brands'],
    customizable: true,
  },
];

export const productFilters = [
  'All',
  '27 CM × 27 CM',
  '27 CM × 30 CM',
  'Regular',
  'Soft',
  'Extra Soft',
] as const;

export type ProductFilter = (typeof productFilters)[number];

export function filterProducts(filter: ProductFilter): ProductItem[] {
  if (filter === 'All') return products;
  if (filter === '27 CM × 27 CM' || filter === '27 CM × 30 CM') {
    return products.filter((item) => item.size === filter);
  }
  return products.filter((item) => item.grade === filter);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return products.find((item) => item.slug === slug);
}

export function formatProductOption(item: ProductItem): string {
  return `${item.grade} Tissue Paper — ${item.size} (${item.pulls})`;
}
