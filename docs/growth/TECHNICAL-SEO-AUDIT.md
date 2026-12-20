# Technical SEO audit

Date: 2026-12-20 (live checks with curl from Pakistan; repository code). Previous full crawl: 14 Dec, reports/GSC-DIAGNOSIS.md.

| Check | Result 20 Dec | Action |
|---|---|---|
| robots.txt | Allow /, Disallow /api/ and /admin/, sitemap declared | none |
| Sitemap | index → pages/routes EN+AR files, 574 URLs, lastmod 17 Dec | doha-to-dammam EN+AR added by the build (verified in .next output) |
| llms.txt | 200, ~120 KB, generated from the registry | new page included automatically |
| Canonical / hreflang | self-canonical www, en + ar + x-default on every page (verified on the new page's build output) | none |
| **Apex host** | **https://ridesaudi.com/... returned 200 for every page** (only `/` redirected, to apex /en/). Canonicals point to www, so Google consolidates, but every page was reachable on two hosts since the move to Hostinger (13 Dec). | **Fixed in code 20 Dec:** proxy 308s any request whose host is `ridesaudi.com` to the same path on www (src/lib/apex.ts). Verify live after deploy. Static files (robots, sitemap, llms.txt) are outside the proxy matcher; a Cloudflare redirect rule would cover those too (owner, optional). |
| TTFB | 0.70–0.91 s on a route page (x-nextjs-cache HIT, Server: LiteSpeed); 1.1–2.1 s on 14 Dec | Better. No Cloudflare proxy in front (no cf-ray header). Turning on the Cloudflare proxy with HTML caching is still the main speed lever (owner, DNS). |
| Index coverage | 497 indexed, 163 discovered-not-crawled (14 Dec) | Owner: sign in to GSC, read Pages report, request indexing for the P1 list (reCAPTCHA blocks Claude after 1–2 requests). |
| Structured data | Organization, WebSite, WebPage, Service, BreadcrumbList, FAQPage, ContactPoint, ImageObject on route pages | No ratings, reviews, addresses or fleet claims (verified on the new page) |
| Redirects | mixed case → lowercase 301; /services/... → /en/... 301; ?service= legacy → service page 301 | none |

## Owner-only items
1. GSC sign-in (inforidesaudi@gmail.com) for Pages report, URL Inspection and indexing requests.
2. Bing Webmaster Tools: import the property from GSC (one click once signed in); IndexNow is already used on deploys.
3. Cloudflare: orange-cloud proxy + cache rule for HTML, and an apex → www redirect rule for static files.
