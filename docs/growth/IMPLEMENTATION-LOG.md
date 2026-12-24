# Implementation log

Branch: `claude/ridesaudi-growth-2026-12-20`, from waqas/main 26c0bbf. Merged with waqas/main 5759ce9 and pushed on 2026-12-24.

## 2026-12-20

### P0/P1 audit (no code)
- Live sitemap: 574 URLs (287 EN + 287 AR). Cross-border, airport and domestic coverage mapped in CROSS-BORDER-STRATEGY.md,
  AIRPORT-TRANSFER-STRATEGY.md, DOMESTIC-ROUTES-STRATEGY.md.
- Tracking code read: browser funnel events, first-touch attribution (utm, gclid…) and lead grades already exist. Gap: nothing
  after the lead reached GA4 (qualified, quoted, booked, completed).
- GSC not readable (browser signed out). Ahrefs free plan, no Keyword Planner. Limits recorded in MARKET-RESEARCH.md.

### 1. CRM lead stages to GA4 (commit 6fc447c)
- `src/lib/attribution.ts`: `gaClientId()` reads the `_ga` cookie; added to the enquiry's attribution as `ga_cid` (not on
  `?rs_test=1`).
- `src/lib/enquiry.ts`: `ga_cid` accepted by `sanitizeAttribution`; `HIDDEN_ATTRIBUTION_KEYS` keeps it out of the CRM screen and
  alert email (`src/lib/deliver.ts`, admin inquiry page).
- `src/lib/lead-stages.ts`: status → cumulative stages (qualified_lead, quotation_sent, booking_confirmed, ride_completed).
- `src/server/analytics.ts`: `syncLeadStages()` sends pending stages by Measurement Protocol with the visitor's client id,
  value/currency on booking and completion, logs `ga_stage` activities so each stage is sent once. Never throws.
- Hooked after the transaction in `setInquiryStatus`, `createQuotation`, `markQuotationSent`, `setQuotationStatus`
  (src/server/services/crm.ts) and `completeTrip` (src/server/services/bookings.ts).
- Tests: tests/lead-stages.test.ts (6). Full suite: 36 files, 259 passed, 1 skipped. tsc clean.
- 24 Dec, before deploy: landing/campaign parameters removed (they contradicted the privacy policy) and collection of `ga_cid`
  gated behind `NEXT_PUBLIC_LEAD_STAGES=1`, off by default.
- Needs `GA4_API_SECRET` on Hostinger (CONVERSION-TRACKING-PLAN.md).

### 2. New page: Doha → Dammam / Al Khobar (EN + AR)
- Evidence: SERP 20 Dec shows dedicated Doha → Dammam pages from Daytrip, Transfeero, taxiserviceksa.com; RideSaudi had one
  sentence. Distances read on Google Maps 20 Dec: Hamad airport → Al Khobar 338 km / 3 h 51, → Dammam 341 km / 3 h 55,
  → DMM 359 km / 4 h 05 (Al Hofuf 274 km from 4 Dec).
- Files: src/content/cross-border-2026-12-20.ts (page + links), registry.ts, images.ts, prices.ts (empty), route-prefill.ts,
  tests/cross-border.test.ts (inbound list).
- Links in: dammam-to-doha (last section), doha-to-riyadh (Al Ahsa section), city-transport/al-khobar, Qatar hub route list;
  related on the cross-border hub. dammam-to-doha eyebrow now one-way.
- URLs: /en/services/intercity-transfers/doha-to-dammam/, /ar/services/intercity-transfers/doha-to-dammam/
- Checked in the build output: title 59 chars with suffix, index/follow, self-canonical www, hreflang en/ar/x-default,
  Service + FAQPage + BreadcrumbList JSON-LD, in sitemaps/routes-en.xml and llms.txt. Mobile 375 px Arabic render OK
  (form, sticky WhatsApp/quote bar). Form not submitted (would create a real CRM lead).

### 3. Apex host → www
- Found the bare domain answering 200 on every page. A parallel session fixed the same thing first (301 in src/proxy.ts,
  22d4bde, live), so this branch's own version was dropped at merge on 24 Dec.

### Docs
docs/growth/*.md (this folder).
