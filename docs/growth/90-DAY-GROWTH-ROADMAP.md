# 90-day growth roadmap (from 2026-12-20)

Target: 2–3 qualified cross-border enquiries a day. Measured in the CRM (qualified_lead and later), not in traffic.
No ranking or booking dates are promised; organic results for a low-authority domain take months.

## Week 1 (owner approvals needed)
- Deploy branch claude/ridesaudi-growth-2026-12-20: lead-stage tracking, apex → www redirect, doha-to-dammam. IndexNow for the
  new URLs; verify the apex redirect live.
- GA4: Measurement Protocol secret into Hostinger env (`GA4_API_SECRET`); link GA4 ↔ GSC.
- Decide on Google Ads (48-HOUR-LEAD-ACQUISITION-PLAN.md): account, test budget, approve copy.
- GSC sign-in: request indexing for doha-to-dammam (EN/AR) and the uncrawled P1 money pages.
- Owner answers: notice period and permitted vehicles per crossing; starting prices for Riyadh–Doha, Dammam–Doha,
  Riyadh–Dubai, JED airport → Makkah.

## Weeks 2–4
- Build dubai-to-dammam (EN + AR), same workflow as doha-to-dammam (CROSS-BORDER-STRATEGY.md).
- Cross-border form: optional "passenger nationalities / residency" field shown only for cross-border trips, sent to the CRM
  and WhatsApp message (today it is only asked in the checklist text).
- Ads: daily search-term negatives; pause ad groups with no qualified lead after 3 leads.
- Authority: Google Business Profile / Bing Places (needs verifiable address), 3–5 relevant directory citations, outreach from
  a RideSaudi mailbox (docs/leads/).

## Weeks 5–8
- Publish starting prices on every route the owner prices; compare enquiry rate vs unpriced routes.
- amman-to-riyadh if a partner is confirmed for that direction.
- Abha airport page if a partner is confirmed in Asir.
- Weekly report (template below).

## Weeks 9–12
- Scale Ads budget on ad groups with cost per qualified lead below the owner's margin threshold.
- Rewrite or consolidate any page still "discovered, not crawled" with zero impressions after 60 days.

## Weekly report template
| Metric | Source |
|---|---|
| Indexed commercial pages | GSC Pages |
| Organic clicks / impressions / avg position, non-brand commercial clicks | GSC |
| Leads (generate_lead), qualified, quotations, bookings, completed rides | CRM (truth) + GA4 stage events |
| Cost per qualified lead, by campaign and ad group | Google Ads + GA4 |
| WhatsApp click → lead rate | GA4 |
| Split by route, airport, country, EN vs AR | GA4 `page_group`, `landing_page`, `language` |
| Revenue and margin | CRM receipts (when recorded) |
