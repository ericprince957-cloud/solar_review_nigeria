import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Eye, BookOpen, Building2 } from 'lucide-react';
import { getCanonicalUrl } from '../lib/config';

export default function AboutPage() {
  return (
    <div>
      <Helmet>
        <title>About SolarNaija — Independent Solar Research</title>
        <meta name="description" content="Learn about SolarNaija, an independent solar equipment research and product discovery platform owned by Vector Codes." />
        <link rel="canonical" href={getCanonicalUrl('/about')} />
      </Helmet>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-solar-600">About us</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">Helping people make better solar decisions.</h1>
        <p className="mt-5 text-lg leading-8 text-gray-600">SolarNaija is an independent solar equipment research and product discovery platform focused on helping homes and businesses understand the options available before they buy.</p>
        <div className="mt-10 space-y-8">
          <section><h2 className="flex items-center gap-2 text-xl font-bold text-gray-900"><Eye className="h-5 w-5 text-solar-600" /> Our purpose</h2><p className="mt-3 leading-7 text-gray-700">Solar equipment decisions involve technical specifications, installation requirements, warranty conditions and changing prices. We aim to make that information easier to understand, compare and verify.</p></section>
          <section><h2 className="flex items-center gap-2 text-xl font-bold text-gray-900"><BookOpen className="h-5 w-5 text-solar-600" /> How we work</h2><p className="mt-3 leading-7 text-gray-700">Our editorial approach prioritises published manufacturer documentation, clearly attributed sources and transparent limitations. We will distinguish specification-based research from independent physical testing. We will not claim to have tested a product unless we have actually tested it.</p><Link to="/methodology" className="mt-3 inline-flex text-sm font-semibold text-solar-600 hover:underline">Read our methodology</Link></section>
          <section><h2 className="flex items-center gap-2 text-xl font-bold text-gray-900"><Building2 className="h-5 w-5 text-solar-600" /> Ownership and independence</h2><p className="mt-3 leading-7 text-gray-700">SolarNaija is owned by Vector Codes and operates as a separate public-facing brand. Where affiliate partnerships are active, qualifying links will be clearly disclosed. Commercial relationships will not be presented as independent product testing or endorsement.</p></section>
          <section><h2 className="flex items-center gap-2 text-xl font-bold text-gray-900"><ShieldCheck className="h-5 w-5 text-solar-600" /> Our commitment</h2><p className="mt-3 leading-7 text-gray-700">We are rebuilding the catalogue and editorial library. Until information has been reviewed, we prefer an empty listing to a misleading price, rating, stock claim or merchant link.</p></section>
        </div>
        <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-6"><p className="text-sm text-gray-700">Have a correction, partnership enquiry or suggestion?</p><Link to="/contact" className="mt-3 inline-flex text-sm font-semibold text-solar-600 hover:underline">Contact SolarNaija</Link></div>
      </div>
    </div>
  );
}
