import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { BookOpen } from 'lucide-react';
import { buyingGuides } from '../data/products';
import { getCanonicalUrl, SITE_CONFIG } from '../lib/config';

export default function BuyingGuidePage() {
  return (
    <div className="min-h-[60vh]">
      <Helmet>
        <title>Solar Buying Guides — {SITE_CONFIG.name}</title>
        <meta name="description" content="Practical solar buying guidance. New guides will be published after technical review." />
        <link rel="canonical" href={getCanonicalUrl('/guides')} />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-solar-500" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Solar Buying Guides</h1>
            <p className="mt-2 text-gray-600">Clear, practical information to help you plan a solar system.</p>
          </div>
        </div>
        {buyingGuides.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {buyingGuides.map((guide) => <Link key={guide.id} to={`/guides/${guide.id}`} className="rounded-xl border border-gray-200 bg-white p-5 hover:border-solar-300"><h2 className="font-semibold text-gray-900">{guide.title}</h2><p className="mt-2 text-sm text-gray-600">{guide.excerpt}</p></Link>)}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-8 text-center">
            <h2 className="text-lg font-semibold text-gray-900">New guides are being prepared</h2>
            <p className="mt-2 text-sm text-gray-600">We are reviewing our editorial library so published advice is accurate, current and properly sourced.</p>
            <Link to="/" className="mt-5 inline-flex text-sm font-semibold text-solar-600 hover:underline">Return to homepage</Link>
          </div>
        )}
      </div>
    </div>
  );
}
