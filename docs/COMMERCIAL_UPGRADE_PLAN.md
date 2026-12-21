# SolarNaija Commercial Upgrade Plan

**Product:** SolarNaija  
**Owner:** Vector Codes  
**Positioning:** Independent solar equipment discovery, comparison and buying guidance platform  
**Markets:** Nigeria and international markets  
**Primary revenue:** Affiliate commissions  
**Partnership priority:** Direct merchant, distributor, manufacturer and installer partnerships first; affiliate networks as a secondary channel.

## Product principles

1. Trust before commission: rankings and editorial recommendations must not be secretly pay-to-play.
2. Clearly disclose affiliate relationships wherever commercial links appear.
3. Never claim hands-on product testing unless it actually happened and the test method is documented.
4. Show price currency, market/region, source and last-verified date. Do not imply a stale price is current.
5. Treat clicks, orders, approved transactions and paid commissions as separate states.
6. Keep merchant credentials and private API keys server-side. Never expose secrets through VITE_ variables.
7. Preserve the existing React, TypeScript and Vite application unless an audit proves a migration is necessary.

## Current baseline (from repository review)

- React 18, TypeScript, Vite, React Router and Tailwind.
- Existing public experience: homepage, categories, product reviews, comparison, buying guides, blog, brand pages, about, contact and legal pages.
- Product content is currently maintained in src/data/products.ts.
- Supabase client dependency exists, but project documentation says database integration is not configured.
- Existing product records include retailer/manufacturer links, but the repository TODO says real affiliate IDs and approved affiliate links are still outstanding.
- Newsletter integration is not complete.
- Existing SEO foundation includes page metadata, canonical URLs, product structured data, sitemap and robots.txt.
- Do not assume a Supabase project, affiliate approval, analytics property or live revenue tracking exists until verified.

## Phase 0 — Baseline and safety audit

- Confirm current Vercel deployment, domain ownership and environment configuration.
- Inspect Supabase project linkage and existing schema before creating or migrating anything.
- Run the current build and typecheck from a local checkout.
- Audit all product facts, prices, links, image rights and review claims.
- Identify placeholder URLs, demo data, broken routes and forms that do not submit.
- Preserve the current production branch; work through feature branches and reviewed pull requests.

**Exit criteria:** a verified technical inventory, no secrets exposed, current production baseline recorded, and a prioritized issue list.

## Phase 1 — Trustworthy product and merchant foundation

Create a data model suitable for multiple countries and currencies.

Proposed entities:
- products: canonical equipment identity, category, brand, model and editorial status.
- product_market_offers: country/market, currency, price, availability, seller, source URL and last-verified timestamp.
- merchants: merchant identity, website, regions served, contact and verification status.
- affiliate_programs: network/direct partner, program terms, supported markets, attribution window and approval status.
- affiliate_links: product/offer, merchant, destination URL, tracking template, disclosure label and active status.
- product_reviews: editorial review, methodology, evidence sources, author and revision history.
- price_observations: dated price snapshots and source provenance.
- click_events: outbound click ID, product, offer, merchant, market, timestamp and privacy-safe attribution metadata.
- conversion_events: merchant/network reference, click reference where available, order status, commission amount/currency and reconciliation status.
- partner_applications: inbound merchant, installer and distributor partnership requests.

Use Supabase migrations and Row Level Security. Public visitors should only read published products/offers and public merchant profiles. Admin-only mutations must be protected by server-side authorization. Never expose a service-role key in browser code.

## Phase 2 — Affiliate tracking and commission ledger

- Add a single outbound redirect route (for example, /go/:offerId) that validates an active offer, records a click and redirects to the approved destination.
- Use opaque click IDs and approved tracking parameters; do not put personal data in URLs.
- Support separate tracking adapters for direct merchant agreements and affiliate networks.
- Import conversions from partner reports or signed webhooks where available.
- Deduplicate network events using the provider's transaction/reference ID.
- Maintain statuses such as pending, approved, rejected, reversed and paid.
- Store commission amount and currency separately from order value.
- Reconcile reports before marking commissions payable.
- Build admin reporting for clicks, conversion rate, approved commission, reversed commission and paid commission.
- Do not estimate a sale as earned revenue from a click alone.

## Phase 3 — Customer experience and discovery

- Upgrade the homepage around product discovery, comparison and trusted buying guidance.
- Add robust product filters and comparison across meaningful specifications.
- Add a solar load calculator with transparent assumptions and clear non-engineering disclaimer.
- Add country/market and currency selection; never mix NGN, USD or other currencies without explicit labels and conversion timestamps.
- Add merchant and installer directory pages with verification criteria.
- Add clear product offer cards: seller, market, currency, last checked, shipping/availability caveat and affiliate disclosure.
- Keep editorial rankings independent from commission rates.
- Make the experience mobile-first, accessible and fast on constrained connections.

## Phase 4 — Partner operations

- Publish a merchant/installer partnership page and application form.
- Admin review for partner identity, business details, supported regions, product authenticity and terms.
- Create a partner onboarding checklist and written commission agreement.
- Agree on attribution rules, returns/cancellations, payout schedule, reporting format, brand asset permissions and dispute process before sending traffic.
- Start with a small number of credible partners; do not promise coverage or availability that has not been confirmed.

## Phase 5 — International readiness

- Support market-specific offers rather than one global product price.
- Store ISO currency codes and country/region codes.
- Add locale-aware number/date formatting and a clear market selector.
- Begin with Nigeria as the first deeply curated market while designing the data model for other markets from day one.
- Expand country coverage only when local merchants, shipping, warranties, returns and support details are verifiable.
- Review applicable privacy, consumer protection, advertising and affiliate disclosure rules in each target market before launch there.

## Phase 6 — Launch and growth

- Connect Search Console and privacy-conscious analytics.
- Finish newsletter integration with server-side credentials.
- Publish original buying guides and independently sourced product research.
- Recruit initial direct partners and obtain written permission for logos, product photos and data feeds.
- Test all affiliate redirects and conversion reconciliation using partner-approved test procedures.
- Track qualified outbound clicks, confirmed conversions, approved commissions, reversals, partner response time and organic search growth.
- Add display ads only if they do not damage trust or user experience.

## Immediate implementation order

1. Complete Phase 0 audit and confirm backend reality.
2. Design Supabase schema and RLS policies before moving product data.
3. Implement merchant/offer records and product-market offers.
4. Implement secure outbound click tracking.
5. Add conversion import/reconciliation and commission ledger.
6. Build partner application and admin workflows.
7. Upgrade public product discovery and calculator.
8. Complete international market support and launch checks.

## Explicit non-goals for the first release

- Do not build a full e-commerce checkout or hold customer funds.
- Do not stock, ship or warranty products ourselves.
- Do not promise affiliate earnings before partner approval and attribution testing.
- Do not add public user reviews until moderation, abuse prevention and authenticity controls exist.
- Do not scrape merchant sites in violation of their terms.
- Do not automatically translate or republish manufacturer claims without source checks.

## Definition of first commercial release

SolarNaija is ready for its first commercial release when:
- Product and offer data have a reliable source and last-verified timestamp.
- At least one direct partner or approved affiliate program is connected and tested.
- Affiliate disclosures are visible and accurate.
- Outbound clicks are recorded without exposing private data.
- Confirmed conversions can be imported, deduplicated and reconciled.
- Commission reporting distinguishes pending, approved, reversed and paid amounts.
- Admin access and database policies have been security-reviewed.
- Core pages pass build, typecheck, mobile and accessibility checks.
- Legal pages accurately describe the operator, tracking, cookies and affiliate relationships.
