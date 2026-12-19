/**
 * Conversion tracking. Page views are not leads: only these events count as lead actions.
 *  - quote_form_start   : first interaction with the quote form
 *  - quote_form_submit  : a valid form was submitted (attempt)
 *  - quote_form_success : the backend accepted the enquiry (same moment as generate_lead)
 *  - quote_cta_click    : tap on the mobile sticky-bar "Get a quote" button
 *  - generate_lead  : an enquiry was accepted by the backend; at most once per browser session, so a quick quote followed
 *                     by the full form is one conversion, not two
 *  - inquiry_complete   : the accepted enquiry had every detail a quotation needs
 *  - inquiry_incomplete : accepted, but the team must ask for more on WhatsApp
 *    Neither means "qualified": that is decided by staff in the CRM. "Booking confirmed" is a CRM status, not a page event.
 *  - whatsapp_click : click on any wa.me link          (contact intent)
 *  - price_whatsapp_click : click on a vehicle price card (param `vehicle`, `priced` = the card showed a price)
 *  - phone_copy     : the WhatsApp number was copied    (contact intent)
 *  - phone_click    : click on any tel: link           (contact intent)
 *  - email_click    : click on any mailto: link        (contact intent)
 *  - form_error : funnel diagnostics (field name only)
 *  - quote_submission_error : the backend refused or failed the enquiry (HTTP status only; the visitor sees the WhatsApp fallback)
 *  - quote_form_view : the quote form scrolled into view (once per page view)
 *  - vehicle_selection : a vehicle card was picked on the quote form (param `vehicle` = fleet key such as sedan, gmc,
 *                      staria, any, other). quote_form_success / generate_lead carry the same `vehicle` key.
 * Parameters never contain names, phone numbers, emails, addresses or free text.
 * Events go to the dataLayer of the Google Tag Manager container (components/GoogleTag.tsx), and straight to GA4
 * as well when NEXT_PUBLIC_GA_ID is configured (components/Analytics.tsx).
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Owner and QA test visits (?rs_test=1 in the URL) never send events, so a test submission is never a conversion. */
const isTestVisit = () => new URLSearchParams(window.location.search).get("rs_test") === "1";

/** Foreign destinations in route slugs: a route page that crosses a border counts as "cross_border". */
const CROSS_BORDER_RE = /(dubai|abu-dhabi|sharjah|doha|qatar|manama|bahrain|kuwait|amman|aqaba|jordan|muscat|oman)/;

/**
 * Coarse page type sent with every event, so leads and WhatsApp clicks can be grouped in GA4 without free text:
 * cross_border | route | airport | city | umrah | tourism | event_group | chauffeur | heavy | partner | vehicle | guide | home | other.
 * The five reporting groups: route (domestic intercity), airport, cross_border, city, guide.
 */
export function pageGroup(path: string): string {
  const p = path.replace(/^\/(en|ar)(?=\/|$)/, "");
  if (p.startsWith("/services/cross-border-transfers")) return "cross_border";
  if (p.startsWith("/services/intercity-transfers/")) return CROSS_BORDER_RE.test(p) ? "cross_border" : "route";
  if (p.startsWith("/services/airport-transfers")) return "airport";
  if (p.startsWith("/services/city-transport")) return "city";
  if (p.startsWith("/services/umrah-transport")) return "umrah";
  if (p.startsWith("/services/tourism-transport")) return "tourism";
  if (/^\/services\/(event|group|special)-transportation/.test(p)) return "event_group";
  if (p.startsWith("/services/chauffeur-services") || p.startsWith("/luxury-transportation")) return "chauffeur";
  if (p.startsWith("/services/recovery-heavy-transport")) return "heavy";
  if (p.includes("partner-registration")) return "partner";
  if (p.startsWith("/fleet")) return "vehicle";
  if (p.startsWith("/blog")) return "guide";
  if (p === "" || p === "/") return "home";
  return "other";
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || isTestVisit()) return;
  try {
    const path = window.location.pathname;
    window.gtag?.("event", event, { page_path: path, page_group: pageGroup(path), language: path.startsWith("/ar") ? "ar" : "en", ...params });
  } catch {
    /* analytics must never break the page */
  }
}

const LEAD_FLAG = "rs_lead_counted";

/** Call only after the backend accepted an enquiry. */
export function trackLead(params: Params & { complete: boolean }) {
  if (typeof window === "undefined" || isTestVisit()) return;
  const { complete, ...rest } = params;
  track(complete ? "inquiry_complete" : "inquiry_incomplete", rest);
  let counted = false;
  try {
    counted = window.sessionStorage.getItem(LEAD_FLAG) === "1";
    window.sessionStorage.setItem(LEAD_FLAG, "1");
  } catch {
    /* storage blocked: count the lead rather than lose it */
  }
  if (!counted) track("generate_lead", { ...rest, complete });
}
