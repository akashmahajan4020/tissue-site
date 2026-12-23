/**
 * Structured editorial content for Relax.
 * All operational details are framed honestly without inventing unverified
 * certifications, factory counts, export claims, or fake testimonials.
 */

export interface PillarItem {
  id: string;
  icon: 'shield-check' | 'package-check' | 'sliders' | 'headphones';
  title: string;
  description: string;
}

export const whyChooseUsItems: PillarItem[] = [
  {
    id: 'quality-focused',
    icon: 'shield-check',
    title: 'Quality-Focused Products',
    description:
      'Attention to paper softness, fold consistency, and clean presentation across every product line we supply.',
  },
  {
    id: 'reliable-supply',
    icon: 'package-check',
    title: 'Reliable Bulk Supply',
    description:
      'Structured order planning and carton packing designed to support ongoing wholesale and commercial replenishment.',
  },
  {
    id: 'flexible-options',
    icon: 'sliders',
    title: 'Flexible Product Options',
    description:
      'Discuss sheet formats, ply preferences, pack counts, and packaging configurations matched to your use case.',
  },
  {
    id: 'business-support',
    icon: 'headphones',
    title: 'Business-Focused Support',
    description:
      'Clear communication from initial quotation and specification review through order coordination and dispatch.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const manufacturingSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Raw Material Selection',
    description:
      'Selection of suitable tissue parent paper grades aligned with the softness, absorbency, and strength needs of the target product.',
  },
  {
    number: '02',
    title: 'Paper Processing and Converting',
    description:
      'Controlled unwinding, optional embossing, and slitting prepare parent rolls for clean, uniform finished dimensions.',
  },
  {
    number: '03',
    title: 'Cutting, Folding, and Finishing',
    description:
      'Sheets and rolls are cut, perforated, or interfolded according to category formats such as facial, M-fold, napkin, or jumbo roll.',
  },
  {
    number: '04',
    title: 'Quality Inspection',
    description:
      'Batch visual and dimensional checks review fold alignment, count consistency, perforation cleanliness, and overall appearance.',
  },
  {
    number: '05',
    title: 'Hygienic Packaging',
    description:
      'Finished items are enclosed in protective boxes, wraps, or sleeves and packed cleanly into master shipping cartons.',
  },
  {
    number: '06',
    title: 'Dispatch and Distribution',
    description:
      'Prepared orders are staged and coordinated for collection or regional delivery based on agreed dispatch schedules.',
  },
];

export interface IndustryItem {
  id: string;
  icon: 'building' | 'utensils' | 'shopping-bag' | 'truck' | 'briefcase' | 'heart-pulse' | 'landmark';
  title: string;
  description: string;
}

export const industriesServed: IndustryItem[] = [
  {
    id: 'hotels',
    icon: 'building',
    title: 'Hotels and Resorts',
    description:
      'Guest-room facial boxes, cube tissues, dining napkins, and washroom rolls suited for refined hospitality environments.',
  },
  {
    id: 'restaurants',
    icon: 'utensils',
    title: 'Restaurants and Cafés',
    description:
      'Everyday paper napkins, tabletop tissues, and kitchen towel rolls prepared for dining rooms and prep spaces.',
  },
  {
    id: 'retailers',
    icon: 'shopping-bag',
    title: 'Retailers and Supermarkets',
    description:
      'Cleanly packaged tissue lines and private-label options designed for orderly shelf presentation and multipack sales.',
  },
  {
    id: 'distributors',
    icon: 'truck',
    title: 'Wholesale Distributors',
    description:
      'Consistent carton formats and bulk order coordination tailored for regional resellers and supply partners.',
  },
  {
    id: 'offices',
    icon: 'briefcase',
    title: 'Offices and Corporate Buyers',
    description:
      'Dispenser-ready M-fold towels, toilet rolls, pantry kitchen rolls, and desk facial tissues for workplaces.',
  },
  {
    id: 'healthcare',
    icon: 'heart-pulse',
    title: 'Hospitals and Healthcare Facilities',
    description:
      'Practical facial tissues, center-pull rolls, and interfolded towels for suitable administrative and washroom areas.',
  },
  {
    id: 'institutional',
    icon: 'landmark',
    title: 'Other Institutional Buyers',
    description:
      'Educational campuses, event venues, and facility managers seeking steady, straightforward commercial paper supply.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-products',
    question: 'What types of tissue paper products do you offer?',
    answer:
      'Our core range features Regular, Soft, and Extra Soft tissue paper in two sheet formats — 27 CM × 27 CM and 27 CM × 30 CM — each packed at 60 pulls per pack. Custom sizes, pull counts, and private-label packaging inquiries are also welcome.',
  },
  {
    id: 'faq-bulk',
    question: 'Do you accept bulk orders?',
    answer:
      'Yes, Relax is structured for business-to-business inquiries including wholesale, hospitality, food-service, retail, and institutional bulk requirements. Minimum order quantities vary by product format and packaging choice and are confirmed at quotation.',
  },
  {
    id: 'faq-private-label',
    question: 'Can you provide custom-branded packaging?',
    answer:
      'We welcome inquiries for custom-printed tissue boxes, napkin wraps, belly-bands, and private-label packaging. Availability, printing requirements, minimum runs, and sample options are reviewed individually based on your project scope.',
  },
  {
    id: 'faq-quote',
    question: 'How can I request a product quotation?',
    answer:
      'Submit the inquiry form on our Contact page with your product category, estimated quantity, packaging preferences, and delivery location. You can also click "Request a Quote" on any product card to pre-select that category automatically.',
  },
  {
    id: 'faq-specs',
    question: 'What product specifications are available?',
    answer:
      'Ply counts, sheet dimensions, embossing patterns, roll lengths, and carton counts depend on the product category and client requirements. Current catalogue entries mark specifications as editable until confirmed in your formal quotation sheet.',
  },
  {
    id: 'faq-delivery',
    question: 'Do you supply products outside your local area?',
    answer:
      'Delivery coverage, freight arrangements, and dispatch timelines depend on your location and order volume. Please share your delivery city or region in the quote inquiry form so our team can confirm feasible logistics.',
  },
  {
    id: 'faq-custom-order',
    question: 'How can I discuss a customized order?',
    answer:
      'Visit our Private Label section or send your packaging specifications through the business inquiry form. Sharing target dimensions, approximate monthly or one-time quantity, and artwork readiness helps our team respond accurately.',
  },
];
