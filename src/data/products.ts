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

export type BrandRecord = { id: string; name: string; description: string; productCount: number };\nexport const brands: BrandRecord[] = [];

export type BuyingGuideRecord = { id: string; title: string; excerpt: string; readTime: string; category: string };\nexport const buyingGuides: BuyingGuideRecord[] = [];

export type BlogPostRecord = { id: string; title: string; excerpt: string; date: string; category: string };\nexport const blogPosts: BlogPostRecord[] = [];
