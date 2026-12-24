# Luxury & exotic car recovery: research, build and QA report (2026-12-20)

Branch `claude/luxury-car-recovery` (from `waqas/main` 26c0bbf). Not committed or deployed yet.

## 1. Competitor research

Five Saudi pages were read on 2026-12-20 (towriyadh.com, satha-plus.com, stha-hdrlk.com, sathaexpress.com, icartea.com guide), plus the 18-site review of 2026-11-24 (`docs/recovery-leads/RECOVERY_COMPETITOR_CONVERSION_ANALYSIS.md`). Their claims are their own and unverified. Nothing was copied.

| Site | Positioning | Methods named | Prices | Lead capture | Trust elements | Gap |
|---|---|---|---|---|---|---|
| towriyadh.com | North/west Riyadh tow; luxury sub-section | Hydraulic; no enclosed, no half-down | SAR 150 in district, SAR 200 in Riyadh | Form with optional photo; call + WhatsApp | "100% guarantee", "full insurance", 24h; AI-generated hero images | No enclosed or exotic pricing, no proof of jobs |
| satha-plus.com | Enclosed luxury (سطحة مغلقة) | Air-conditioned enclosed | None; "fixed price" claim, 3-step calculator to WhatsApp | Call, WhatsApp, calculator | 4.9 rating, trip counts (numbers conflict), dealer logos, exotic gallery | Nothing on low-clearance loading or insurance limits |
| stha-hdrlk.com | Enclosed + full-down | فل داون، سطحة مقفلة، سطحة شراع، ونش مغلق | None (price FAQ unanswered) | Phone/WhatsApp only, no form | 4.9 from 127 reviews, 24/7 | No process, no half-down, no form |
| sathaexpress.com | General recovery, bilingual | Flatbed; one enclosed image | None | Pickup / destination / service, then WhatsApp | Captioned real jobs (Urus, S63, Corvette…) | "Site being prepared" banner; no luxury page |
| icartea.com (guide, not a provider) | Riyadh–Jeddah car shipping | Open vs enclosed | Open SAR 1,200–1,800; enclosed SAR 2,500–3,500 | — | Red-flag checklist | Mixes UAE content; no hydraulic explanation |

**Gaps RideSaudi now fills:** a clear half-down vs full-down vs enclosed explanation (no competitor explains all three); a structured luxury form (make, model, condition, method, date) instead of phone-only; honest wording on insurance and availability instead of "100%" claims; vehicle-category guidance; process and handover checklist; native Arabic using the terms Saudis search.

**Gaps content cannot close (owner):** real job photos of luxury cars on hydraulic/enclosed trucks, real reviews, a call number, and published starting prices (competitors show SAR prices; RideSaudi publishes none without owner figures).

## 2. Saudi keyword research

Sources: Google autocomplete for Saudi Arabia (`gl=sa`, 70 EN/AR seeds, 2026-12-20), competitor titles/H1s, the 2026-11-24 recovery research. Search Console exports show no impressions yet for this category. **No Ahrefs plan access, so no volumes or difficulty scores are given; none were invented.**

