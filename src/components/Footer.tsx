import { Link } from 'react-router-dom';
import { Sun } from 'lucide-react';
import { categories } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-trust-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-solar-500"><Sun className="h-5 w-5 text-white" /></span>
            <span><strong className="block text-lg">SolarNaija</strong><span className="block text-xs text-blue-200">Solar research & discovery</span></span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100">Independent solar equipment research and buying information for homes and businesses. We prioritise clear sources and transparent limitations.</p>
          <p className="mt-4 text-xs text-blue-200">Owned by Vector Codes.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Explore</h2>
          <div className="mt-4 grid gap-2 text-sm text-blue-100">
            {categories.map((category) => <Link key={category.id} to={`/category/${category.id}`} className="hover:text-solar-300">{category.name}</Link>)}
            <Link to="/compare" className="hover:text-solar-300">Compare products</Link>
            <Link to="/guides" className="hover:text-solar-300">Buying guides</Link>
            <Link to="/blog" className="hover:text-solar-300">Market insights</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Information</h2>
          <div className="mt-4 grid gap-2 text-sm text-blue-100">
            <Link to="/about" className="hover:text-solar-300">About SolarNaija</Link>
            <Link to="/methodology" className="hover:text-solar-300">Review methodology</Link>
            <Link to="/contact" className="hover:text-solar-300">Contact</Link>
            <Link to="/privacy" className="hover:text-solar-300">Privacy policy</Link>
            <Link to="/terms" className="hover:text-solar-300">Terms of service</Link>
            <Link to="/disclaimer" className="hover:text-solar-300">Affiliate disclosure</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-blue-200 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SolarNaija. All rights reserved.</p>
          <p>Product information and merchant offers will be labelled with source and market details where available.</p>
        </div>
      </div>
    </footer>
  );
}
