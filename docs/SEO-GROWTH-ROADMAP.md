# RideSaudi SEO growth roadmap

Living document. Update after every verified task. Last updated: 2026-12-10 (second pass, local only, not deployed).
Evidence rule: only numbers read from Search Console, GA4, the repo or a live URL are stated as facts. Everything else is marked "hypothesis".
Detail files: `docs/GA4-TRACKING-SETUP.md` (events and exact GA4 steps), `docs/REDIRECT-CHAIN.md` (homepage redirects).

## 1. Baseline (read 2026-12-09/10)

### Website
- Next.js app, English and Arabic, 514 URLs in the local build (512 live + the new guide EN/AR).
- Indexability audit (`scripts/indexability-audit.mjs`, production build): status, robots, X-Robots-Tag, canonical, hreflang, Link header, few inlinks, sitemap href mismatches all 0 across 514 URLs.
- All 15 priority routes from the master brief existed before this work, EN + AR.

### Search Console (domain property, last 3 months, re-read 2026-12-10)
- 2,055 impressions across 671 queries (first read 9 Dec: 3.46K impressions and 49 clicks in the default chart; the table total differs because the query table drops anonymised queries).
- Queries ranking at positions 4-20 with 3+ impressions: 70 queries, 763 impressions. Nearly all are the "how far is AlUla from X" family: Madinah (about 600), Hail (about 80), Yanbu, Jeddah, Riyadh, Tabuk. Clicks from this group: about 2.
- Homepage impressions are split over four URL variants. Bare-domain homepage: 14 clicks / 47 impressions.
- Indexing (Pages report, 4 Dec): 431 indexed, 260 not (61 redirects, 174 discovered not crawled, 25 crawled not indexed).

### GA4 (property 565896007, last 7 days, read 2026-12-09)
- 70 active users, 25 organic sessions, 47 direct.
- **Key events: 0.** But GA4 Admin, Events, Recent events (28 days) shows the site's events arriving: generate_lead, whatsapp_click, quote_request, form_submit, inquiry_complete, vehicle_selection, route_page_view and more (24 in total). The pipeline works; only the "key event" flag is missing.
- Search Console is not linked to GA4.

### Lead outcome
- No confirmed organic leads are recorded. CRM data was not available this session.

## 2. Main problems (ranked)

| Priority | Problem | Evidence | Status |
|---|---|---|---|
| P0 | Conversions not flagged: 0 key events | GA4 Home; Key events tab holds only 3 default placeholders | WAITING for owner approval, instructions ready in docs/GA4-TRACKING-SETUP.md |
| P1 | Indexing: 174 discovered not crawled | GSC Pages, 4 Dec | Pending: needs fresh GSC session |
| P1 | Impressions without clicks on AlUla distance queries | 763 impressions at positions 4-20, about 2 clicks | Partly done (see 3 and 6) |
| P2 | Homepage redirect chain: 3 hops | curl, docs/REDIRECT-CHAIN.md | Re-rated P2: no ranking or indexing harm found. Config is already the recommended one. |
| P2 | GSC not linked to GA4 | GA4 recommendation | Owner action |
| P2 | No prices on route pages; 87 priced slots all empty | src/content/prices.ts | BLOCKED: owner prices |
| P3 | 0 backlinks (GSC, 26 Nov) | GSC links | Outreach drafts in docs/leads |

## 3. Keyword opportunities (evidence-based)

CTR reality check: at positions 8-11 a normal CTR is roughly 1-3%, so 0 clicks from 150-816 impressions is within the expected range, not proof of a bad title. The lever is moving up to the top 3, not rewording. Do not expect title edits alone to produce clicks.

| Query family | GSC evidence | Target URL | Action |
|---|---|---|---|
| "how far is AlUla from Madinah" EN+AR | about 600 impressions, positions 8-11 | /blog/madinah-to-alula-by-road-guide/ | Done: answer-first title, booking hook in description (live). Watch rank. |
| "how far is AlUla from Hail / Yanbu / Tabuk / Jeddah / Riyadh" EN+AR | about 30 variants, 150+ impressions, positions 5-13 | NEW /blog/how-far-is-alula-from-saudi-cities/ | Done locally (section 6). Route pages stay the booking pages. |
| Riyadh-Jeddah "by car / by road" | 80+ impressions, positions 8-12 | riyadh-to-jeddah guide and route | Pending: check snippet wording after one more week of data |
| "dammam to madinah distance by road", "dammam to kuwait time on car" | 8 and 6 impressions, positions 9.8 / 9.7 | existing route pages | Monitor |
| "airport transfers saudi arabia" | position 53 | homepage | Needs authority, not on-page work |