| Query (as suggested by Google SA) | Signal | Intent | Mapped to |
|---|---|---|---|
| سطحة مغلقة + جدة / الرياض / الدمام / ابها / تبوك | Strong: many city variants | Commercial, planned | Enclosed page |
| سطحة مغلقة جدة الرياض | Route variant | Commercial, intercity | Enclosed page (route section) + Riyadh–Jeddah car transport link |
| سطحة مغلقة معارض القادسية | Dealer/showroom use | B2B | Enclosed page (showroom section) |
| سطحة هيدروليك مغلقة | Enclosed + hydraulic | Commercial | Enclosed page |
| سطحة هيدروليك فل داون (+ جدة، الرياض، الدمام) | Strong | Commercial | Main page (full-down) + existing hydraulic page |
| سطحة هيدروليك نص نزول، سطحه نص هيدروليك | Exists (this is the Saudi word for half-down) | Commercial | Main page (half-down) + hydraulic page section |
| سطحة هيدروليك + 10 cities | Strong | Urgent local | Existing hydraulic + satha city pages (unchanged) |
| نقل سيارات فاخرة | Present, no variants | Commercial | Main page |
| luxury car recovery / luxury car towing (service) | Generic, no Saudi variant | Commercial | Main page |
| car recovery riyadh / jeddah, car towing riyadh | Present | Urgent local | Existing satha city pages |
| car transport riyadh to jeddah (+ price, cheapest) | Strong | Commercial | Existing route page, now linked to enclosed |
| enclosed car transport / carrier, exotic car transport, supercar transport | Global only, no Saudi suffix | Commercial | Main + enclosed pages (English wording) |
| سطحة لمبرقيني، سطحة فيراري، سطحة بنتلي، سطحة رولز رويس، سطحة جي كلاس، سطحة نص داون | **No suggestions** | — | No pages (brand pages would be thin) |
| luxury car transport saudi, enclosed car transport saudi, flatbed tow truck riyadh | No suggestions | — | Covered inside the pages, no own URL |

Terminology check: "half-down" is not an established English industry term; the English equivalent is a tilt-and-slide (rollback) deck. Saudi Arabic uses نص هيدروليك / نص نزول for it, فل داون for full-down, and سطحة مغلقة / مقفلة (sometimes شراع for curtain-side) for enclosed. The pages use these words.

## 3. Service architecture

| URL (EN; AR under `/ar/`) | Status | Why |
|---|---|---|
| `/en/services/recovery-heavy-transport/luxury-car-recovery/` | **New, main page** | Luxury/sports/exotic owners; compares the three methods |
| `/en/services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport/` | **New** | سطحة مغلقة has its own city demand and a different job (long protected trip) |
| `/en/services/recovery-heavy-transport/satha-car-recovery/hydraulic-satha/` | Existing, extended | Already ranks for hydraulic/full-down; gains the half-down section + FAQ instead of a competing `/hydraulic-flatbed-recovery` URL |
| `/sports-car-recovery`, `/supercar-transportation`, `/luxury-car-towing` | **Not built** | No separate Saudi demand; same intent as the main page (would be thin duplicates) |
| Brand pages, city pages (Riyadh, Jeddah, Dammam…) | **Not built** | No autocomplete demand for brand + satha; city intent already served by satha city pages; partner coverage per city unconfirmed |

URL note: the brief named `/luxury-car-recovery`. The site requires `/en/` and `/ar/` prefixes and a parent → child hierarchy (SEO-RULES §5), so the page sits under the existing recovery hub, which gives it the hub's breadcrumbs and internal links. Moving it to a short top-level URL later is possible with a 301.

Internal links in: recovery hub, satha page, hydraulic page (in-text), car transport between cities (in-text), Riyadh–Jeddah car transport (in-text), heavy menu, footer, `llms.txt`.

## 4–8. What was implemented

- **Premium page layout** (`LuxuryPageView`, variant `prestige`): black/charcoal/white with a champagne accent; hero with H1, subheading, "Request a Recovery Quote" and "WhatsApp Enquiry"; quick answer; three method cards; comparison table; half-down, full-down and enclosed sections; vehicle categories (luxury, sports, supercars) with a suitability caveat; booking steps; coverage across 14 cities; checklist; related pages; FAQ; final form. All server-rendered, no animation library, logical CSS for RTL.
- **Form** (`LuxuryRecoveryForm`): name, WhatsApp, optional email, make, model, optional year, condition (6 options), pickup city + location, destination city + location, required service (4 options), preferred date, instructions, consent; honeypot, fill-time and rate limits; the enclosed page pre-selects "Fully enclosed".
- **Photos:** not uploaded through the form. Inquiries have no file storage, and adding it needs a database migration and a storage bucket in production. After sending, the customer gets a "Send car photos on WhatsApp" button with the reference. This is a follow-up if wanted.
- **API** `/api/luxury-recovery/`: same table, reference series, rate limits, acknowledgement email (if an email is given) and alert channel as the other forms; tag `LUXURY` in the alert subject.
- **CRM:** service key `luxury_car_recovery` on the inquiry; car, condition, method, pickup, destination and date in readable lines; status `new`. The bookings list gained a **Service** filter (Luxury car recovery / Heavy transport & satha / Passenger transfers) and a service tag under the vehicle column.
- **SEO/GEO:** unique titles, descriptions and H1s (EN/AR); self-canonical; hreflang; Open Graph; Service + BreadcrumbList + FAQPage JSON-LD matching visible text; no LocalBusiness (no confirmed address), no ratings, prices or insurance claims; sitemap entries automatic; `llms.txt` section added; image alt text EN/AR.

