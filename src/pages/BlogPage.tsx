import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Newspaper } from 'lucide-react';
import { blogPosts } from '../data/products';
import { getCanonicalUrl, SITE_CONFIG } from '../lib/config';

export default function BlogPage() {
  return (
    <div className="min-h-[60vh]">
      <Helmet>
        <title>Solar News & Insights — {SITE_CONFIG.name}</title>
        <meta name="description" content="Solar market insights, product updates and practical energy information from SolarNaija." />
        <link rel="canonical" href={getCanonicalUrl('/blog')} />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-3">
          <Newspaper className="h-8 w-8 text-solar-500" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Solar News & Insights</h1>
            <p className="mt-2 text-gray-600">Updates and useful information for solar buyers and businesses.</p>
          </div>
        </div>
        {blogPosts.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {blogPosts.map((post) => <Link key={post.id} to={`/blog/${post.id}`} className="rounded-xl border border-gray-200 bg-white p-5 hover:border-solar-300"><h2 className="font-semibold text-gray-900">{post.title}</h2><p className="mt-2 text-sm text-gray-600">{post.excerpt}</p><p className="mt-3 text-xs text-gray-500">{post.date} · {post.category}</p></Link>)}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-8 text-center">
            <h2 className="text-lg font-semibold text-gray-900">Editorial updates are being refreshed</h2>
            <p className="mt-2 text-sm text-gray-600">We have removed outdated sample posts. New articles will appear after fact-checking and editorial review.</p>
            <Link to="/" className="mt-5 inline-flex text-sm font-semibold text-solar-600 hover:underline">Return to homepage</Link>
          </div>
        )}
      </div>
    </div>
  );
}