## 4. New page opportunities

Done 2026-12-10: Jeddah-Tabuk, Taif-Abha, Abha-Jazan, Madinah-Hail, Riyadh-Najran (EN+AR, live) and the AlUla distance guide (EN+AR, local).
Candidates only after impressions appear: Jeddah-Hail, Makkah-Abha, Riyadh-Al Baha, Taif-Al Baha. No reverse-direction pages without query evidence (cannibalization risk).

## 5. Verification log

| Date | Task | Result |
|---|---|---|
| 2026-12-10 | Five premium routes + 13 inbound links | production build OK, audit 512 URLs all 0, live 10/10 URLs 200, 20 sitemap entries (commit 775dd93, live) |
| 2026-12-10 | Madinah-AlUla guide descriptions | tests pass, live (commit 41f7230) |
| 2026-12-10 | IndexNow | 12 URLs accepted, HTTP 200. Accepted is not indexed, and Google does not use IndexNow. |
| 2026-12-10 | Audit of the 12 URLs (live) | all 12: 200, self-canonical, robots index/follow, in sitemap, 1 H1, 6 hreflang tags, JSON-LD present, 1,790-2,130 words, 6+ inbound links (guides 11). Titles 51-60 chars with brand, descriptions 142-175. |
| 2026-12-10 | GA4 event audit | docs/GA4-TRACKING-SETUP.md |
| 2026-12-10 | Redirect chain | docs/REDIRECT-CHAIN.md: all variants end at https://www.ridesaudi.com/en/ with 200 |
| 2026-12-10 | AlUla distance guide + price rows | tsc clean, blog and seo tests pass, build OK, audit 514 URLs all 0, EN/AR 200 with self-canonical, linked from hub and 6 pages (local, not pushed) |

Known test failures in a clean checkout: enquiry/CRM/PDF tests need Supabase env; unrelated to content changes.

## 6. Completed tasks

1. Five premium long routes (live, 775dd93). Distances from OpenStreetMap routing, city centre to city centre, 2026-12-10.
2. Meta description booking hook on the Madinah-AlUla guide (live, 41f7230).
3. IndexNow for 12 URLs.
4. GA4 event audit and exact configuration instructions (docs, local).
5. Redirect chain investigation and recommendation (docs, local).
6. URL-by-URL audit of the 12 submitted URLs (this file, section 5).
7. **AlUla distance guide** (`src/content/blog/alula-distance-hub.ts`, EN+AR): one table with road distance and driving time from Tabuk, Madinah, Yanbu, Hail, Jeddah, Riyadh, Dammam; every figure copied from the matching route page; links to each route, the AlUla tourism page and the AlUla airport page; six inbound links added from the AlUla route pages. Risk: it competes with the route pages for the same distance queries; the Madinah queries stay with the existing Madinah guide. Review in 4 weeks: if the route pages lose rank, add a canonical-style differentiation or fold the table into the pages.
7b. **AlUla distance guide strengthened (2026-12-11, local):**
   - Found a real inconsistency: the live Madinah guide FAQ gave Yanbu 362 km / 4 h 43, Tabuk 3 h 12 and Hail 5 h 28, while the route pages say 359 km / 4 h 39, 298 km / 3 h 29 and 428 km / 5 h 11. The FAQ now uses the route-page figures and points to the new guide.
   - Still different, left as is: the AlUla tourism page table (src/content/gsc-growth.ts) and one Arabic row in enrich-batch5.ts keep the 24 Nov "to AlUla Old Town" readings (Yanbu 362, Tabuk 3 h 12, Hail 5 h 28). I could not re-measure them, so they need the owner or a fresh Google Maps check to pick one set. The guide carries a note that start and end points differ between pages.
   - Added the spelling variants Search Console shows: "Al Ula / Medina" (EN) and "حايل" (AR) as FAQ wording, plus a Madinah FAQ that points to the Madinah guide (which keeps the Madinah queries).
   - Reciprocal link: the Madinah guide now lists the distance guide as a related guide.
   - Verified: tsc clean, 25 tests pass, production build OK, audit 514 URLs all 0.
   - Cannot measure yet: the guide is not deployed, so Search Console has no data for it. Check impressions and position 2 and 4 weeks after deploy.
