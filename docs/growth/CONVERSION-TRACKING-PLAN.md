# Conversion tracking plan

Checked in code: 2026-12-20 (src/lib/analytics.ts, src/lib/attribution.ts, src/server/analytics.ts, CRM services).
Earlier verification on the live site: docs/GA4-ADDENDUM-2026-12-10.md, docs/GA4-TRACKING-SETUP.md.

**Status 2026-12-24: the lead-stage events are deployed but switched OFF.** The privacy policy does not yet say that the GA4
browser id is stored with an enquiry, so nothing is collected or sent until (1) the owner approves the wording and it is
published in EN + AR, (2) `NEXT_PUBLIC_LEAD_STAGES=1` and `GA4_API_SECRET` are set on Hostinger, (3) the app is rebuilt.

## The funnel, and what records each step
| Step (brief's name) | Event / record | Where it fires | Counts as |
|---|---|---|---|
| Page view | GA4 page_view (GTM-NB9KHHW4) | every page | traffic only |
| `whatsapp_click` | `whatsapp_click`, `price_whatsapp_click` | any wa.me link | contact intent, **not** a lead (GA4 key event, owner decision 10 Dec) |
| `quote_form_start` | `quote_form_view`, `quote_form_start` | first view / first interaction | funnel diagnostics |
| `quote_form_submit` | `quote_form_submit` (attempt), `quote_form_success` + `generate_lead` (accepted by backend) | BookingForm, quick forms | **lead** (`generate_lead` is the GA4 key event; once per browser session) |
| Lead completeness | `inquiry_complete` / `inquiry_incomplete` | after acceptance | has every detail a quote needs? |
| Lead grade | A–D grade in the alert email and CRM (src/lib/lead-quality.ts) | server | shared-seat / per-person asks are graded C |
| `qualified_lead` | **new 2026-12-20**: GA4 Measurement Protocol event | CRM status reaches checking_availability or preparing_quotation (or later) | staff decided it is real |
| `quotation_sent` | **new**: MP event | quotation emailed / status quotation_sent | |
| `booking_confirmed` | **new**: MP event, with `value` + `currency` from the quotation | status accepted or booked | real booking only |
| `ride_completed` | **new**: MP event, with `value` + `currency` | trip marked completed (payment recorded) | the business KPI |

The CRM (inquiries table) stays the source of truth. GA4 numbers are for attribution, not for counting bookings.

## How CRM stages are attributed to the original source (new 2026-12-20)
1. On submit, the enquiry's first-touch attribution (utm_*, gclid/gbraid/wbraid/msclkid/fbclid, landing page, referring host)
   now also carries `ga_cid`, the visitor's GA4 client id from the `_ga` cookie. It is not added on `?rs_test=1` visits.
   It is hidden from the CRM screen and the alert email.
2. When staff move the inquiry forward, `syncLeadStages()` sends every stage the new status implies and that was not sent
   before, with that `client_id`. GA4 therefore joins the stage to the same user, so "First user source / medium /
   campaign" and Google Ads (once linked) can credit it.
3. Each sent stage is written to the inquiry's activity log (`ga_stage`), so it is never sent twice, even if the status goes
   back and forth. Stages are cumulative: new → booked sends qualified_lead, quotation_sent and booking_confirmed.
4. Not sent: enquiries without a GA cookie (blocked, or typed in by staff), test visits, and anything while the secret is
   missing. Parameters: `service`, `language`, and `value`/`currency` on booking and completion. Never names, phones, emails
   or references, and never the landing page, referrer or campaign tags (the privacy policy says those are not sent to analytics;
   GA4 finds the source through the client id).

## Owner actions needed (GA4 Admin, signed in as the property owner)
1. **Create a Measurement Protocol API secret**: Admin → Data streams → the web stream → Measurement Protocol API secrets →
   Create. Add it to the Hostinger app's environment as `GA4_API_SECRET` (the same variable the partner-approval event already
   uses). Without it nothing is sent.
2. Mark `qualified_lead` and `booking_confirmed` as key events once they first appear (Admin → Events). Keep
   `generate_lead` and `whatsapp_click`. Do **not** mark `quotation_sent` or `ride_completed` as key events for Ads bidding
   until there are enough of them; they are still reported.
3. Optional custom dimension (event scope): `service`.
4. Link GA4 to Search Console and, when Ads starts, to Google Ads; import `qualified_lead` as the Ads conversion
   (see 48-HOUR-LEAD-ACQUISITION-PLAN.md).

## How to test without polluting data
- Use `?rs_test=1` on the landing URL: no browser events and no `ga_cid`, so no CRM stage events either.
- To test the stage events end to end: open the site once without `rs_test`, submit a lead marked "TEST", move it to
  checking_availability in the CRM, and look for `qualified_lead` in GA4 Realtime. Then mark the test lead lost.

## Reporting (weekly)
Browser events by `page_group` and `language`; CRM by route and campaign; GA4 stages by first user source/medium:
leads (generate_lead), qualified leads, quotations, bookings, completed rides, booking value. Cost per qualified lead once Ads runs.
