# Domestic routes strategy

Checked: 2026-12-20 against the live sitemap.

## Coverage of the brief's domestic list
Every pair in the brief exists live in both directions (EN + AR), except where noted:
Riyadh↔Dammam, Riyadh↔Jeddah, Riyadh↔Makkah, Riyadh↔Madinah, Riyadh↔AlUla, Jeddah↔Makkah, Jeddah↔Madinah, Makkah↔Madinah,
Jeddah↔Taif, Makkah↔Taif, Jeddah↔Yanbu, Jeddah↔Dammam, Jeddah↔Abha, Jeddah↔Jazan, Abha↔Riyadh, Madinah↔AlUla.
(The 9 Dec read confirmed all 15 brief routes were live; the 14–17 Dec passes added reverse and gap routes.)
City chauffeur pages exist for Riyadh, Jeddah, Dammam, Al Khobar, Dhahran, Makkah, Madinah, Abha and AlUla (tourism-transport).

## What limits domestic leads (not missing pages)
1. **Crawl demand.** 163 URLs were "discovered, not crawled" on 14 Dec, including makkah-to-madinah, jeddah-to-riyadh,
   riyadh-to-dammam and the main city pages. More pages make this worse.
2. **Authority.** Commercial queries rank 40–90 with ~0 backlinks.
3. **No prices** except Riyadh–Dammam (19 Dec).

## Plan
- **No new domestic pages** until "discovered, not crawled" is below 50 (14 Dec roadmap rule, kept).
- Ask the owner for starting prices on the 5 highest-volume Umrah routes (JED→Makkah, Makkah↔Madinah, MED→Makkah); add them
  through src/content/prices.ts the same way as Riyadh–Dammam.
- Hourly / daily chauffeur: only in cities where the owner confirms partners do it (Riyadh, Jeddah, Eastern Province).
