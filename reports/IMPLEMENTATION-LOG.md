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