## 9. QA report

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint on changed files | Pass, 0 problems |
| Production build | Pass, 605 static pages; content registry checks (duplicates, orphans, links, Arabic) pass |
| Unit tests | 222 pass; 13 fail only because `DATABASE_URL` is not set (same as before) |
| New URLs (4) | 200 |
| Indexability audit | 578 URLs, every bucket 0 (status, robots, canonical, hreflang, inlinks, sitemap) |
| Metadata | Title, description, canonical, robots index/follow, OG image present on EN and AR |
| JSON-LD | Organization, WebSite, WebPage, BreadcrumbList, Service, FAQPage (9 EN main, 7 AR enclosed) |
| Similarity (5-word shingles) | 0.03–0.07 against the hydraulic, car transport and Riyadh–Jeddah pages (target < 0.30) |
| API | 422 for missing fields, bad year and past date; 400 honeypot; 403 foreign origin; 503 without a database |
| Form in browser | Empty submit shows errors; full submit returned **RS-2612-0056** |
| CRM lead creation | Row RS-2612-0056 in production database: `service_key luxury_car_recovery`, status `new`, car, condition, method, pickup, destination, date and source page stored. It is a TEST row ("TEST Claude - please ignore"), safe to delete |
| CRM filter SQL | Verified against the database |
| Email notification | **Not verified.** The local env has no alert-email key, so no alert was sent; production uses the same `deliverLead` path as the other forms. Verify after deploy with a live test |
| WhatsApp CTAs | Hero, quote section and post-submit buttons open wa.me/966538547672 with a luxury message; sticky bar reuses it (`data-wa-heavy`) |
| Mobile 375 px | No horizontal overflow; EN and AR checked |
| Arabic | RTL layout, Arabic breadcrumbs, form labels, FAQ, schema `inLanguage: ar` |
| Old number | `3544560` appears nowhere |
| Not done | Live deploy test, Rich Results Test (needs public URL), Core Web Vitals field data |

## 10. Files changed

New: `src/content/heavy/luxury.ts`, `src/components/LuxuryPageView.tsx`, `src/components/LuxuryRecoveryForm.tsx`, `src/lib/luxury-recovery.ts`, `src/app/api/luxury-recovery/route.ts`, `src/app/lux.css`, this report.

Edited: `src/content/registry.ts` (register pages), `src/content/types.ts` (variant `prestige`), `src/app/[locale]/[...slug]/page.tsx` (premium view), `src/content/images.ts` (hero image), `src/lib/nav.ts` and `src/components/Footer.tsx` (menu/footer links), `src/app/llms.txt/route.ts`, `messages/en.json` and `messages/ar.json` (`lux` strings), `src/server/services/inquiry.ts` and `src/app/admin/(app)/inquiries/page.tsx` (CRM service filter and tag).

## Owner confirmations needed before claiming more

1. Which partners actually have half-down, full-down and enclosed trucks, and in which cities.
2. Whether any partner offers written insurance cover during transport (the pages promise none).
3. Real photos of luxury cars on your partners' hydraulic and enclosed trucks (the only photo is a 572 px web image of an open deck; there is no enclosed photo).
4. Starting prices, if you want them shown (competitors show SAR figures).
5. Whether you want photo upload in the form (needs a database migration and a storage bucket).
6. Delete test row RS-2612-0056 from the CRM.
