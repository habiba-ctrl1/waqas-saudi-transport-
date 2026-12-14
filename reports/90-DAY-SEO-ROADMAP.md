# 90-day SEO roadmap (from 14 Dec 2026)

**Baseline (GSC, 28 days to 11 Dec):** 78 clicks, 6,322 impressions, 1.2% CTR, position 18.6, 497 indexed / 163 discovered-not-crawled.

**Leads:** GA4 key events were 0 on 9 Dec (not configured). There is no lead baseline until that is fixed.

Track separately each week: impressions · positions · CTR · clicks · indexed count · enquiries (CRM RS- references) · WhatsApp clicks · confirmed bookings.

## Weeks 1–2: get the money pages crawled
- Owner:
  - In GSC URL Inspection, request indexing for about 10 URLs a day from the P1 list in INDEXATION-AUDIT.csv. Start with: en jeddah-to-riyadh, riyadh-to-dammam, madinah-to-makkah, city-transport jeddah/riyadh/makkah/madinah, umrah-transport hub; ar makkah-to-madinah, jeddah-airport, airport-transfers hub.
  - Deploy the 14 Dec commit: give the habibaasghar account access to `habiba-ctrl1/waqas-saudi-transport-`, or push it yourself.
  - Turn on the Cloudflare proxy (orange cloud) with HTML caching, SSL mode Full, to cut the 1–2 s TTFB.
  - Set apex → www redirect.
- GA4 Admin:
  - Mark generate_lead, whatsapp_click and phone_click as key events.
  - Link GSC.
- Measure: discovered-not-crawled count falling; crawl requests per day in Crawl Stats.

## Weeks 3–6: authority (the real limit)
- Google Business Profile (kit in docs/), Bing Places, 10–20 genuine Saudi/travel directory citations, Umrah-agency and hotel partner links (backlink kit a36b046).
- No new route pages while more than 100 commercial URLs are uncrawled.

## Weeks 6–10: rankings on commercial queries
- Watch the airport hub, Jeddah airport → Makkah, Umrah transport and limousine riyadh. Improve only the pages that reach positions 4–20, with internal links from the AlUla pages that already earn impressions.
- Build the P2 routes from ROUTE-PRIORITY.csv (dammam-to-yanbu, yanbu-to-madinah) once the P1 pages are indexed.

## Weeks 10–13: conversion
- With key events live, compare enquiry rate by landing page. Fix the forms or CTAs on pages that have sessions but no enquiries.

Targets are set only after 4 weeks of post-outage data. No rankings are promised.
