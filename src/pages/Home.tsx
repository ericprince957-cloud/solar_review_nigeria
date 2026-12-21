import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, BatteryCharging, BookOpen, Cable, Sun, Zap, PanelsTopLeft, ShieldCheck } from 'lucide-react';
import { products, categories, buyingGuides, blogPosts } from '../data/products';
import { getCanonicalUrl, SITE_CONFIG } from '../lib/config';

const icons: Record<string, React.ReactNode> = {
  inverters: <Zap className="h-6 w-6" />,
  batteries: <BatteryCharging className="h-6 w-6" />,
  panels: <PanelsTopLeft className="h-6 w-6" />,
  'solar-kits': <Sun className="h-6 w-6" />,
  'solar-lanterns': <Sun className="h-6 w-6" />,
  'charge-controllers': <Cable className="h-6 w-6" />
};

export default function HomePage() {
  return (
    <div>
      <Helmet>
        <title>SolarNaija — Solar Equipment Research & Buying Guides</title>
        <meta name="description" content={SITE_CONFIG.description} />
        <meta property="og:title" content="SolarNaija — Make informed solar decisions" />
        <meta property="og:description" content={SITE_CONFIG.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={getCanonicalUrl()} />
        <link rel="canonical" href={getCanonicalUrl()} />
      </Helmet>
      <section className="relative overflow-hidden bg-gradient-to-br from-trust-700 via-trust-800 to-trust-900 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-solar-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-solar-200"><Sun className="h-4 w-4" /> Independent solar research</span>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Choose solar with <span className="text-solar-300">clarity.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">Understand solar equipment, compare technical specifications and prepare better questions before you buy. Built for Nigerian homes and businesses, with international markets in view.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/category/inverters" className="inline-flex items-center gap-2 rounded-lg bg-solar-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-solar-500/20 transition hover:bg-solar-600">Explore categories <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/guides" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"><BookOpen className="h-4 w-4" /> Buying guides</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs text-blue-100">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-300" /> Transparent methodology</span>
              <span className="inline-flex items-center gap-2"><Zap className="h-4 w-4 text-solar-300" /> Specification-led research</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-solar-200">SolarNaija catalogue</p>
            <p className="mt-4 text-5xl font-bold">{products.length}</p>
            <p className="mt-1 text-sm text-blue-100">published products</p>
            <div className="mt-6 h-px bg-white/15" />
            <p className="mt-5 text-sm leading-6 text-blue-100">We are rebuilding the catalogue and partner data before publishing product listings. No placeholder prices, ratings or merchant offers are being shown as real.</p>
            <Link to="/methodology" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-solar-200 hover:text-white">How we assess information <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-solar-600">Explore</p><h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Solar equipment categories</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">Start with the equipment type you want to understand.</p></div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => <Link key={category.id} to={`/category/${category.id}`} className="group rounded-xl border border-gray-200 bg-white p-4 transition hover:-translate-y-1 hover:border-solar-300 hover:shadow-lg"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-solar-50 text-solar-600 transition group-hover:bg-solar-100">{icons[category.id] || <Sun className="h-6 w-6" />}</span><span className="mt-4 block text-sm font-semibold text-gray-900">{category.name}</span><span className="mt-1 block text-xs text-gray-500">{category.productCount} published products</span></Link>)}
        </div>
      </section>
      <section className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[0.18em] text-solar-600">Catalogue refresh</p><h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Product listings are being verified</h2><p className="mt-3 text-sm leading-6 text-gray-600">We removed old sample listings and are rebuilding the catalogue around verified merchant offers, clear market labels and current source information.</p><div className="mt-6 rounded-xl border border-gray-200 bg-white p-7"><p className="text-sm font-semibold text-gray-900">No products published yet</p><p className="mt-2 text-sm text-gray-600">Check back as verified products and offers are added.</p></div></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-7"><BookOpen className="h-7 w-7 text-solar-600" /><h2 className="mt-4 text-xl font-bold text-gray-900">Buying guides</h2><p className="mt-2 text-sm leading-6 text-gray-600">{buyingGuides.length ? 'Practical guides to help you plan your solar system.' : 'Our guides are being reviewed and refreshed before republication.'}</p><Link to="/guides" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-solar-600">Visit guides <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="rounded-2xl border border-gray-200 bg-white p-7"><PanelsTopLeft className="h-7 w-7 text-solar-600" /><h2 className="mt-4 text-xl font-bold text-gray-900">Market insights</h2><p className="mt-2 text-sm leading-6 text-gray-600">{blogPosts.length ? 'Read the latest solar market updates.' : 'Outdated sample articles have been removed. New insights will be published after fact-checking.'}</p><Link to="/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-solar-600">Visit insights <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>
    </div>
  );
}
