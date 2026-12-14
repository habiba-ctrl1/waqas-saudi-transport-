# Quote forms: UX strategy, design system and implementation

Status: built locally on branch `claude/premium-routes-1210`, **not deployed**. Last updated 2026-12-11.

## 1. What was wrong before
- One generic 3-field form (route as free text, date, WhatsApp) on every service page, plus a longer 2-step form lower on the page.
- The free-text route made airport, chauffeur, corporate, event and Hajj/Umrah visitors guess what to type, and the team always had to ask for time, passengers and duration on WhatsApp.
- Route pages already knew origin and destination but showed them only as pre-filled text in one box.

## 2. Strategy
1. **One question per intent.** The page already tells us what the visitor wants, so the form asks only what a quote for that service needs.
2. **5 to 6 fields, never more.** Each extra field costs completions. Everything else (luggage, vehicle, one way or return) is asked on WhatsApp after the lead exists.
3. **No dropdowns.** Text inputs, a passenger stepper, and chips for the two small choices (duration, business service type).
4. **Pre-fill what we know.** Route pages: From and To. Airport pages: the airport as pickup. The visitor only adds date, passengers and WhatsApp number.
5. **Message the visitor can reuse.** Every form builds a plain sentence ("I would like a quote for a private transfer from Riyadh to Doha on 20 Dec 2026 for 3 passengers.") used for the WhatsApp follow-up button and as the fallback when delivery fails. Staff get an English version in the CRM notes.
6. **Never lose a lead.** If the server cannot be reached, the same details open as a WhatsApp message.
7. **Honest trust microcopy only**: "Free quote, no payment now", the 15-minute WhatsApp reply promise (owner-supplied, 8am to 12am KSA) and "Private car with a driver, never shared". No ratings, ride counts, awards or fleet claims.

