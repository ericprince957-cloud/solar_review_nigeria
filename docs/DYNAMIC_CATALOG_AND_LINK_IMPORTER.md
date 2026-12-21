# SolarNaija Dynamic Product Catalogue & Link Importer

## Approved operating model

SolarNaija is an independent Vector Codes-owned product discovery and comparison platform. It earns primarily through affiliate commissions. Direct merchant partnerships are the priority; affiliate networks are supplementary. Markets: Nigeria and international markets.

## Immediate catalogue change

The static seed product catalogue has been cleared. The public site must not show the old hard-coded product listings. Category taxonomy and editorial guides may remain, but product counts must not claim there are published products when the dynamic catalogue is empty.

## Admin workflow

1. Admin opens the protected SolarNaija dashboard.
2. Admin selects Add Product and pastes the ordinary merchant product page URL.
3. Server-side importer fetches the page where permitted and extracts available Open Graph, Product JSON-LD and page metadata: title, description, image, brand, SKU/GTIN, price, currency, availability and canonical URL.
4. Admin supplies or pastes the approved affiliate tracking URL separately. If an official partner API or link-builder integration is approved and available, SolarNaija may generate this link; do not invent tracking parameters.
5. Admin reviews extracted details, chooses market/currency/category and fixes missing or inaccurate fields.
6. Admin saves as draft or publishes.
7. Product appears on the public site without a code change or redeployment.

## Important URL distinction

Store both:
- source_product_url: original merchant product page, used as the source for metadata and provenance.
- affiliate_url: approved tracking/deep link used when the visitor clicks through to buy.

A normal product URL is not automatically an affiliate URL. The system must not claim tracking or commissions unless the affiliate URL has been generated through the partner's approved dashboard, API or documented link builder.

## Extraction and image rules

- Run page fetching on the server, never directly from the browser, to avoid CORS and keep provider credentials private.
- Parse Open Graph metadata and schema.org Product JSON-LD first.
- Merchant pages may block automated requests, omit metadata, render content client-side or change markup. Extraction is best-effort, not guaranteed.
- Always show an editable preview before publishing.
- If extraction fails, provide manual fields and image upload.
- Use merchant product images only where the affiliate agreement, product feed, API or written permission allows display and storage.
- Prefer approved product feeds/APIs and supplied creative assets. Do not bypass bot protection or scrape against merchant terms.
- If remote image display is permitted but local storage is not, retain the permitted image URL instead of copying it into our storage.
- Record image source, permission basis and last checked timestamp where relevant.

## Proposed backend architecture

Use the existing React + TypeScript + Vite frontend and one Supabase backend:
- Supabase Postgres for catalogue, markets, merchants, affiliate programs, offers, click events and conversions.
- Supabase Auth for protected admin access.
- Supabase Storage only for images/assets that SolarNaija is permitted to store.
- Supabase Edge Functions for server-side product metadata extraction, outbound affiliate redirects, partner webhooks/imports and privileged admin operations.
- Row Level Security: public users can read published products/offers; only authorized admins can create, edit, archive and publish.
- Never expose Supabase service-role credentials or affiliate API secrets in VITE_ environment variables.

## Core tables

- products: title, slug, brand, category, description, specs, image reference, publication state, source provenance.
- merchants: name, website, supported markets, verification state, contact details.
- product_offers: product, merchant, source URL, affiliate URL, market, currency, price, availability, last checked, offer status.
- affiliate_programs: merchant/network, program status, allowed markets, link method, attribution window, commission terms and documentation.
- product_images: product, URL/storage path, source, permission basis, alt text.
- click_events: offer, opaque click ID, timestamp, market and privacy-minimized attribution data.
- conversion_events: provider transaction ID, click ID when available, order value/currency, commission amount/currency, status and reconciliation metadata.
- admin_audit_log: admin, action, record, timestamp and change summary.

Avoid duplicating a product just because it has multiple sellers or market offers. One canonical product can have several merchant offers.

## Admin screens

1. Overview: published products, drafts, active offers, partner status, outbound clicks and confirmed commissions.
2. Products: search, filter, edit, archive and publish.
3. Add product: paste source URL, extract preview, enter affiliate URL, review and save.
4. Merchants: partner profiles and supported markets.
5. Affiliate programs: program status, deep-link instructions, allowed content/assets, attribution and commission terms.
6. Offers: per-market price, availability, seller and last-verified date.
7. Clicks and commissions: pending, approved, reversed and paid.
8. Settings: supported markets, currencies, categories and admin access.

## Product card requirements

Display only information we have verified or clearly label unknown values:
- Product name and image.
- Brand and category.
- Merchant/seller.
- Market and currency.
- Price and last-verified timestamp, when available.
- Availability, when available.
- Clear View at Merchant / Check Price action.
- Affiliate disclosure near the commercial link.

Do not show fake review scores, invented customer ratings, invented stock status or stale prices as current. Product reviews must be independently sourced and must never imply physical testing unless the team actually tested the unit.

## Partner onboarding

- Apply to Jumia's website affiliate/influencer program and other relevant merchant programs.
- Confirm approval for SolarNaija's website and each market.
- Obtain the program's current rules for product images, descriptions, price feeds, link generation, paid traffic, cookie attribution, returns and payout.
- Jumia's general affiliate description refers to unique tracking links and commissions on final delivered orders. Do not confuse the website affiliate/influencer program with JForce's order-placement sales consultant workflow.
- For each partner, record the official link-generation method. Until approved, products may be saved as drafts but should not display untracked commercial buttons.

## Release sequence

1. Keep the old static catalogue empty.
2. Build Supabase schema, RLS and admin authentication.
3. Build product URL importer with editable preview and manual fallback.
4. Build merchant and affiliate URL fields.
5. Build dynamic public catalogue, category pages, search and product detail pages.
6. Build outbound click tracking and commission reconciliation.
7. Connect approved partner APIs/feeds only after access is granted.
8. Test the complete workflow in staging before production deployment.

## Acceptance criteria

- Admin can add, edit, archive and publish a product without changing source code or redeploying.
- Pasting a supported merchant URL fills available metadata and image in a preview.
- Missing/blocked metadata can be entered manually.
- Original source URL and affiliate tracking URL are stored separately.
- No product can publish with a broken or missing required destination.
- Public pages read published products from Supabase, not the static TypeScript array.
- Public users cannot write to admin tables.
- Product images are only stored/displayed where usage is permitted.
- Market, currency, seller, price source and last-checked time are visible where applicable.
- Clicks are not counted as confirmed sales; commissions are only recognized from partner-confirmed conversion records.
