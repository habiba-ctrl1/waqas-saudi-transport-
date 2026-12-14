# GSC diagnosis – ridesaudi.com

Property: `sc-domain:ridesaudi.com` (domain property, www + apex + http together). Read in the Search Console UI as inforidesaudi on 12 and 14 Dec 2026. GA4, Ahrefs and CRM were not read in this pass (see section 7).

## 0. Outage 12–14 Dec 2026 (resolved)
On 12 Dec, Vercel paused the project: Hobby fair-use limit, Fast Origin Transfer, `HTTP 402 DEPLOYMENT_DISABLED` on every URL. On 13–14 Dec the site moved to a Hostinger Node.js app (same code) and DNS returned to Cloudflare. On 14 Dec all 514 sitemap URLs return 200 again. Googlebot saw 402s for about 2 days, so expect a small dip in the Search Console crawl stats and impressions for 12–14 Dec.

## 1. Baseline (28 days to 11 Dec 2026)
| Metric | Value |
|---|---|
| Clicks | 78 |
| Impressions | 6,322 |
| CTR | 1.2% |
| Avg position | 18.6 |
| Pages with impressions | 401 |
| Indexed pages | 497 |
| Not indexed | 247 (163 discovered-not-crawled, 82 redirects, 1 noindex, 1 crawled-not-indexed) |
| Sitemap | 1 index, 514 URLs, status Success, last read 13 Dec |

There is no year-over-year comparison: the property has data only from about 7 Nov 2026. The "3 months" view on 12 Dec showed 63 clicks and 5.12K impressions. Clicks and impressions are both growing, but from a very small base.

## 2. Why clicks are low
1. **Most impressions are informational distance queries.** The 5 AlUla pages and guides hold about 2,500 of the 6,322 impressions at positions 8–11 with a CTR of 0.2–1%. Titles already answer the question, which is correct for AIO, so the searcher gets the answer without clicking. These are not lost leads; they are mostly people who are not buying a transfer.
2. **Commercial pages are not crawled yet.** 163 URLs are "Discovered – currently not indexed" and Google has never fetched them. They include the money pages: makkah-to-madinah, madinah-to-makkah, jeddah-to-madinah, jeddah-to-riyadh, riyadh-to-dammam, the Jeddah/Riyadh/Makkah/Madinah city pages, the Umrah hub and every Arabic airport page.
3. **Commercial queries that do show up rank at 40–90**, e.g. airport transfers saudi arabia (pos 55), jeddah airport transfer (62), airport transfer jeddah to makkah (89), jeddah airport to makkah (48). The pages exist; the domain has almost no authority. Earlier reads found 0 backlinks.
4. **Some distance pages did not answer the distance**: riyadh-to-hafar-al-batin (pos 31) and riyadh-to-tabuk (pos 42) said "we do not publish a distance", and riyadh-to-amman EN (pos 8, 40 impr, 0 clicks) had no distance in the title. Fixed on 14 Dec (IMPLEMENTATION-LOG.md).

## 3. Technical crawl of all 514 sitemap URLs (14 Dec, live on Hostinger)
- 514/514 return 200; 0 non-self canonicals; 0 noindex; hreflang en/ar/x-default on every page; 0 duplicate titles; every URL has at least 3 internal links and at least 700 words.
- So "discovered, not crawled" is **not a technical fault**. It is crawl demand: a new domain with 514 URLs and almost no external links. Google crawls the pages it already knows earn impressions (AlUla, Jordan, cross-border) and has queued the rest.
- TTFB from Hostinger is 1.1–2.1 s (measured from Pakistan), slower than Vercel was. Slow responses lower Google's crawl rate. Recommended: Cloudflare proxy (orange cloud) with HTML caching in front of Hostinger. This is a DNS/Cloudflare setting for the owner.

## 4. Positions 4–20 with few or no clicks (28 days)
| URL | Impr | Pos | Clicks | Read |
|---|---|---|---|---|
| /ar/blog/madinah-to-alula-by-road-guide/ | 1,002 | 11.2 | 2 | informational; keep |
| /en/blog/madinah-to-alula-by-road-guide/ | 602 | 9.2 | 4 | informational; keep |
| /ar/…/hail-to-alula/ | 462 | 8.0 | 2 | title already gives 428 km |
| /ar/blog/how-far-is-alula-from-saudi-cities/ | 267 | 7.9 | 1 | hub; keep |
| /ar/…/yanbu-to-alula/ | 210 | 8.6 | 2 | keep |
| /ar/…/jeddah-to-alula/ | 173 | 12.5 | 0 | keep; watch |
| /en/blog/riyadh-to-jeddah-by-road-guide/ | 81 | 8.4 | 0 | guide |
| /ar/…/madinah-to-hail/ | 53 | 10.1 | 0 | new page (10 Dec), climbing |
| /en/…/riyadh-to-amman/ | 40 | 8.2 | 0 | **title fixed 14 Dec** |
| /en/…/riyadh-to-alula/ | 37 | 9.6 | 0 | keep |

## 5. Commercial-intent queries seen (any position)
airport transfers saudi arabia · saudi airport transfers · jeddah airport transfer · jeddah airport taxi · jeddah airport to makkah · airport transfer for umrah · private transport umrah · umrah transport · limousine riyadh (pos 8.4) · سيارة مع سائق الرياض · سيارة مع سائق جدة · makkah to riyadh taxi · dammam airport taxi · car with driver from dubai to riyadh.
These need authority, not more pages: backlinks, Google Business Profile and directory citations.

## 6. Cannibalisation check
No harmful cannibalisation found. URL variants with and without the trailing slash, apex vs www, and unprefixed `/services/...` URLs appear in the Pages report because Google remembers the old forms. They all 308 to the canonical www URL, and the 82 "Page with redirect" items are exactly these, which is expected.

## 7. Not read in this pass
- GA4 (property 565896007): not opened. The 9 Dec read found 0 key events and GA4 not linked to GSC (owner action in GA4 Admin).
- Ahrefs: no access. No search volumes, KD or backlink counts are claimed anywhere in these reports.
- Competitor SERP research: not repeated (see docs/RIDESAUDI-COMPETITOR-GAP-ANALYSIS.md from 27 Nov).
- URL Inspection: 1 request accepted (en makkah-to-madinah). Google then showed a reCAPTCHA, which Claude does not solve, so the rest of the P1 list was left for the owner.
