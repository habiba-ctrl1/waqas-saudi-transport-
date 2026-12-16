# RideSaudi: qualified leads and click rate plan (14 Dec 2026)

Builds on reports/GSC-DIAGNOSIS.md and 90-DAY-SEO-ROADMAP.md (same day). Verified data is marked **verified**, with its
source; everything else is an estimate or a recommendation.

## 1. Where RideSaudi stands
- **Verified (Search Console, 28 days to 11 Dec):** 78 clicks, 6,322 impressions, CTR 1.2%, average position 18.6.
  497 URLs indexed, 163 "discovered, not crawled", among them the main booking pages.
- **Verified (GSC-DIAGNOSIS.md):** about 2,500 of the impressions are AlUla distance questions (positions 8-11). Commercial
  queries (airport transfers saudi arabia, jeddah airport to makkah, umrah transport) rank 40-90.
- **Verified (repo history):** 5 new route pages were added on 14 Dec although the roadmap says no new routes while more than
  100 commercial URLs are uncrawled. Recommendation: pause new pages until the uncrawled count falls below 50.
- **Verified (prices.ts):** every "from" price slot is empty, so no page shows a price.

## 2. Demand for the services that pay (Saudi Arabia)
Monthly search volumes from the Rampify (DataForSEO) lookup run for Taxi Saudi Arabia on 14 Dec 2026, same market:
| Keyword | Volume | Note |
|---|---|---|
| توصيل من مطار جدة الى مكة | 480 | Umrah airport run; RideSaudi page exists, uncrawled (AR) |
| makkah to madinah taxi | 390 | uncrawled (EN + AR) |
| madinah to makkah taxi | 260 | uncrawled (EN + AR) |
| chauffeur service riyadh | 210 | CPC about USD 2.35: advertisers pay for it |
| توصيل من جدة الى مكة | 140 | |
| jeddah airport to makkah taxi | 140 | ranks about 50 |
| سيارة مع سائق الرياض | 110 | seen in RideSaudi's own GSC |
| توصيل مطار الرياض | 90 | |
| riyadh to dammam taxi price | 50 | price-seeking |
Vehicle-with-driver terms (GMC with driver, Staria, Mercedes, Camry) showed no measurable volume: people search the trip,
then choose the car. So the vehicle belongs on the form and in the quote, not in new pages.

## 3. Competitors on the paying searches (read 14 Dec)
- **Taxi Service KSA** (taxiserviceksa.com/riyadh-chauffeur/): publishes ranges, e.g. full day SAR 450-600 (Camry, Genesis)
  and SAR 900-1,400 (Escalade, GMC Yukon XL); WhatsApp first, "we confirm within 30 minutes".
- **OneClickDrive** (marketplace): GMC Yukon XL with driver in Riyadh and Jeddah, "price available on request".
- **Blacklane**: Riyadh chauffeur pages, global brand.
Read: the strongest local competitor shows price ranges and a reply time. RideSaudi shows neither.

## 4. Done in this branch (claude/ridesaudi-qualified-leads)
1. Optional vehicle choice on the city-to-city, chauffeur and Umrah forms (Sedan, GMC Yukon-class SUV, Staria van, VIP). It
   goes into the WhatsApp message, the CRM vehicle preference and the lead email, so GMC and VIP requests can be answered
   first. The airport form keeps its 6 fields.
2. 67 links from 41 pages Google already crawls to 38 uncrawled booking pages, plus the onward Makkah and return AlUla trips
   on the two guides with the most impressions.

## 5. What only the owner can do (in order of lead impact)
1. **Fill the "from" prices** in src/content/prices.ts for the 10 busiest routes and airports (sedan, GMC, Staria). A price
   filters out bargain hunters before they write and gives a reason to click. Competitors already show ranges.
2. **Google Business Profile** for RideSaudi (kit in docs/). Airport and "car with driver" searches show the map pack.
3. **GA4 key events** (generate_lead, whatsapp_click, phone_click) and the GSC link, so leads can be counted per page.
4. **Request indexing** in Search Console, about 10 a day from the P1 list.
5. **Cloudflare proxy with HTML caching** to cut the 1-2 s server response.
6. **A small Google Ads test** on 10 exact-match terms (chauffeur service riyadh, jeddah airport to makkah, makkah to madinah
   taxi and their Arabic forms). Organic will take months on a new domain; ads show within days which routes and vehicles
   bring paying customers. Needs a budget decision.
7. **B2B outreach**: hotels in Makkah/Madinah, Umrah agencies and corporate travel desks in Riyadh. Each partner is a
   repeat source and a backlink.

## 6. How to measure
Weekly: enquiries by page (CRM RS- references and source page), share of enquiries with a premium vehicle chosen, quotes
accepted, uncrawled count, clicks on the 10 priced pages. No targets until 4 weeks of post-outage data.
