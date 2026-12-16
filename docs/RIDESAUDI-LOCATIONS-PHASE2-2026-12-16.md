# RideSaudi location pages, phase 2 (16 Dec 2026)

Owner's ask: better qualified private-transfer leads; location pages checked for authority, cannibalisation, AIO, GEO and LLM search; Red Sea, Tabuk, Umluj and smaller towns; backlinks.

## 1. What this branch changes

| Change | Why |
|---|---|
| 4 new pages, EN + AR: Umluj private car with driver, Madinah to Umluj, Jeddah to Umluj, AlUla to Umluj | Umluj is the Red Sea gateway town. The only route pages found for it are Daytrip listings. The north-west is where the site already ranks (AlUla cluster: about 2,500 of 6,322 impressions at positions 8 to 11). Each page has its own facts (distances, roads, airports, resort pickup rules) with sources in `src/content/red-sea-2026-12-16.ts`. |
| 9 contextual links into the new pages from Yanbu, Yanbu airport, AlUla, AlUla airport, Yanbu to AlUla, Umluj to Aqaba, Madinah to Yanbu, Jeddah to Yanbu | New pages with no internal links stay uncrawled (163 of 514 URLs were uncrawled). |
| 16 support links to the weakest location pages (Qassim airport, Buraidah, Hafar Al Batin, KAEC, Khamis Mushait, Najran, Jazan, Al Ahsa airport) | Each had 3 to 6 inbound links against 38 to 41 for Riyadh and Jeddah airport. Links are added only where the source page is about the same area. |
| Schema: `Service.areaServed` now names the City (EN or AR) before Saudi Arabia on route, city and airport pages | Gives Google and AI answer engines the exact place a page serves (GEO / entity clarity). No ratings or prices are emitted. |
| Auto-links know Khamis Mushait, Najran, Dhahran and Buraidah | Route phrases with these cities now link to their pages. |

## 2. Why not a page for every small town

Pages for towns with no search demand and no unique facts would be city-name swaps: thin, doorway-style, and they would add to the 163 uncrawled URLs. That lowers how often Google crawls the pages that bring leads. Umluj passed the test (demand from resort and coast travellers, real distinct facts, almost no competition). Other towns should get a page only when Search Console shows impressions for them or a real customer asks for the route.

## 3. Overlap with Taxi Saudi Arabia (owner's other site)

Read from the public `saudi-ride` repo, nothing changed there.

- **Red Sea International Airport:** Taxi Saudi Arabia already has `/airports/red-sea` and 8 RSI routes (resorts, AlUla, NEOM, Tabuk). A RideSaudi RSI page would compete for the same searches, so this branch has **no RSI page**. The Umluj pages mention RSI as text only.
- **Umluj:** not covered on Taxi Saudi Arabia, so RideSaudi owns it.
- **60 intercity and cross-border routes exist on both sites** (for example Jeddah to Makkah, Riyadh to Dammam, Madinah to AlUla, Riyadh to Doha). Two sites of one owner splitting links and effort on the same queries. Nothing is removed now, because both may be earning leads. Suggested next step for the owner: decide one lead site per route group (for example RideSaudi for premium, corporate and specialised transport; Taxi Saudi Arabia for standard taxi and airport runs), then point the other site's copy and links at that angle.

## 4. Cannibalisation inside RideSaudi

The 14 Dec Search Console check found no harmful cannibalisation and it still holds. Pairs to watch in the next Search Console pull:

- Jeddah airport to Makkah: blog post, Umrah page and Jeddah to Makkah route
- Bahrain: cross-border page and Dammam to Bahrain
- Jordan: tourism page and cross-border page
- Madinah to AlUla: blog guide and route page

Merge only if two of them swap places for the same query over 28 days.

## 5. Still needed from the owner

- Real photos of Umluj, its coast and the vehicles on that road (no stock or AI images of real places).
- Yes before any directory signup or outreach email (see `RIDESAUDI-BACKLINK-PLAN-2026-12-16.md`).
- Merge of the pull request, which deploys to Hostinger.
