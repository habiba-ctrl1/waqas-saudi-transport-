import type { EnquiryInput } from "./enquiry";

/**
 * Lead completeness for passenger enquiries. "Complete" only says the customer gave everything a quotation needs; it is
 * never a claim that the lead is qualified. Qualified / unqualified / quote sent / booked stay human decisions, recorded
 * with the CRM status (src/server/db/schema.ts inquiryStatus):
 *   new                                        -> new inquiry
 *   waiting_for_details                        -> incomplete inquiry
 *   checking_availability, preparing_quotation -> qualified lead
 *   lost, cancelled                            -> unqualified or lost lead
 *   quotation_sent, follow_up_required         -> quote sent
 *   accepted, booked                           -> booking confirmed
 */
export type LeadField = "name" | "phone" | "pickup" | "dropoff" | "date" | "time" | "passengers" | "luggage" | "returnDate" | "flight";
export type LeadCheck = { complete: boolean; missing: LeadField[] };

const PLACEHOLDER = "TBC";
const given = (s: string | undefined) => Boolean(s && s.trim() && s.trim() !== PLACEHOLDER);

export function checkLead(d: Pick<EnquiryInput, "service" | "name" | "phone" | "pickup" | "dropoff" | "date" | "time" | "passengers" | "luggage" | "tripType" | "returnDate" | "flight">, opts?: { optional?: LeadField[] }): LeadCheck {
  const missing: LeadField[] = [];
  for (const k of ["name", "phone", "pickup", "dropoff", "date", "time", "passengers", "luggage"] as const) if (!given(d[k])) missing.push(k);
  if (d.tripType === "round_trip" && !given(d.returnDate)) missing.push("returnDate");
  if (d.service === "airport" && !given(d.flight)) missing.push("flight");
  // A missing flight number delays nothing: it is asked for on WhatsApp, so it does not make the lead incomplete.
  // Fields a form deliberately does not ask for (e.g. pickup time on the booking form) are still listed to ask, but do not make it incomplete.
  const optional = new Set<LeadField>(["flight", ...(opts?.optional ?? [])]);
  return { complete: missing.every((m) => optional.has(m)), missing };
}

const LABEL: Record<LeadField, string> = {
  name: "name", phone: "WhatsApp number", pickup: "pickup", dropoff: "destination", date: "date", time: "pickup time",
  passengers: "passengers", luggage: "luggage", returnDate: "return date", flight: "flight number",
};

/** One staff-facing line for the CRM row and the alert email. */
export function leadCheckLine(c: LeadCheck): string {
  const ask = c.missing.length ? ` Ask for: ${c.missing.map((m) => LABEL[m]).join(", ")}.` : "";
  return c.complete ? `Lead check: complete details.${ask}` : `Lead check: incomplete.${ask}`;
}

/**
 * Buying-intent grade for passenger enquiries (added 2026-12-15). A first sort for staff, so private-transfer buyers are
 * answered first. It reads only what the customer typed and never replaces the CRM status, which staff still decide:
 *   A  high intent : every detail a quotation needs, for a private vehicle
 *   B  medium      : a private request with details still missing
 *   C  low         : asks for a shared seat, a per-person fare, a carpool or "the cheapest" ride (not our service)
 *   D  invalid     : job or driver-recruitment requests, link / SEO sellers, or pickup and destination the same text
 * Arabic and English phrases are matched on normalised text (lower case, Arabic letter variants folded, no diacritics).
 */
export type LeadGrade = "A" | "B" | "C" | "D";
export type LeadGradeResult = { grade: LeadGrade; reason: string };

/** Lower case, strip Arabic diacritics and tatweel, fold alef / ya / ta marbuta variants, collapse spaces. */
export function normaliseForMatch(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[آأإ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

/** Shared-seat and price-only phrases. "child seat" / "baby seat" / "car seat" are not matched (real private requests). */
const SHARED_EN = /\b(shared (ride|taxi|car|cab|seat|transport|trip)|share (a |the )?(ride|taxi|car|cab)|ride ?share|ride-sharing|car ?pool(ing)?|per (seat|person|head|passenger)|one seat|1 seat|single seat|(a|one|two|2) seats? only|seat only|cheapest|lowest (price|fare))\b/;
const SHARED_AR = [
  "مشترك", "مشاركه", "توصيل جماعي", "بالمقعد", "بالكرسي", "مقعد واحد", "كرسي واحد", "بالنفر", "للنفر", "على النفر",
  "للراكب", "بالراكب", "الراكب الواحد", "ارخص", "اقل سعر",
].map(normaliseForMatch);

/** Job seekers, driver recruitment and link / SEO sellers: not customers. */
const INVALID_EN = /\b(vacanc(y|ies)|recruit(ment|ing)?|(looking for|need|want|searching for) (a )?(job|work)|job (as|for) (a )?driver|driver (job|jobs|vacancy|position|post)|apply(ing)? (as|for) (a )?(driver|job)|my (cv|resume)|backlinks?|guest post|seo services?)\b/;
const INVALID_AR = ["ابحث عن وظيفه", "اريد وظيفه", "ابغى وظيفه", "ابي وظيفه", "وظائف", "توظيف", "اريد العمل سائق", "ابغى اشتغل", "ابي اشتغل", "سيرتي الذاتيه"].map(normaliseForMatch);

const hasAny = (text: string, re: RegExp, list: string[]) => re.test(text) || list.some((w) => text.includes(w));

export function gradeLead(
  d: Pick<EnquiryInput, "pickup" | "dropoff" | "notes"> & Partial<Pick<EnquiryInput, "service">>,
  check: LeadCheck,
): LeadGradeResult {
  const text = normaliseForMatch([d.pickup, d.dropoff, d.notes].filter(Boolean).join(" \n "));
  if (hasAny(text, INVALID_EN, INVALID_AR)) return { grade: "D", reason: "job, recruitment or sales message, not a trip" };
  const from = normaliseForMatch(d.pickup || "");
  const to = normaliseForMatch(d.dropoff || "");
  const timeBased = /hourly|chauffeur|event|tour|ziyarat/.test(d.service || "");
  if (from && from !== "tbc" && from === to && !timeBased) return { grade: "D", reason: "pickup and destination are the same" };
  if (hasAny(text, SHARED_EN, SHARED_AR)) return { grade: "C", reason: "asks for a shared seat, per-person fare or the cheapest ride" };
  if (check.complete) return { grade: "A", reason: "complete details for a private vehicle" };
  return { grade: "B", reason: "private request, details still missing" };
}

/** One staff-facing line for the CRM row and the alert email, e.g. "Lead grade: A (complete details for a private vehicle)." */
export function leadGradeLine(g: LeadGradeResult): string {
  return `Lead grade: ${g.grade} (${g.reason}).`;
}