## 3. Forms and fields (as built)
| Form (intent) | Pages | Fields | CTA (EN) | CTA (AR) |
|---|---|---|---|---|
| airport | /services/airport-transfers/* | Pickup location, Drop-off location, Date, Time, Passengers, WhatsApp | Get Instant Quote | احصل على عرض سعر فوري |
| route | /services/intercity-transfers/*, cross-border, guides, group | From, To, Travel date, Passengers, WhatsApp | Request Quote | اطلب عرض سعر |
| chauffeur | /services/chauffeur-services/*, city-transport, tourism, special, luxury | Pickup location, Date, Duration (chips), Passengers, WhatsApp | Check Availability | تحقق من التوفر |
| corporate | /services/chauffeur-services/business-chauffeur | Company, Contact name, Service type (chips), Passengers, Email (optional), WhatsApp | Get Business Quote | احصل على عرض سعر للشركات |
| event | /services/event-transportation/* | Event name, Venue, Date, Guest count, WhatsApp | Request Event Quote | اطلب عرض سعر للفعالية |
| umrah | /services/umrah-transport/* | Pickup city, Destination, Arrival date, Number of pilgrims, WhatsApp | Request Transfer Quote | اطلب عرض سعر للنقل |
| home hero | / | Tabs Airport / City to city / Chauffeur (same fields, values kept when switching) | per tab | per tab |

Deliberate differences from the brief:
- **Corporate email is optional.** The owner decided on 2026-12-04 that email is optional because many customers use WhatsApp only. It is labelled "(optional)" and validated only when typed.
- **Duration is chips, not a dropdown** (4 hours, 8 hours, Full day, Several days), in line with the "no unnecessary dropdowns" rule.
- Heavy transport and partner registration forms are unchanged (different audience and fields).
- The longer 2-step form stays in the `#quote` section lower on each page for visitors who want to give full details.

## 4. Wireframes
Desktop (hero, 2 columns):
```
+----------------------------------------------------------+
| RideSaudi   Services Routes Airports ...   [WhatsApp][Get a Quote]
+----------------------------------------------------------+
|  EYEBROW                          | City-to-city quote    |
|  H1: Riyadh to Doha by private    | Takes about 30 sec... |
|  car, across the Salwa border     | [Airport|City|Chauffeur]  (home only)
|  Summary sentence                 | From  [Riyadh       ] |
|  [WhatsApp Our Team]              | To    [Doha         ] |
|                                   | Date  [mm/dd/yyyy   ] |
|                                   | Pax   [-] 1 [+]       |
|                                   | WhatsApp [+966 5x...] |
|                                   | [   Request Quote   ] |
|                                   | v Free quote, no pay  |
|                                   | v Reply in 15 min     |
|                                   | v Private, never shared
+----------------------------------------------------------+
```
Mobile (375 px, single column; sticky bar always visible):
```
[logo]            [AR] [menu]
Breadcrumb
EYEBROW
H1
Summary
[WhatsApp Our Team]
+---------------------------+
| City-to-city quote        |
| From  [Riyadh          ]  |
| To    [Doha            ]  |
| Date  [mm/dd/yyyy      ]  |
| Pax   [-]    1     [+]    |
| WhatsApp [+966 ...     ]  |
| [      Request Quote    ] |
+---------------------------+
[ Get a quote ][ WhatsApp ]   <- sticky bar
```
On phones the duplicate hero "get a quote" button is hidden to bring the form up. Measured on a 375x812 screen (Riyadh to Doha): the form starts 537 px from the top, so its title and the two pre-filled fields (From, To) are in the first screen; Date, Passengers, WhatsApp number and the button need one scroll (the button ends at about 1,190 px). The form is therefore "above the fold" only in part on phones; the sticky bar's "Get a quote" jumps straight to it. Making all fields fit would mean shrinking the hero copy, which was not done. Airport form: Date and Time share a row.

## 5. Design system (class names in `src/app/globals.css`, block "Intent quote forms")
| Token | Value |
|---|---|
| Card | white, 20 px radius, 3 px sky top border (`--dune`), deep soft shadow |
| Inputs | 54 px high, 16 px text (stops iOS zoom), 1.5 px border `#c3cfdf`, 12 px radius, 3 px sky focus ring |
| Labels | 13 px, weight 700, navy `--night`, always visible (no placeholder-only labels) |
| CTA | `btn btn--primary btn--block qf__cta`: 58 px high, sky background, navy text, 14 px radius |
| Chips | 48 px high pills; selected = navy fill, white text |
| Stepper | 54 px buttons, number field in the middle, minimum 1 |
| Errors | inline under the field, red `#b3261e`, `role="alert"`, field gets `aria-invalid` |
| Trust list | 13 px muted text, green check icons |
| Tabs (home) | segmented control, 44 px targets |
Colours stay on the existing brand palette (midnight navy, royal blue, sky blue) so forms match the rest of the site. Typography is the site's Manrope (Latin) and Arabic family; RTL is handled by `dir="rtl"` on the page (checked in Arabic).

## 6. Behaviour
- **Instant validation**: a field validates on blur and then on every change. Submit validates all fields, shows every error, and focuses the first invalid one.
- **Phone**: 8 to 15 digits, optional leading +, spaces and dashes allowed.
- **Date**: today or later (min attribute plus validation).
- **Numbers**: passengers 1 to 100, guests 1 to 5,000.
- **Spam**: hidden honeypot and a minimum fill time (1.5 s), as before. Rate limits unchanged.
- **Sticky CTA**: the mobile bar's "Get a quote" now scrolls to the page's `#quick-quote` form first (the full form is the fallback) and the bar hides while either form is on screen.
- **Test visits**: add `?rs_test=1` to any URL to suppress all analytics events.

## 7. Route page logic
`intentForPage(path, service)` picks the form; `pagePrefill(path, locale)` (existing) supplies origin and destination. For a route page both From and To are filled and the visitor adds date, passengers and number. The cross-border service key is passed through so the CRM keeps `crossborder` as the service. Direction is editable. Nothing else is hidden: the form never had more than the five route fields.

## 8. Code map
```
src/lib/quote-intents.ts              fields per intent, validation, message builder, intentForPage()
src/lib/quick-quote.ts                server: sanitize, map each intent onto the CRM enquiry row
src/app/api/enquiry/route.ts          unchanged endpoint; intent payloads validated with validateIntent()
src/components/quote/IntentQuoteForm.tsx   the single client component (all six intents + home tabs)
src/components/ServicePageView.tsx    hero form: intentForPage + pagePrefill
src/components/Hero.tsx               home hero with Airport / City to city / Chauffeur tabs
src/components/BlogView.tsx           guides: route form with prefill
src/components/FloatingWhatsApp.tsx   sticky bar targets #quick-quote
messages/en.json, messages/ar.json    namespace "qf" (labels, placeholders, CTAs, messages, errors)
tests/quote-intents.test.ts, tests/quote-intents-api.test.ts
```
Adding a seventh form means one entry in `INTENT_FIELDS`, one service key, the `qf` strings and one case in `staffMessage`.

## 9. HTML structure (rendered)
```html
<form id="quick-quote" class="qf" novalidate aria-labelledby="t">
  <h2 id="t" class="qf__title">City-to-city quote</h2>
  <p class="qf__lead">Takes about 30 seconds. No payment to ask for a quote.</p>
  <div class="qf__grid">
    <div class="qf__field qf__field--wide" data-field="from">
      <label for="from">From</label>
      <input id="from" name="from" type="text" autocomplete="off" required>
      <p class="qf__error" role="alert"></p>
    </div>
    <!-- to, date, passengers (stepper), phone -->
  </div>
  <div class="hp" hidden><input name="website" tabindex="-1" aria-hidden="true"></div>
  <button type="submit" class="btn btn--primary btn--block qf__cta">Request Quote</button>
  <ul class="qf__trust"><li>Free quote, no payment now</li>...</ul>
  <p class="qf__legal">By sending, you agree to our Privacy Policy.</p>
</form>
```

## 10. Tailwind version (reference only)
The site uses plain CSS in `globals.css` and does not have Tailwind installed, so adding it would be a separate migration. Equivalent utility markup for the same design:
```html
<form class="grid gap-4 rounded-[20px] border-t-[3px] border-sky-400 bg-white p-5 shadow-2xl ring-1 ring-slate-900/5 sm:p-7">
  <h2 class="text-[1.35rem] font-extrabold leading-tight text-slate-900">City-to-city quote</h2>
  <p class="-mt-2 text-sm text-slate-500">Takes about 30 seconds. No payment to ask for a quote.</p>
  <div class="grid grid-cols-2 gap-x-3 gap-y-3.5">
    <label class="col-span-2 grid gap-1.5 text-[13px] font-bold text-slate-900">From
      <input class="h-[54px] w-full rounded-xl border-[1.5px] border-slate-300 px-3.5 text-base font-normal text-slate-800 placeholder:text-slate-400 hover:border-slate-900 focus-visible:border-blue-800 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-sky-400/45 aria-[invalid=true]:border-2 aria-[invalid=true]:border-red-700">
    </label>
    <div class="col-span-2 grid grid-cols-[54px_1fr_54px] gap-1.5 sm:col-span-1">
      <button type="button" class="h-[54px] rounded-xl border-[1.5px] border-slate-300 bg-slate-50 text-2xl font-bold text-slate-900 disabled:opacity-40">−</button>
      <input class="h-[54px] rounded-xl border-[1.5px] border-slate-300 text-center font-bold" inputmode="numeric" placeholder="1">
      <button type="button" class="h-[54px] rounded-xl border-[1.5px] border-slate-300 bg-slate-50 text-2xl font-bold text-slate-900">+</button>
    </div>
  </div>
  <button class="h-[58px] w-full rounded-2xl bg-sky-400 text-[1.05rem] font-bold text-slate-900 transition hover:-translate-y-px hover:bg-sky-300 disabled:opacity-60">Request Quote</button>
  <ul class="grid gap-1.5 text-[13px] text-slate-500">
    <li class="flex items-center gap-2"><svg class="h-4 w-4 flex-none text-emerald-700">…</svg>Free quote, no payment now</li>
  </ul>
</form>
```

## 11. Practices used (general to premium chauffeur and transfer sites)
Short forms with the trip details first; pre-filled known data; large touch targets; visible labels; a single dominant call to action in the brand colour; reassurance next to the button instead of a separate page; WhatsApp as the follow-up channel in this market; and a quote request that never asks for payment details. These are common conversion practices, not claims about any specific competitor's forms.

## 12. Measurement (GA4)
Existing events keep their names: `quote_form_start` (first interaction), `form_error` (field name only), `quick_form_submit`, `generate_lead` (once per session, key event), `quote_submission_error`. New parameter `intent` (airport, route, chauffeur, corporate, event, umrah) is sent on them. To report by form type, register `intent` as an event-scoped custom dimension in GA4 (not done: needs approval). No names, numbers, places or dates are ever sent to analytics.
Compare completion by form after 2 to 4 weeks: `quote_form_start` to `generate_lead`, split by `page_group` and `intent`. Do not conclude anything before there is real volume (GA4 shows about 70 users a week today).

## 13. Not verified
- Live submissions: local testing has no database, so the success path (reference number, CRM row) was covered by unit tests and API validation tests, not by a real stored enquiry. Test on a preview deployment with `?rs_test=1` off and a real number you control before relying on it.
- Conversion lift is unmeasured and no uplift is promised.
- `tests/enquiry-api.test.ts`, `tests/inquiry.test.ts`, `tests/crm.test.ts` need the Supabase environment and fail without it (unchanged by this work).
