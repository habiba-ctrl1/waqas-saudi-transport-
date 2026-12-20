# URL and intent mapping

Inventory: live sitemap read 2026-12-20, 574 URLs (287 EN + 287 AR, one AR twin per EN page). Plus doha-to-dammam (EN + AR)
after the next deploy. Full per-URL indexability map: docs/RIDESAUDI-URL-INDEXABILITY-MAP.csv; keyword map:
docs/RIDESAUDI-KEYWORD-TO-URL-MAP.csv and KEYWORD-MASTER-MAP.md.

## Topical structure (as built)
```
/services/cross-border-transfers/            hub: all countries
  /qatar /uae /bahrain /kuwait /jordan /oman  country hubs (list both directions)
    → /services/intercity-transfers/{a}-to-{b}/   one page per direction where intent differs
/services/airport-transfers/                  hub
  /{airport}/                                  RUH JED DMM MED TIF ULH TUU ELQ YNB HOF + AQJ AMM
/services/umrah-transport/                    JED→Makkah, JED→Madinah, MED→Makkah, ziyarat, miqat, family
/services/intercity-transfers/{a}-to-{b}/     domestic routes
/services/city-transport/{city}/              21 city chauffeur pages
/fleet/…                                      vehicle pages (GMC, Staria, Suburban, Tahoe, sedan…)
/blog/…                                       guides (informational; link to the booking page)
/services/recovery-heavy-transport/…          heavy transport (separate business line, own form)
```

## One-intent rules applied
| Pair | Decision | Why |
|---|---|---|
| X-to-Y and Y-to-X (cross-border) | separate pages | Customer is on a different side: pickup context, documents (exit vs entry), airport (DOH/BAH/DXB vs RUH/DMM) and checklist differ. Each inbound page is written from the arrival side. |
| Dammam vs Al Khobar vs Dhahran (to/from abroad) | one page per direction, naming all three | Same road and border; separate pages would cannibalise. |
| Riyadh-to-Abu Dhabi vs Riyadh-to-Dubai | separate | Different emirate, crossing route and destination context. |
| Abu Dhabi → Riyadh, Doha → Al Ahsa, Aqaba → Tabuk | sections, not pages | No search evidence yet; create only if GSC shows the query. |
| Airport page vs Umrah airport route | separate | /airport-transfers/jeddah-airport = all JED destinations; /umrah-transport/jeddah-airport-to-makkah = the Umrah run. Linked both ways. |
| Blog distance guide vs route page | separate | Guide answers "how far"; route page sells the private car. Guide links to the route page. |

## Orphans
None: the build's validateRegistry() fails on any page without inbound links, and tests require 3+ contextual links.
