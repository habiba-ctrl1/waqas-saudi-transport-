# Airport transfer strategy

Checked: 2026-12-20 against the live sitemap. Airport hubs live at `/services/airport-transfers/{airport}/`; JED/MED Umrah
runs at `/services/umrah-transport/…`.

## The 18 airports in the brief
| Airport | IATA | Status | Notes |
|---|---|---|---|
| King Khalid, Riyadh | RUH | live (riyadh-airport) | Main business airport; Ads target. |
| King Abdulaziz, Jeddah | JED | live (jeddah-airport) + umrah-transport/jeddah-airport-to-makkah, jeddah-airport-to-madinah | Highest verified demand (480/mo AR Jeddah airport → Makkah). |
| King Fahd, Dammam | DMM | live (dammam-airport) | Ads target (DMM → Al Khobar). |
| Prince Mohammad bin Abdulaziz, Madinah | MED | live (madinah-airport) + umrah-transport/madinah-airport-to-makkah | |
| Taif | TIF | live (taif-airport) | |
| Abha | AHB | **city page only** (city-transport/abha, khamis-mushait) | Candidate airport page: Abha city, Khamis Mushait, Al Soudah. |
| AlUla | ULH | live (alula-airport) | |
| Red Sea International | RSI | covered inside the Red Sea cluster (Umluj, 16 Dec) | Own airport page only once a partner serves the resorts. |
| Prince Sultan, Tabuk | TUU | live (tabuk-airport) | |
| Prince Naif, Qassim | ELQ | live (qassim-airport) | |
| King Abdullah, Jazan | GIZ | city page only | Low priority. |
| Hail | HAS | city page only | Low priority. |
| Al Jouf | AJF | none | Not targeted: no partner evidence. |
| Najran | EAM | city page only | Low priority. |
| Al Ahsa | HOF | live (al-ahsa-airport) | |
| Al Qaisumah | AQI | city page hafar-al-batin | Low priority. |
| Yanbu | YNB | live (yanbu-airport) | |
| Al Baha | ABT | city page only | Low priority. |
Also live: Aqaba (AQJ) and Queen Alia (AMM) for the Jordan cluster; Bahrain (BAH) and Hamad (DOH) arrivals are covered by the
inbound cross-border pages.

## Priorities
1. **Do not add more airport pages while the main ones are uncrawled.** 14 Dec: the Arabic airport pages were among the 163
   "discovered, not crawled". The money is in RUH, JED, DMM, MED; send them traffic (Ads) and links first.
2. **Airport form fields.** The booking form already takes arrival/departure context, flight number, date/time, passengers,
   large and small bags, vehicle choice and destination (BookingForm, CRM `flight_no`). Flight monitoring and meet-and-greet
   are **not** claimed anywhere: not confirmed by the owner (memory: confirmed-policies).
3. **Abha (AHB) airport page** is the only new airport page worth building next: Asir tourism, an existing city page and
   routes (jeddah-to-abha, riyadh-to-abha, taif-to-abha) to link from. Needs partner confirmation in Abha first.