7c. **GSC read 2026-12-11 and homepage guide links (local, not deployed):**
   - GSC, 3 months: 53 clicks, 4,087 impressions, CTR 1.3% (was 49 / 3.46K on 9 Dec). Still almost all impressions are AlUla distance queries at positions 8-11; Arabic Jeddah-AlUla queries ("كم ساعة", "المسافة بين جدة والعلا") sit at positions 23-32 (about 90 impressions) even though the page titles already answer them, so the limit is authority, not wording.
   - Crawl depth check on the live site (`/en/` and `/ar/` each: 257 URLs, 1 at depth 0, 96 at 1, 152 at 2, 8 at 3; none deeper, none unreachable; every URL has 4+ internal links, median 12). Internal structure is not what keeps 174 URLs uncrawled; that is crawl demand.
   - The homepage linked only to the guide hub, so the guides that earn the impressions were 2 clicks deep. Added a "Road guides" row under the popular routes on the homepage (EN+AR) linking the Madinah-AlUla guide, the AlUla distance guide and the Riyadh-Jeddah guide (`src/components/Intercity.tsx`, `guidesTitle` in messages). Verified: tsc clean, build OK, audit 514 URLs all 0, links present in both languages, layout checked.
   - Rejected for now: a Saudi road-distance reference page. The route pages disagree slightly across directions (Riyadh-Jeddah 955 vs Jeddah-Riyadh 950, Jeddah-Madinah 404 vs Madinah-Jeddah 400, Dammam-Riyadh 400 vs Riyadh-Dammam 410), so a single table would expose the mismatch. It needs one measured dataset first.
   - Not built, weak evidence: a Riyadh-to-Jeddah satha route page (one query, 20 impressions, position 44; the heavy city pages already cover it).
7d. **Intent-based quote forms (2026-12-11, local, not deployed):** the generic 3-field hero form is replaced by six forms (airport, city-to-city, chauffeur, corporate, event, Hajj and Umrah) with 5 to 6 fields each, route pre-fill, generated WhatsApp message, instant validation, sticky-bar scroll to the form, home hero tabs. Full strategy, wireframes, design system and Tailwind reference: `docs/FORMS-UX-STRATEGY.md`. Verified: tsc clean, build OK, audit 514 URLs all 0, 13 new tests pass, visual check on phone and desktop in English and Arabic. Not verified: a real stored submission (no database locally). Review on a preview deployment before pushing to `main`; measure `quote_form_start` to `generate_lead` by `intent` after 2 to 4 weeks.
8. Price table rows added (still empty) for the seven route pages that were missing from `PRICE_FROM`, so prices will show on them once the owner supplies numbers. Nothing is published while all values are null.

## 7. Pricing: exact pages needing price content

- `src/content/prices.ts` has 94 route/airport/cross-border keys, all `null`. Production shows nothing until values exist. **Owner must supply the lowest one-way SAR price per vehicle (sedan, GMC, Staria) per page.**
- Not in the table (no price slot): Jordan pages (priced via the separate Jordan pricing file; see docs/jordan-pricing-implementation.md), the Amman, Petra, Wadi Rum and Aqaba pages, `private-intercity-chauffeur`, `neom-to-aqaba`, `tabuk-to-amman`, `tabuk-to-aqaba`, `umluj-to-aqaba`, `duba-to-aqaba`, `haql-to-aqaba`, `riyadh-to-amman`.
- Highest value to price first (from demand): Madinah/Hail/Jeddah/Riyadh/Yanbu/Tabuk to AlUla, Jeddah-Makkah, Jeddah-Madinah, Makkah-Madinah, Riyadh-Dammam, Riyadh-Jeddah.
- Quotation-focused alternative already on every page: "quotation is per vehicle, confirms car, driver plan and time". No indicative prices are shown anywhere and none were invented.

## 8. Blocked tasks and exact owner actions

1. **GA4 key events** (waiting for approval to do it, or do it yourself): see docs/GA4-TRACKING-SETUP.md section 3. Mark `generate_lead` and `whatsapp_click`. Do not mark `phone_click`: the site has no tel: links, so it can never fire.
2. Register custom dimensions and link Search Console (same file, steps B and C).
3. Redirect chain: no change needed; optional steps in docs/REDIRECT-CHAIN.md.
4. Route prices from the owner (section 7).
5. Google Search Console Request Indexing: retry later; log in docs/leads/INDEXING_QUEUE_2026-11-29.md.
6. Deployment of the local commits: waiting for owner review.

## 9. Next task (resume here)

After the GA4 key events are on and 7 days of data exist: read `generate_lead` by `page_group` and `service`, and decide which route pages need CTA changes. Do not redesign pages before conversion data exists.
Next content candidate once Search Console shows impressions on the new routes: strengthen whichever of the five new route pages gets impressions first.
