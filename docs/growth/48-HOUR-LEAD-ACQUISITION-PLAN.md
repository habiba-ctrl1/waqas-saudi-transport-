# 48-hour lead acquisition plan (Google Ads)

Prepared: 2026-12-20. **Nothing has been launched and no money has been spent.** Launch only on the owner's explicit approval
of the account, budget and copy below.

Why paid first: organic commercial queries rank 40–90 and the cross-border SERP is held by Daytrip, Blacklane and Transfeero
(COMPETITOR-ANALYSIS.md). Ads is the only channel that can put RideSaudi in front of a "Riyadh to Doha private car" searcher this
week. No CPCs or volumes are claimed here: Keyword Planner was not available. Set them from Keyword Planner on day 1.

## Before any spend (hours 0–6)
1. GA4 secret + key events (CONVERSION-TRACKING-PLAN.md, owner actions 1–2). Deploy the 2026-12-20 tracking change.
2. Google Ads account in the RideSaudi Google account (not the sister brand's account). Billing by the owner.
3. Link Ads ↔ GA4; import `generate_lead` as **secondary** and `qualified_lead` as **primary** conversion. Until qualified
   leads exist, bid on clicks (Maximise clicks with a CPC cap), not conversions.
4. Auto-tagging on (gclid). The form already stores gclid and utm_* with each lead.
5. Final URLs: the existing route pages below (all 200, indexable, form + WhatsApp on page).

## Campaign structure
Two campaigns so budget cannot drift from cross-border to cheap domestic clicks.

### Campaign 1: Cross-border (priority)
Locations: Saudi Arabia (Riyadh, Eastern Province), Qatar, UAE, Bahrain, Kuwait; "Presence: people in or regularly in".
Languages: English, Arabic. Schedule: 08:00–24:00 KSA (owner-confirmed WhatsApp hours).
| Ad group | Exact / phrase keywords | Final URL |
|---|---|---|
| Riyadh → Doha | [riyadh to doha private car], [riyadh to doha car with driver], "riyadh to doha taxi", "riyadh to doha by road" | /en/services/intercity-transfers/riyadh-to-doha/ |
| Doha → Riyadh | [doha to riyadh private car], [doha to riyadh car with driver], "doha to riyadh taxi" | …/doha-to-riyadh/ |
| Dammam ↔ Doha | [dammam to doha taxi], [dammam to doha private car], "khobar to doha car", [doha to dammam taxi], [doha to khobar car] | …/dammam-to-doha/ and …/doha-to-dammam/ (after deploy) |
| Riyadh → Dubai | [riyadh to dubai private car], [riyadh to dubai car with driver], "riyadh to dubai by road taxi" | …/riyadh-to-dubai/ |
| Dubai → Riyadh | [dubai to riyadh private car], [car with driver from dubai to riyadh], "dubai to riyadh taxi" | …/dubai-to-riyadh/ |
| Dammam ↔ Dubai | [dammam to dubai private car], "khobar to dubai taxi", [dubai to dammam private transfer] | …/dammam-to-dubai/ |
| Arabic | "توصيل من الرياض الى الدوحة", "سيارة مع سائق من الرياض الى الدوحة", "توصيل من الدمام الى الدوحة", "توصيل من الرياض الى دبي", "توصيل من دبي الى الرياض" | matching /ar/ pages |

### Campaign 2: Airport (secondary)
| Ad group | Keywords | Final URL |
|---|---|---|
| Riyadh airport | [riyadh airport private transfer], [riyadh airport chauffeur], "ruh airport pickup", "توصيل مطار الرياض" | /…/airport-transfers/riyadh-airport/ |
| Jeddah airport → Makkah | [jeddah airport to makkah private car], [jeddah airport to makkah taxi], "توصيل من مطار جدة الى مكة" | /…/umrah-transport/jeddah-airport-to-makkah/ |
| Dammam airport → Al Khobar | [dammam airport to khobar], [dmm airport transfer], "dammam airport taxi" | /…/airport-transfers/dammam-airport/ |

## Shared negative keyword list
jobs, job, vacancy, vacancies, hiring, salary, driver job, driver required, مطلوب سائق, وظيفة, وظائف, free, cheap, cheapest,
bus, coach, saptco, train, flight, flights, airline, ticket, tickets, rent a car, car rental, rental, self drive, hire car without
driver, buy, sale, for sale, used, price of car, uber, careem, bolt, shared, seat, per person, map, distance only, weather, visa
application, visa fee, insurance, license, licence, how to drive.
Do not negate "price" or "cost": price-seekers convert when the page answers them.

## Responsive search ad (Riyadh → Doha example; adapt per group, no invented claims)
Headlines (≤30): Riyadh to Doha Private Car · Your Own Car and Driver · Via Salwa Border Crossing · Written Quote Before You Book ·
Families, Bags and Groups · GMC, Staria or Sedan · Book on WhatsApp · Reply in 15 Minutes (8am–12am)
Descriptions (≤90): "Private car with driver from your Riyadh address to Doha. Ask for a written quotation today." ·
"Pre-booked cross-border trip. Vehicle and partner permitted to cross confirmed in your quote."
Never: fixed price, journey time guarantee, "licensed", "24/7", ratings, "our fleet".

## Bidding and budget scenarios (owner chooses)
| Scenario | Daily budget | Use |
|---|---|---|
| Test | SAR 75/day cross-border + SAR 25/day airport | 7 days to learn real CPCs and lead quality |
| Push | SAR 200/day cross-border + SAR 75/day airport | If test shows grade A/B leads |
| Scale | set from cost per qualified lead | after 20+ qualified leads |
Maximise clicks with a CPC cap for the first 7 days; switch to Maximise conversions on `qualified_lead` after about 15
qualified leads in 30 days.

## Lead quality check (daily, first 2 weeks)
Search terms report → add negatives. CRM: share of leads graded A/B, share reaching qualified, cost per qualified lead, by ad group.
Pause an ad group with 3+ leads and no qualified lead.

## Referral partnerships (no spend)
Hotel concierges in Al Khobar/Dammam and West Bay Doha, relocation agents serving Aramco/expatriate families, travel agencies
selling Umrah from Qatar/UAE/Kuwait, corporate travel coordinators in Riyadh. Offer: one WhatsApp contact, written quotes,
monthly invoice for corporates. Outreach must go from a RideSaudi mailbox, never the sister brand's
(docs/leads/LEAD_CHANNELS_KIT.md has the kit). Commissions only on terms the owner sets.
