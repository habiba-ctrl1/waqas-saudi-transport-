# Implementation log

## 2026-12-13/14 – hosting recovery (no code change)
- Vercel paused the project (402, Hobby limit). The site now runs as a Hostinger Node.js web app from GitHub `habiba-ctrl1/waqas-saudi-transport-` `main` (an import of `habibaasghar/saudi-transport` at 6dc8cc9).
- Env: `ridesaudi-website/.env.local` values plus `NEXT_PUBLIC_SITE_URL`. Lead alerts now go through Gmail SMTP, not Resend.
- DNS back on Cloudflare: A `@` 194.5.156.51; `www` CNAME to `ridesaudi.com`; ImprovMX MX; Resend inbound MX removed at the owner's request.
- Verified live: 514/514 sitemap URLs 200; test enquiry RS-2612-0034 accepted and its alert reached the inforidesaudi Gmail inbox.

## 2026-12-14 – SEO pass (branch claude/ridesaudi-seo-growth-b54a34)
| File | Change |
|---|---|
| src/content/gsc-2026-12-14.ts (new) | Distance-first title, description and answer: riyadh-to-hafar-al-batin (about 500 km / about 6 h; body + FAQ, new "how far" FAQ), riyadh-to-tabuk (1,273 km, body figure already there), riyadh-to-amman (1,440 km, body figure already there). EN + AR. |
| src/content/route-makkah-to-dammam.ts (new) | New route page Makkah to Dammam, EN + AR, with a table, checklist and 5 FAQs; links added from dammam-to-makkah, city-transport/makkah and city-transport/dammam. |
| src/content/registry.ts | Registers both. |
| src/content/images.ts, prices.ts, route-prefill.ts | Entries for makkah-to-dammam (Makkah image, empty price slot, form prefill). |
| reports/* | GSC-DIAGNOSIS.md, INDEXATION-AUDIT.csv (514 URLs), CTR-OPTIMIZATION.csv, ROUTE-PRIORITY.csv, 90-DAY-SEO-ROADMAP.md, this log. |

Sources: Riyadh–Hafar Al Batin from Rome2Rio (road 507.7 km, 6 h 08) and Arabic distance sites (about 497 km), published as "about 500 km". Wikipedia's 430 km is straight-line and is only mentioned as such. The Makkah–Dammam figure reuses the Google Maps reading from 4 Dec for the same road. No prices, capacities or availability were added.

Validation (local production build, `next start`):
- `tsc --noEmit` clean.
- vitest: 148 passed; the same 10 DB tests fail with and without this change (they need `DATABASE_URL`).
- `next build` OK.
- 6 changed or new URLs: 200, self-canonical, index/follow, hreflang en/ar/x-default, FAQPage + Service + BreadcrumbList schema.
- makkah-to-dammam is in `sitemaps/routes-en.xml` with lastmod 2026-12-14 and is linked from 3 pages.

GSC actions:
- Indexing requested for /en/services/intercity-transfers/makkah-to-madinah/.
- Further requests were blocked by a Google reCAPTCHA (Claude does not solve these).

**Not deployed.** Hostinger builds from `habiba-ctrl1/waqas-saudi-transport-`, and this PC's GitHub login (habibaasghar) gets 401 there.

## 2026-12-14 (pass 2) – distance-first titles + 2 new Eastern Province routes
Evidence: GSC query report, 28 days to 11 Dec (read 14 Dec).
| File | Change |
|---|---|
| src/content/gsc-2026-12-14b.ts (new) | Titles (EN + AR) now lead with the distance already sourced in each body: riyadh-to-jeddah, jeddah-to-riyadh, jeddah-to-dammam, jeddah-to-al-baha, jeddah-to-yanbu, dammam-to-kuwait-city, riyadh-to-manama, tabuk-to-amman. New descriptions for jeddah-to-dammam and jeddah-to-yanbu, which had no figure. No new facts. |
| src/content/routes-2026-12-14.ts (new) | New pages dammam-to-yanbu (about 1,450 km, 13–14 h; Rome2Rio 1,456 / Air Miles 1,453; consistent with our Dammam–Madinah 1,227 + Madinah–Yanbu 246) and dammam-to-abha (about 1,330–1,355 km, 15–16 h; Rome2Rio 1,354 / Air Miles 1,331). EN + AR. Links from dammam-to-madinah, madinah-to-yanbu, riyadh-to-abha, city-transport yanbu/abha/dammam. |
| registry.ts, images.ts, prices.ts, route-prefill.ts | Wiring for both new pages. |

Validation:
- `tsc` clean; vitest 148 passed, with the 10 DB-only failures unchanged; `next build` OK.
- 14 checked URLs return 200 with a self-canonical and index, follow.
- New pages are in `routes-*.xml` and linked from 6 pages.
- Titles are 48 characters or fewer, enforced by the test.

## 2026-12-14 (pass 3) – 12 more distance-first titles, Riyadh–Al Ahsa distance, new Jeddah to Al Ahsa
| File | Change |
|---|---|
| src/content/gsc-2026-12-14c.ts (new) | Titles (EN + AR) lead with the figure already sourced in each body: riyadh-to-madinah 826 km, madinah-to-riyadh 823 km / about 8 h, jeddah-to-taif + taif-to-jeddah 171 km / about 2 h, al-ahsa-to-doha 262 km, riyadh-to-dammam 410 km / about 4 h, riyadh-to-makkah 871 km / about 9 h, makkah-to-taif 89 km, riyadh-to-hail 624 km, riyadh-to-abha 880–950 km, jeddah-to-abha 620–700 km. riyadh-to-al-ahsa had no distance: added about 325 km / 3–3.5 h to the title, description and a new FAQ (himmera 323 km / 2 h 56; daytrip 328 km / 3 h 30). |
| src/content/route-jeddah-to-al-ahsa.ts (new) | New page Jeddah to Al Ahsa, about 1,270 km / about 12 h (himmera 1,273 km / 11 h 47; consistent with 950 + 325 km). EN + AR. Links from jeddah-to-dammam, riyadh-to-al-ahsa, city-transport/al-ahsa. Evidence: "كم ساعة من جدة إلى الأحساء بالسياره" 3 impressions, pos 18.7. |

Considered and skipped: a Taneem / Masjid Aisha page (already covered by umrah-transport/miqat-transfers) and Al Ahsa to Abha (too close to Dammam to Abha).

Validation:
- `tsc` clean; vitest 164 passed, with the 10 DB-only failures unchanged; `next build` OK.
- 20 checked URLs return 200 with a self-canonical.
- The new page is in the sitemap and linked from 3 pages.

## 2026-12-14 (pass 4) – car transport Riyadh to Jeddah + 3 distance titles
| File | Change |
|---|---|
| src/content/pass4-2026-12-14.ts (new) | New heavy page `recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah` (EN + AR), "سطحة من الرياض إلى جدة": 20 impressions, position 44, the largest unaddressed query. It covers both directions and uses only the service and corridor already offered on car-transport-between-cities, with the site's 955 km / 871 km car figures. No prices, transit times or new capability. Links from car-transport-between-cities, satha riyadh, satha jeddah and passenger riyadh-to-jeddah. |
| | Distance-first titles: jeddah-to-makkah (88 km, about 1 h), jeddah-to-madinah (404 km, about 4 h), dammam-to-doha (3.5–5 h before border time, as in its body). |
| images.ts, location-prefill.ts, registry.ts | Wiring (Jeddah image; heavy form prefilled Riyadh → Jeddah). |

Validation:
- `tsc` clean; vitest 164 passed, with the 10 DB-only failures unchanged; `next build` OK.
- 8 checked URLs return 200 with a self-canonical, index, follow and 6 hreflang.
- The new page is in `heavy-*.xml` and linked from 4 pages, with Service, FAQPage and BreadcrumbList schema.
