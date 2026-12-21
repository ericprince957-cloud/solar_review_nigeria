import { Link, useParams, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getCanonicalUrl, SITE_CONFIG } from '../lib/config';

const pages: Record<string, { title: string; content: JSX.Element }> = {
  privacy: {
    title: 'Privacy Policy',
    content: (
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p><strong>Last updated:</strong> December 21, 2026</p>

        <h2 className="text-xl font-bold text-gray-900">1. Introduction</h2>
        <p>SolarNaija ("we," "our," or "us") operates the website solar-review-nigeria.vercel.app. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website.</p>

        <h2 className="text-xl font-bold text-gray-900">2. Information We Collect</h2>
        <p>We currently collect the following information:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Contact information:</strong> Name, email address, and message content when you use our contact form (submitted via Web3Forms when configured)</li>
          <li><strong>Cookies:</strong> Small data files stored on your device for essential site functionality and cookie consent preferences (see Cookie section below)</li>
        </ul>
        <p className="text-sm text-gray-500 mt-2"><em>Google Analytics is activated only after a visitor accepts analytics cookies. Newsletter subscriptions are not enabled at this time.</em></p>

        <h2 className="text-xl font-bold text-gray-900">3. How We Use Your Information</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>To respond to your inquiries and contact form submissions</li>
          <li>To send newsletter updates (only if you explicitly subscribe)</li>
          <li>To analyze website usage and improve our content</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">4. Cookies</h2>
        <p>We currently use the following cookies:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Essential cookies:</strong> Required for the website to function properly (e.g., cookie consent preferences stored in localStorage)</li>
        </ul>
        <p className="text-sm text-gray-500 mt-2"><em>Note: Google Analytics cookies are used only after consent is accepted. Affiliate tracking will be disclosed when affiliate links are introduced. You can control cookies through your browser settings.</em></p>

        <h2 className="text-xl font-bold text-gray-900">5. Third-Party Services</h2>
        <p>We may use the following third-party services (some are not yet active):</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Contact forms:</strong> Web3Forms for contact form processing (when configured)</li>
          <li><strong>Affiliate links:</strong> Product links may direct to retailer sites (Jumia, Konga, manufacturer sites). These retailers may set their own cookies/tracking.</li>
        </ul>
        <p className="text-sm text-gray-500 mt-2"><em>Note: Google Analytics is loaded only after a visitor accepts analytics cookies. If a visitor declines, the analytics script is not loaded.</em></p>
        <p>Each third-party service has its own privacy policy. We encourage you to review them.</p>

        <h2 className="text-xl font-bold text-gray-900">6. Data Retention</h2>
        <p>When the contact form is configured, submissions are processed by Web3Forms and retained according to their policy. Cookie consent preferences are stored in your browser's localStorage until cleared.</p>

        <h2 className="text-xl font-bold text-gray-900">7. Your Rights</h2>
        <p>You have the right to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>Unsubscribe from newsletters at any time</li>
          <li>Opt out of analytics tracking</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">8. Contact</h2>
        <p>For privacy-related questions or requests, contact us at: <strong>hello@vectorcodes.com.ng</strong></p>
      </div>
    ),
  },
  terms: {
    title: 'Terms of Service',
    content: (
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p><strong>Last updated:</strong> December 21, 2026</p>

        <h2 className="text-xl font-bold text-gray-900">1. Acceptance of Terms</h2>
        <p>By accessing and using solar-review-nigeria.vercel.app, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>

        <h2 className="text-xl font-bold text-gray-900">2. Content Disclaimer</h2>
        <p>All content on SolarNaija is provided for informational purposes only. Our reviews are based on published manufacturer specifications, verified buyer feedback, and consultation with solar professionals. While we strive for accuracy:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Product specifications may change without notice</li>
          <li>Prices in Naira fluctuate frequently due to forex rates</li>
          <li>Individual experiences with products may vary</li>
          <li>We recommend consulting a qualified solar installer before making purchase decisions</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">3. Affiliate Disclosure</h2>
        <p>SolarNaija participates in affiliate programs. When you click on links to products and make purchases, we may earn a commission at no additional cost to you. This does not influence our ratings or recommendations. See our <Link to="/disclaimer" className="text-solar-600 hover:underline">Affiliate Disclaimer</Link> for full details.</p>

        <h2 className="text-xl font-bold text-gray-900">4. No Professional Advice</h2>
        <p>Content on this website does not constitute professional electrical, engineering, or financial advice. Solar installations involve electrical work that can be dangerous if performed incorrectly. Always hire qualified professionals for installation.</p>

        <h2 className="text-xl font-bold text-gray-900">5. Limitation of Liability</h2>
        <p>SolarNaija shall not be liable for any direct, indirect, incidental, or consequential damages resulting from:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Your use of or inability to use the website</li>
          <li>Purchase decisions made based on our content</li>
          <li>Any errors or omissions in our content</li>
          <li>Any actions taken based on information provided on this site</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">6. External Links</h2>
        <p>Our website contains links to external websites (product pages, manufacturer sites, etc.). We are not responsible for the content or practices of these external sites.</p>

        <h2 className="text-xl font-bold text-gray-900">7. Changes to Terms</h2>
        <p>We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated revision date.</p>

        <h2 className="text-xl font-bold text-gray-900">8. Contact</h2>
        <p>For questions about these terms, contact us at: <strong>hello@vectorcodes.com.ng</strong></p>
      </div>
    ),
  },
  disclaimer: {
    title: 'Affiliate Disclaimer',
    content: (
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p><strong>Last updated:</strong> December 21, 2026</p>

        <div className="p-4 bg-solar-50 border border-solar-200 rounded-lg">
          <p className="font-semibold text-solar-800">In short: We earn commissions from some links on this site. This does NOT affect our ratings or recommendations. Here are the full details.</p>
        </div>

        <h2 className="text-xl font-bold text-gray-900">Affiliate Relationships</h2>
        <p>SolarNaija participates in affiliate programs with the following types of partners:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>E-commerce platforms:</strong> Jumia Nigeria, Konga (through their affiliate programs)</li>
          <li><strong>Solar equipment dealers:</strong> Select verified Nigerian solar equipment retailers</li>
        </ul>
        <p>When you click on a product link on our site and make a purchase, we may receive a small commission. This comes at <strong>no additional cost to you</strong> — the price you pay is the same whether you use our link or go directly.</p>

        <h2 className="text-xl font-bold text-gray-900">How This Affects (or Doesn't Affect) Our Reviews</h2>
        <p><strong>Our ratings and recommendations are NOT influenced by affiliate relationships.</strong> Specifically:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>We do not accept payment for positive reviews</li>
          <li>We do not accept payment for better rankings in our comparison tables</li>
          <li>We review products regardless of whether we have an affiliate relationship with the seller</li>
          <li>If a product is poor quality, we will say so — even if we earn commission on it</li>
          <li>We include "where to buy" links for products even from stores where we don't earn commission</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">Review Units</h2>
        <p>Occasionally, manufacturers or dealers may provide products for review. When this happens:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>It is clearly disclosed in the specific product review</li>
          <li>We return or donate all review units after the review period</li>
          <li>Receiving a review unit does not guarantee a positive review</li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900">Price Accuracy</h2>
        <p>Prices shown on our site are indicative and based on the most recent data available to us. Solar equipment prices in Nigeria fluctuate frequently due to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Naira/Dollar exchange rate changes</li>
          <li>Import duty adjustments</li>
          <li>Supply chain variations</li>
          <li>Individual seller pricing</li>
        </ul>
        <p>Always verify the current price at the point of purchase. We update prices regularly but cannot guarantee real-time accuracy.</p>

        <h2 className="text-xl font-bold text-gray-900">Our Revenue Model</h2>
        <p>SolarNaija is funded through:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Affiliate commissions from product links</li>
          
          <li>Sponsored content (clearly labeled when applicable)</li>
        </ul>
        <p>This revenue allows us to maintain the site, conduct research, and provide free information to Nigerian solar buyers.</p>

        <h2 className="text-xl font-bold text-gray-900">Questions?</h2>
        <p>If you have questions about our affiliate relationships or how we make money, contact us at: <strong>hello@vectorcodes.com.ng</strong></p>
      </div>
    ),
  },
  methodology: {
    title: 'Review Methodology',
    content: (
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p><strong>Last updated:</strong> December 21, 2026</p>
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <p className="font-semibold text-blue-800">Our catalogue is being rebuilt. No product is currently published as reviewed or tested.</p>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Evidence standards</h2>
        <p>When products are published, we will identify the sources used for each assessment. These may include official manufacturer specifications, product manuals, warranty documentation and clearly attributed third-party buyer feedback. We will not claim to have consulted installers or verified customer feedback unless that work has actually been completed and can be documented.</p>
        <h2 className="text-xl font-bold text-gray-900">Ratings and physical testing</h2>
        <p>We will distinguish editorial assessments from customer ratings. Aggregate customer ratings will only appear when a real source and count can be identified. We will never invent star ratings, review counts or hands-on testing claims. A product will be labelled physically tested only after an actual documented test.</p>
        <h2 className="text-xl font-bold text-gray-900">Prices and availability</h2>
        <p>Prices and stock status change frequently. Where a merchant provides reliable data and its terms permit display, we will show the market, currency, source and last-checked time. If information cannot be verified, it will be labelled unavailable rather than guessed. Always confirm the final price, warranty and stock with the seller before purchase.</p>
        <h2 className="text-xl font-bold text-gray-900">Affiliate relationships</h2>
        <p>Where affiliate links are active, we will identify them clearly. A commission may be earned if a visitor purchases through an approved tracking link. Affiliate relationships will not be presented as independent testing or proof of product quality.</p>
        <h2 className="text-xl font-bold text-gray-900">Corrections</h2>
        <p>If you identify inaccurate information, please <Link to="/contact" className="text-solar-600 hover:underline">contact us</Link>. We will review the source and correct or remove information when appropriate.</p>
      </div>
    ),
  },
};

export default function LegalPage() {
  const location = useLocation();
  // Extract page ID from path (e.g., /privacy -> privacy)
  const pageId = location.pathname.slice(1); // Remove leading slash
  const page = pages[pageId] || null;

  if (!page) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
        <p className="text-gray-600 mt-2">The page you're looking for doesn't exist.</p>
        <Link to="/" className="text-solar-600 hover:underline mt-4 inline-block">← Back to home</Link>
      </div>
    );
  }

  return (
    <div>
      <Helmet>
        <title>{`${page.title} — ${SITE_CONFIG.name}`}</title>
        <meta name="description" content={`${page.title} for ${SITE_CONFIG.name} solar equipment review website.`} />
        <meta name="robots" content={pageId === "methodology" ? "index,follow" : "noindex,follow"} />
        <link rel="canonical" href={getCanonicalUrl(location.pathname)} />
      </Helmet>

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-solar-600">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{page.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{page.title}</h1>
        {page.content}
      </div>
    </div>
  );
}
