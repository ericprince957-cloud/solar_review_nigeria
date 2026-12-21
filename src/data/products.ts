export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'inverters' | 'batteries' | 'panels' | 'solar-kits' | 'solar-lanterns' | 'charge-controllers';
  image: string;
  imageAlt?: string; // Custom alt text for the product image
  rating: number; // Editorial/spec-based rating (0-5)
  ratingSource?: 'editorial' | 'customer' | 'spec-based'; // What the rating represents
  ratingCount?: number; // Number of customer ratings (if applicable)
  reviewCount?: number; // Number of customer reviews (if applicable)
  price: number; // Price in NGN
  priceVerifiedAt?: string; // ISO date when price was last verified
  priceSource?: string; // Where the price was sourced from
  priceNote: string;
  availability?: 'in-stock' | 'out-of-stock' | 'limited' | 'unknown'; // Current availability
  verdict: string;
  specs: Record<string, string>;
  pros: string[];
  cons: string[];
  reviewBody: string;
  bestFor: string[];
  faqs: { question: string; answer: string }[];
  buyLinks: { 
    store: string; 
    url: string;
    isAffiliate?: boolean; // Whether this is an affiliate link
  }[];
  ratingBreakdown: {
    performance: number;
    durability: number;
    valueForMoney: number;
    easeOfInstallation: number;
    batteryLife?: number;
  };
  relatedProducts: string[];
  updatedAt: string; // ISO date when review was last updated
  lastUpdated?: string; // Alternative field name for compatibility
  basedOnSpecsAndFeedback: boolean; // Whether review is based on specs/feedback vs hands-on testing
  physicallyTested?: boolean; // Whether we physically tested this product
  manufacturerUrl?: string; // Official manufacturer product page
  affiliateDisclosure?: string; // Custom affiliate disclosure text
}

// NOTE: All reviews are based on published manufacturer specifications, verified buyer feedback
// from Nigerian e-commerce platforms, and consultation with solar installers.
// Products marked as "tested" will only carry that designation once we have physically
// handled and installed units. See our methodology page for details.

export const products: Product[] = [];

export const categories = [
  {
    id: 'inverters',
    name: 'Solar Inverters',
    description: 'Pure sine wave and hybrid inverters for Nigerian homes',
    icon: 'inverters',
    productCount: 0,
  },
  {
    id: 'batteries',
    name: 'Solar Batteries',
    description: 'Tubular, AGM, and Lithium batteries for solar storage',
    icon: 'batteries',
    productCount: 0,
  },
  {
    id: 'panels',
    name: 'Solar Panels',
    description: 'Monocrystalline and polycrystalline panels for Nigerian rooftops',
    icon: 'panels',
    productCount: 0,
  },
  {
    id: 'solar-kits',
    name: 'Complete Solar Kits',
    description: 'All-in-one solar packages for homes and businesses',
    icon: 'solar-kits',
    productCount: 0,
  },
  {
    id: 'solar-lanterns',
    name: 'Solar Lanterns',
    description: 'Portable solar lanterns and emergency lighting',
    icon: 'solar-lanterns',
    productCount: 0,
  },
  {
    id: 'charge-controllers',
    name: 'Charge Controllers',
    description: 'MPPT and PWM charge controllers for solar systems',
    icon: 'charge-controllers',
    productCount: 0,
  },
];

