# Cross-border strategy

Checked: 2026-12-20 against the live sitemap (574 URLs). Earlier cluster docs: docs/cross-border/.
URL rule: cross-border routes live under `/{en,ar}/services/intercity-transfers/{from}-to-{to}/` with country hubs at
`/services/cross-border-transfers/{country}/`. These URLs are indexed and kept; no new URL tree.

Owner-confirmed (4 Dec): service in all neighbouring countries, both directions. Still to confirm per crossing: which partner
vehicles are permitted, notice period, prices.

## Route matrix (EN + AR for every live page)
Legend: **live** = own page; **section** = covered as a direction inside another page; **new** = built 2026-12-20 (not deployed).

### Qatar (Salwa / Abu Samra)
| Route from the brief | Status | Page |
|---|---|---|
| Riyadh → Doha | live | riyadh-to-doha |
| Doha → Riyadh | live | doha-to-riyadh |
| Dammam / Al Khobar → Doha | live | dammam-to-doha (H1 covers Al Khobar) |
| **Doha → Dammam / Al Khobar** | **new** | doha-to-dammam (Hamad airport, Al Khobar, Dammam, DMM) |
| Al Ahsa → Doha | live | al-ahsa-to-doha |
| Doha → Al Ahsa | section | al-ahsa-to-doha ("from Doha back to Al Ahsa") + doha-to-riyadh table. Own page only if GSC shows the query. |
| Al Khobar ↔ Doha | consolidated | Same road and border as Dammam; a separate page would cannibalise dammam-to-doha / doha-to-dammam. |
| Doha airport → Riyadh / Dammam | live | inside doha-to-riyadh and doha-to-dammam (airport is the main pickup) |

### UAE (Batha / Ghuwaifat)
| Route | Status | Page |
|---|---|---|
| Riyadh → Dubai | live | riyadh-to-dubai |
| Dubai → Riyadh | live | dubai-to-riyadh |
| Dammam → Dubai | live | dammam-to-dubai |
| **Dubai → Dammam / Al Khobar** | **missing: next page** | No dedicated competitor page seen (20 Dec); Dubai residents with Eastern Province family/work. |
| Riyadh → Abu Dhabi | live | riyadh-to-abu-dhabi (mentions the return) |
| Abu Dhabi → Riyadh | section | dubai-to-riyadh covers Abu Dhabi pickups. Own page only on evidence. |
| Dammam → Abu Dhabi | live | dammam-to-abu-dhabi |
| Abu Dhabi → Dammam | section | dammam-to-abu-dhabi FAQ. Fold into the future dubai-to-dammam page (Abu Dhabi pickups). |
| Al Khobar ↔ Dubai | consolidated | Into the Dammam pages. |

### Bahrain (King Fahd Causeway)
| Route | Status | Page |
|---|---|---|
| Dammam / Al Khobar → Bahrain | live | dammam-to-bahrain |
| Bahrain (incl. BAH airport) → Khobar / Dammam / Dhahran | live | bahrain-to-dammam |
| Riyadh → Bahrain | live | riyadh-to-manama |
| Bahrain → Riyadh | live | bahrain-to-riyadh |
| Bahrain airport → Riyadh | section | bahrain-to-riyadh |

### Kuwait (Al Khafji / Nuwaiseeb)
| Route | Status | Page |
|---|---|---|
| Riyadh → Kuwait | live | riyadh-to-kuwait-city |
| Kuwait → Riyadh | live | kuwait-to-riyadh |
| Dammam / Jubail → Kuwait | live | dammam-to-kuwait-city (Jubail covered) |
| Kuwait → Dammam / Al Khobar / Jubail | live | kuwait-to-dammam |

### Jordan and Oman
| Route | Status |
|---|---|
| Riyadh → Amman | live (riyadh-to-amman) |
| Amman → Riyadh | **missing**; candidate after Dubai → Dammam. GSC showed riyadh-to-amman at pos 8 (14 Dec). |
| Tabuk → Aqaba, NEOM → Aqaba, Haql → Aqaba, Duba → Aqaba, Umluj → Aqaba | live |
| Aqaba → Tabuk | section in tabuk-to-aqaba; own page on evidence |
| Riyadh → Muscat | live (riyadh-to-muscat) |
| Muscat → Saudi Arabia | muscat-to-makkah live (Umrah); Muscat → Riyadh on evidence only |

## Next pages, in order (one at a time, each needs owner OK to deploy)
1. **doha-to-dammam**: built 2026-12-20 (IMPLEMENTATION-LOG.md). Deploy, then request indexing.
2. **dubai-to-dammam** (with Abu Dhabi and Sharjah pickups): read Google Maps distances (Dubai, Abu Dhabi → Al Khobar, Dammam,
   DMM), arrival-side copy, links from dammam-to-dubai, dubai-to-riyadh, the UAE hub and Al Khobar.
3. **amman-to-riyadh**: only after the owner confirms a partner can cross Al Haditha in that direction.

## Rules every cross-border page follows (already enforced by tests)
- Verified distance with source and date; crossing time never estimated.
- Documents: link to the official portals; RideSaudi never confirms visa eligibility.
- Vehicle and partner permission "confirmed in your quotation", never assumed.
- No invented prices, journey guarantees or availability.
- One-way eyebrow on a page whose reverse page exists (tests/seo-growth.test.ts); 3+ inline links into every inbound page
  (tests/cross-border.test.ts).
