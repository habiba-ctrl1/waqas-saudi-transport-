# RideSaudi master business audit (Phase 1, 15 Dec 2026)

Written for the owner's master brief of 14 Dec 2026. It builds on, and does not repeat, the earlier reports:
`reports/GSC-DIAGNOSIS.md`, `reports/90-DAY-SEO-ROADMAP.md`, `reports/INDEXATION-AUDIT.csv`,
`reports/QUALIFIED-LEADS-PLAN-2026-12-14.md`, `docs/RIDESAUDI-COMPETITOR-GAP-ANALYSIS.md`, `docs/GA4-TRACKING-SETUP.md`,
`docs/RIDESAUDI-CONVERSION-AUDIT.md` and `docs/missing-business-info.md`.

Labels used below: **Verified** (read from a named source, with date), **Estimate**, **Recommendation**.

## 0. The one-paragraph answer

RideSaudi does not have a page problem. It has 514 URLs (257 EN + 257 AR) covering 96 intercity routes, 29 cross-border
routes, 12 airport pages, 20 city pages, Umrah, chauffeur, luxury and fleet pages. Every one returns 200, is
self-canonical and is in the sitemap (verified, 14 Dec). The site is about five weeks old in Search Console, has almost no
links from other websites, and Google has not yet fetched 163 of its URLs, including the main booking pages. Adding more
pages now spreads the same small crawl budget thinner. The work that moves qualified leads in the next 90 days is:
get the existing money pages crawled and trusted (links, Google Business Profile, faster server), show the facts buyers
compare (a "from" price, seats and bags, reply time, reviews), and sort incoming leads so private-transfer buyers get
answered first. New pages are added only where official data and real demand justify them; this audit names the few
that qualify (Abha and Jazan airports first).

## 1. Business model (as understood)

- RideSaudi is a lead-generation and booking-enquiry brand for pre-booked private transport in Saudi Arabia and
  selected neighbouring countries. Enquiries arrive by form and WhatsApp; the team quotes and books the trip with an
  independent transport partner. The site never claims an own fleet or employed drivers (checked in `CLAUDE.md` and
  `SEO-RULES.md`).