export const brands = [
  { id: 'luminous', name: 'Luminous', description: 'Indian brand with strong Nigerian presence. Known for reliable inverters and established after-sales service network across major cities.', productCount: 1 },
  { id: 'felicity-solar', name: 'Felicity Solar', description: 'Chinese manufacturer popular in Nigeria for hybrid inverters and complete solar kits. Growing service presence in Lagos, Abuja, and Onitsha.', productCount: 2 },
  { id: 'exide', name: 'Exide', description: 'Global battery manufacturer with proven tubular batteries widely used in Nigerian solar installations.', productCount: 1 },
  { id: 'jinko-solar', name: 'Jinko Solar', description: 'Tier-1 Chinese panel manufacturer — one of the world\'s largest. High-efficiency mono PERC panels with 25-year warranty.', productCount: 1 },
  { id: 'rubitek', name: 'Rubitek', description: 'Newer brand offering competitive hybrid inverters with advanced features. Less established service network in Nigeria.', productCount: 1 },
  { id: 'blue-gate', name: 'Blue Gate', description: 'Budget brand offering affordable modified sine wave inverters for basic power needs. Entry-level only.', productCount: 1 },
  { id: 'epsolar', name: 'Epsolar', description: 'Specialist in charge controllers. Popular MPPT options widely available in Nigerian solar markets.', productCount: 1 },
  { id: 'pylontech', name: 'Pylontech', description: 'Premium lithium battery manufacturer. LiFePO4 batteries with 10-year warranty and 6000+ cycle life.', productCount: 1 },
  { id: 'sun-king', name: 'Sun King', description: 'Global leader in off-grid solar solutions with strong Nigerian presence. Offers solar lanterns, home systems, and inverter systems with EasyBuy installment plans.', productCount: 5 },
];

export const buyingGuides = [
  {
    id: 'choose-inverter-2bedroom',
    title: 'How to Choose an Inverter for a 2-Bedroom Apartment in Nigeria',
    excerpt: 'Complete guide to sizing your inverter, choosing the right battery, and estimating costs for a typical Nigerian 2-bedroom flat.',
    readTime: '8 min read',
    category: 'Inverters',
  },
  {
    id: 'solar-panel-sizing',
    title: 'Solar Panel Sizing Calculator for Nigerian Homes',
    excerpt: 'How many panels do you need? We break down the math for 1-bedroom to 4-bedroom homes across different Nigerian cities.',
    readTime: '6 min read',
    category: 'Panels',
  },
  {
    id: 'va-kva-watts-guide',
    title: 'Understanding VA, KVA, and Watts — A Simple Guide',
    excerpt: 'Confused by inverter ratings? We explain VA, KVA, watts, and power factor in plain English — with Nigerian examples.',
    readTime: '5 min read',
    category: 'General',
  },
  {
    id: 'lead-acid-vs-lithium',
    title: 'Lead-Acid vs Lithium Batteries: Which is Better for Nigeria?',
    excerpt: 'We compare total cost of ownership, lifespan, maintenance, and performance of both battery types based on published specifications.',
    readTime: '10 min read',
    category: 'Batteries',
  },
  {
    id: 'solar-cost-nigeria-2026',
    title: 'How Much Does a Solar System Cost in Nigeria in 2026?',
    excerpt: 'Updated pricing guide for solar installations — from basic 1KVA setups to full 5KVA+ systems. Includes installation costs.',
    readTime: '7 min read',
    category: 'General',
  },
];

export const blogPosts = [
  {
    id: 'solar-panel-price-increase-2026',
    title: 'Solar Panel Prices in Nigeria: June 2026 Update',
    excerpt: 'Prices have shifted due to forex changes. Here\'s what you should expect to pay for panels, batteries, and inverters this month.',
    date: 'June 15, 2026',
    category: 'Prices',
  },
  {
    id: 'cbn-forex-solar-impact',
    title: 'How CBN Forex Policy Changes Affect Solar Equipment Prices',
    excerpt: 'Recent CBN policy changes have impacted import costs. Here\'s our analysis of what this means for solar buyers.',
    date: 'June 8, 2026',
    category: 'News',
  },
  {
    id: 'felicity-new-5kva-launch',
    title: 'Felicity Solar Announces New 5KVA Hybrid Inverter for Nigeria',
    excerpt: 'Felicity has announced a new 5KVA model with improved specs. Here\'s what we know from the manufacturer\'s specifications.',
    date: 'May 28, 2026',
    category: 'Product Launch',
  },
  {
    id: 'harmattan-solar-tips',
    title: 'Solar System Maintenance Tips for Harmattan Season',
    excerpt: 'Dust during harmattan can reduce your solar output. Here are practical tips from Nigerian solar installers to keep your system efficient.',
    date: 'May 20, 2026',
    category: 'Tips',
  },
];