- It sells one private vehicle per party. Shared seats, buses and per-person fares are not offered. This is already
  stated on the home hero, in the service copy ("RideSaudi does not sell shared seats or combine separate bookings in one
  car") and on the quote form ("Private car with a driver, never shared"). Verified in `messages/en.json`, 15 Dec.
- Revenue is the margin between the customer's price and the partner's cost. The task card records one confirmed
  booking so far. No revenue, margin or partner-cost figures exist in the repository, so none are used here.

## 2. Current website architecture (verified, repository at commit 3a70127)

- Next.js App Router with `next-intl` (EN/AR), content in typed registry files under `src/content/`, one catch-all route
  `src/app/[locale]/[...slug]/page.tsx` that renders every service, route, airport, city and fleet page.
- Hosting: Hostinger Node.js app since 13-14 Dec 2026 (Vercel paused the project on 12 Dec). DNS on Cloudflare. Merging
  to `main` publishes the site.
- Lead path (since the 15 Dec booking form redesign on `main`): one EN/AR `BookingForm` on every page, with vehicle
  cards (Sedan, SUV/GMC, Staria, Not sure) and no pickup time; it posts to
  `/api/enquiry`; the lead is stored in Postgres (Drizzle schema `inquiries`) with first-touch attribution (utm, gclid,
  landing page, referring host), a completeness check, and an alert email. WhatsApp links everywhere.
- CRM: `/admin` with dashboard, inquiries, customers, quotations, receipts, partners and settings. Status flow
  new -> waiting_for_details -> checking_availability -> preparing_quotation -> quotation_sent -> accepted/booked, or lost.
- Analytics: GTM + GA4 events already implemented (`src/lib/analytics.ts`): quote_form_view/start/submit/success,
  generate_lead (once per session), inquiry_complete/incomplete, whatsapp_click, phone_click, email_click,
  vehicle_selection, each with a `page_group` (route, airport, cross_border, city, umrah, chauffeur, vehicle, guide...).
  Test visits with `?rs_test=1` send nothing.
- Technical SEO: sitemap index with 514 URLs, `robots.ts`, `llms.txt`, hreflang en/ar/x-default on every page, 0
  duplicate titles, every URL at least 700 words and 3 internal links (verified crawl, 14 Dec).

## 3. Page inventory (verified from `reports/INDEXATION-AUDIT.csv`, 514 URLs)

| Group (EN count, each has an AR twin) | Pages | Not yet crawled by Google (EN+AR) |
|---|---|---|
| Intercity routes (`/services/intercity-transfers/`) incl. 29 cross-border routes | 96 | 43 |
| City pages (`/services/city-transport/`) | 21 | 13 |
| Heavy transport and recovery | 20 | 9 |
| Airport transfers (12 airport pages + 5 service variants) | 17 | 17 |
| Umrah transport | 12 | 9 |
| Event, group, special, tourism, chauffeur | 33 | 26 |
| Cross-border country hubs | 6 | 6 |
| Fleet (5 vehicle pages + hub) and luxury (5) | 11 | 4 |
| Blog and guides | 34 | about 30 |
| Home, contact, legal, partner sign-up | 7 | 4 |

Airport pages that exist: Riyadh (RUH), Jeddah (JED), Madinah (MED), Dammam (DMM), Taif (TIF), AlUla (ULH), Qassim
(ELQ), Al Ahsa (HOF), Tabuk (TUU, with a NEOM Bay section), Yanbu (YNB), plus Queen Alia and Aqaba in Jordan.

## 4. SEO baseline (verified: Search Console, read by the owner's account 12 and 14 Dec 2026)

| Metric (28 days to 11 Dec) | Value |
|---|---|
| Clicks | 78 |
| Impressions | 6,322 |
| CTR | 1.2% |
| Average position | 18.6 |
| Indexed | 497 (sitemap URLs plus old redirecting forms) |
| Discovered, not crawled | 163 |

- About 2,500 impressions are AlUla distance questions at positions 8-11 (informational, low buying intent).
- Commercial queries rank 40-90: airport transfers saudi arabia (55), jeddah airport transfer (62), jeddah airport to
  makkah (48). Best commercial rank seen: "limousine riyadh" at 8.4.
- Search Console history starts about 7 Nov 2026, so 3-month and 6-month comparisons do not exist yet.
- **Not available in this audit:** live Search Console data (no Search Console connection in this workspace; Ahrefs is
  on the Free plan, which has no Search Console or keyword data; Rampify holds only taxisaudiarabia.com). The connected
  Gmail is the Taxi Saudi Arabia inbox: it holds Search Console and GA4 report mails for taxisaudiarabia.com only, none
  for ridesaudi.com (searched 15 Dec). GA4 was last read on 9-10 Dec: 0 key events at that time.

## 5. Lead generation baseline

- **Verified:** one confirmed booking (task card, 14 Dec). The CRM database is production-only; this audit could not read
  lead counts, sources or the share of shared-ride requests.
- **Verified:** the earlier lead loss (database failure with no email fallback) was fixed in code
  (`docs/RIDESAUDI-CONVERSION-AUDIT.md`).
- **Verified:** today the CRM records completeness ("complete details" / "incomplete") but not buying intent. A
  shared-seat request with full details is marked "complete" and looks like a good lead.
- **Owner report (14 Dec message):** some enquiries ask for shared or cheap rides.

## 6. Conversion tracking

Events are implemented and documented. What is missing is owner-side configuration:
1. Mark `generate_lead` and `whatsapp_click` as key events in GA4 (decided 10 Dec, `GA4-ADDENDUM-2026-12-10.md`).
2. Link GA4 to Search Console.
3. A "qualified lead" signal does not exist anywhere. GA4 cannot know it (it is decided after the enquiry), so it must
   come from the CRM. See opportunity 4.

## 7. Technical issues

| Issue | Evidence | Owner or code |
|---|---|---|
| Server response 1.1-2.1 s on Hostinger (measured from Pakistan, 14 Dec) | GSC-DIAGNOSIS.md | Owner: Cloudflare proxy with HTML caching |
| 163 URLs never crawled | Search Console | Links (done in PR #1), authority, faster server |
| PR #1 not merged: 67 links from crawled pages to 38 uncrawled pages, lead grading | GitHub | Owner merge |
| No genuine vehicle photos, no OG images on many pages | missing-business-info.md | Owner assets |
| Booking-form leads were emailed as "incomplete" because the form leaves pickup time as TBC by design | `deliver.ts` re-checked without the form's rule | Fixed in PR #1 (16 Dec) |

No broken canonicals, noindex, duplicate titles, redirect chains or hreflang errors were found in the 14 Dec crawl.

## 8. Competitors (read 14-15 Dec 2026; qualitative, no traffic figures measured)

| Competitor | What they show that RideSaudi does not |
|---|---|
| umrahtransit.com | "From" fares per vehicle (Jeddah Airport to Makkah from SAR 350, Makkah to Madinah from SAR 550, Jeddah Airport to Riyadh from SAR 1,700), 79 published reviews, 90 minutes free airport waiting, captain name and plate sent before pickup, "never shared" |
| saudiprivatetransfers.com | 13 airport pages incl. Abha, Jazan, Hail, Red Sea, NEOM; cross-border to 8 countries; quote and WhatsApp only, no prices; "One vehicle for your group, with no other passengers" |
| saudicabco.com | Online checkout with payment; seats and bags per vehicle (Camry 4/3, GMC Yukon 6/4, Staria 6/2); free cancellation up to 48 h; no WhatsApp; no cross-border |
| chauffeurserviceksa.com | Daily "from" rates SAR 250-700 by vehicle; claims of TGA licence, 4.9 rating, client logos (not verified by us) |
| taxiserviceksa.com | Full-day SAR 450-600 (Camry) and SAR 900-1,400 (GMC Yukon XL); "we confirm within 30 minutes" |
| Blacklane, OneClickDrive | Global brands; "price on request" for GMC with driver |

Weaknesses RideSaudi can use: most competitors have no Arabic route pages (RideSaudi has an Arabic twin for every page);
none of the reviewed sites combines Arabic pages, cross-border coverage and a quick WhatsApp quote; several claim
licences and ratings that buyers cannot check. RideSaudi's gaps against them: no price, no seat/bag counts, no reviews,
no stated reply time, no free-waiting or cancellation terms.

## 9. Airport inventory (official source: GACA operations report, Feb 2025; names and IATA codes cross-checked against the Wikipedia list of airports in Saudi Arabia)

GACA reports on 27 airports in three groups. Group 1 is the largest airports.

| GACA group | Airport | IATA | RideSaudi page | Recommendation |
|---|---|---|---|---|
| 1 | King Khalid International, Riyadh | RUH | Yes | Improve (prices, waiting terms) |
| 1 | King Abdulaziz International, Jeddah | JED | Yes | Improve |
| 1 | King Fahd International, Dammam | DMM | Yes | Improve |
| 1 | Prince Mohammad bin Abdulaziz, Madinah | MED | Yes | Improve |
| 1 | **Abha International** | AHB | **No** (city page only) | **Build first**, if a partner covers Abha |
| 1 | **King Abdullah bin Abdulaziz, Jazan** | GIZ | **No** (city page only) | **Build second**, if a partner covers Jazan |
| 2 | Taif, AlUla, Qassim, Al Ahsa, Tabuk, Yanbu | TIF ULH ELQ HOF TUU YNB | Yes | Keep |
| 2 | Ha'il International | HAS | No (city page) | Backlog: Madinah-Hail page is climbing in GSC; revisit when crawled |
| 2 | Red Sea International | RSI | No | Backlog: luxury resort traffic, but transfers are mostly arranged by the resorts; needs partner proof |
| 2 | NEOM Bay | NUM | Section on Tabuk page | Keep as section (restricted area, small schedule) |
| 2 | Najran, Arar, Al Qaisumah (Hafar Al Batin), Al Jouf | EAM RAE AQI AJF | No | Backlog |
| 3 | Gurayat, Turaif, Bisha, Dawadmi, Al Baha, Rafha, Wadi Al Dawasir, Sharurah | | No | No page: low demand; city pages cover Al Baha |

Every new airport page follows the existing quality gate (at least 5 verified local facts, distances read from Google
Maps on the day, no airline schedules, no invented vehicles or prices).

## 10. Location, route, cross-border and vehicle gaps

- **Locations:** 20 city pages exist, including Riyadh, Jeddah, Makkah, Madinah, Dammam, Khobar, Dhahran, Jubail,
  Al Ahsa, Yanbu, Abha, Jazan, Tabuk, Hail, Najran and Al Baha. Missing: Taif (only a tourism page). NEOM and Red Sea
  are better as sections than pages (no stable demand, restricted areas). Recommendation: no new city pages until the 13
  uncrawled city pages are crawled; Taif city page is the one candidate.
- **Routes:** all 15 primary routes in the brief already have EN and AR pages, both directions where the brief lists
  both (checked against the sitemap audit, 15 Dec). The 14 Dec additions already pushed the count past the roadmap's own stop rule.
  Recommendation: stop adding routes; improve the 15 primary routes with prices and vehicle facts once the owner
  supplies them.
- **Cross-border:** 29 routes exist (Bahrain, Qatar, Kuwait, UAE, Jordan). Missing from the brief's list: Jeddah to
  Amman, Jeddah to Dubai, Jubail to Kuwait, Khobar to Bahrain. Khobar-Bahrain is the same causeway as Dammam-Bahrain
  and belongs on that page as a section. The other three need partner and border confirmation first
  (`docs/cross-border/` has the earlier research).
- **Vehicles:** 5 fleet pages (sedan, GMC Yukon, Suburban, Tahoe, Staria) and 5 luxury pages exist. Keyword data
  (Rampify/DataForSEO, 14 Dec) showed no measurable volume for vehicle-with-driver terms in Saudi Arabia: people search
  the trip, then pick the car. So the vehicle belongs on the route pages and the form (the booking form's vehicle cards), not in more
  vehicle pages. Only the Staria (7 passengers, 10+ bags) has owner-confirmed capacity.

## 11. Lead quality problems and the fix

1. Nothing sorts leads by buying intent. Proposed grades, computed on the server from what the customer typed:
   - **A, high intent:** route, date, passengers and contact complete, private vehicle.
   - **B, medium:** private request but details incomplete, or a quote-only question.
   - **C, low:** asks for a shared seat, per-person fare, carpool or "cheapest", in English or Arabic.
   - **D, invalid:** job seekers, driver recruitment, SEO or link sellers, or empty spam.
   The grade goes into the CRM record and the alert email, so staff answer A first. Staff still set the final status.
2. The site does not tell price-only visitors what to expect, so they ask. A "from" price per route (owner-approved)
   filters them before they write.
3. There is no reply-time promise. Competitors say "within 30 minutes".

## 12. Top 20 opportunities, ranked by expected effect on qualified leads (Recommendation)

| # | Opportunity | Who | Effort | Why |
|---|---|---|---|---|
| 1 | Merge PR #1 (links to 38 uncrawled booking pages, lead grading) | Owner | Minutes | Biggest crawl lever already built |
| 2 | Cloudflare proxy with HTML caching in front of Hostinger | Owner | 1 h | 1-2 s server time slows Google's crawl |
| 3 | Approve "from" prices for the 15 primary routes and 4 main airports | Owner | 1 h | Competitors show them; filters price-only leads |
| 4 | Lead grading A/B/C/D in CRM and alert email | Claude | 1 day | Staff answer paying leads first; measures shared-ride share |
| 5 | Google Business Profile for RideSaudi (if eligible) | Owner | 2 h + verification | Local trust and Maps visibility; reviews |
| 6 | Mark generate_lead and whatsapp_click as GA4 key events; link GA4 to Search Console | Owner | 15 min | Without it no conversion can be measured |
| 7 | Request indexing for the top 10 money URLs (EN + AR) | Owner | 20 min/day | Google showed a captcha to Claude on 14 Dec |
| 8 | Collect genuine reviews after each completed trip (review-request flow exists in code) | Owner | Ongoing | Every competitor shows reviews |
| 9 | Confirm seats and bags for Sedan and GMC Yukon class | Owner | 10 min | Buyers compare it; only Staria is confirmed |
| 10 | Publish a reply-time promise and airport waiting terms, if true | Owner + Claude | 1 h | Competitors' strongest trust lines |
| 11 | Abha airport page (AHB, GACA group 1) | Claude, after partner check | 1 day | Largest airport without a page |
| 12 | Jazan airport page (GIZ, GACA group 1) | Claude, after partner check | 1 day | Same |
| 13 | Lead-quality dashboard tiles (grade counts, shared-ride share, source pages) | Claude | 1 day | The KPI the brief asks for |
| 14 | Weekly report template in `docs/weekly-reports/` filled from GSC, GA4 and CRM | Claude, needs access | 2 h/week | Needs GSC and GA4 access for this workspace |
| 15 | Backlinks: hotel and travel-agency partner pages, Umrah agents, chamber directories | Owner + Claude drafts | Ongoing | 0 backlinks is the root cause |
| 16 | Google Ads test on "chauffeur service riyadh" and Jeddah airport to Makkah (Arabic) | Owner budget | SAR budget | CPC about USD 2.35; fastest qualified leads while SEO grows |
| 17 | Khobar-Bahrain section on the Dammam-Bahrain page | Claude | 2 h | No new URL needed |
| 18 | Taif city page | Claude | 1 day | Only major city without one |
| 19 | Vehicle photos of real partner cars (with permission) | Owner | Ongoing | Trust and image search |
| 20 | Cross-border: Jeddah-Amman, Jeddah-Dubai, Jubail-Kuwait, after partner confirmation | Owner then Claude | 1 day each | Higher-value trips, but feasibility first |

## 13. Phased plan (what changes from the brief's order)

- **Phase 1 (this document):** done, except live GSC/GA4/CRM numbers (access missing, listed below).
- **Phase 2-3 next (code, on a branch, nothing goes live without the owner's yes):** lead grading (opportunity 4), then
  dashboard tiles (13), then the Khobar section (17).
- **Done on 15 Dec (branch `claude/ridesaudi-qualified-leads`, not live):** lead grading A-D in `src/lib/lead-quality.ts`.
  Each passenger enquiry gets a grade line in the CRM record ("Lead grade: C (asks for a shared seat, per-person fare
  or the cheapest ride)"), a GRADE tag in the alert email, and C/D grades show in the email subject. Covered by
  `tests/lead-grade.test.ts` (25 English and Arabic cases, including "child seat" and "hiring a GMC" staying grade A).
  Verified 16 Dec after the owner's yes to install packages: 226 tests pass (incl. database tests on a local
  Postgres), type check and lint clean, `next build` succeeds, and all 134 crawl links (67 x EN/AR) are in the built HTML.
  Limit: the new booking form has no free-text field, so grade C (shared seat) mostly catches older forms and text typed
  into the place fields; WhatsApp chats are not graded.
- **Phase 4:** Abha and Jazan airport pages once the owner confirms a partner covers them.
- **Phases 5-8:** held until fewer than 50 money URLs remain uncrawled, except fixes to existing pages.
- **Weekly:** report in `docs/weekly-reports/` once Search Console and GA4 access exist here.

## 14. Access needed from the owner (blockers)

| Missing | Why | How |
|---|---|---|
| Search Console for ridesaudi.com in this workspace | Live keyword and page data | Connect GSC to Rampify for ridesaudi.com, or upgrade Ahrefs to Lite, or forward the inforidesaudi mailbox's Search Console mails |
| GA4 read access | Key events, conversions by page | Add the workspace's account as Viewer, or share exports |
| CRM lead export (no names or phones needed) | Lead quality baseline | Export of status, service, pickup, dropoff, source page, notes |
| Prices, seat/bag counts, partner coverage for Abha and Jazan | Pages that convert | Owner facts |

Sources: GACA operations report Feb 2025 (gaca.gov.sa), Wikipedia "List of airports in Saudi Arabia", the competitor home
pages named in section 8 (read 14-15 Dec 2026), and the repository reports named at the top.
