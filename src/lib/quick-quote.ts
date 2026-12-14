import { formServiceKeys } from "./site";
import { DURATIONS, emptyEnquiry, sanitizeAttribution, type EnquiryInput } from "./enquiry";
import { INTENT_SERVICE, VEHICLE_OPTIONS, VEHICLE_VALUE, isIntent, pickIntentValues, type Intent, type IntentValues } from "./quote-intents";

/**
 * Three-field quick quote (route, date, WhatsApp number) shown above the fold.
 * It creates a normal enquiry row so the team can follow up on WhatsApp; the full form below stays available.
 */
export type QuickInput = {
  route: string;
  date: string;
  phone: string;
  service: string;
  locale: string;
  source: string;
  attribution: Record<string, string>;
  /** honeypot — must be empty */
  website: string;
  startedAt: number;
  /** Intent-based form (airport, route, chauffeur, corporate, event, umrah); absent for the legacy 3-field payload. */
  intent?: Intent;
  fields?: IntentValues;
};

export type QuickErrorCode = "required" | "phone" | "date";
export type QuickErrors = Partial<Record<"route" | "date" | "phone", QuickErrorCode>>;

const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

export function validateQuick(q: Pick<QuickInput, "route" | "date" | "phone">, today = new Date()): QuickErrors {
  const e: QuickErrors = {};
  if (!q.route.trim()) e.route = "required";
  if (!q.phone.trim()) e.phone = "required";
  else if (!PHONE_RE.test(q.phone.trim())) e.phone = "phone";
  if (!q.date) e.date = "required";
  else {
    const picked = new Date(`${q.date}T00:00:00`);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    if (Number.isNaN(picked.getTime()) || picked < start) e.date = "date";
  }
  return e;
}

/** Server-side: coerce unknown JSON into a trimmed QuickInput, or null when it is not a quick-quote payload. */
export function sanitizeQuick(raw: unknown): QuickInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (r.quick !== true) return null;
  const s = (k: string, max = 160) => (typeof r[k] === "string" ? (r[k] as string).trim().slice(0, max) : "");
  const service = s("service", 20);
  const intent = isIntent(r.intent) ? r.intent : undefined;
  const fields = intent ? pickIntentValues(intent, r.fields) : undefined;
  return {
    intent,
    fields,
    route: fields ? [fields.from, fields.to].filter(Boolean).join(" to ") || fields.eventName || fields.company || "" : s("route"),
    date: fields ? fields.date ?? "" : s("date", 10),
    phone: fields ? fields.phone ?? "" : s("phone", 20),
    service: (formServiceKeys as readonly string[]).includes(service) ? service : intent ? INTENT_SERVICE[intent] : "intercity",
    locale: s("locale", 2),
    source: s("source", 200),
    attribution: sanitizeAttribution(r.attribution),
    website: s("website"),
    startedAt: typeof r.startedAt === "number" ? r.startedAt : 0,
  };
}

/** Marker the CRM shows in place of fields the quick form does not ask for. */
export const QUICK_TBC = "TBC";

/**
 * Maps a quick quote onto the full enquiry shape. The route goes into pickup (free text, e.g. "Jeddah Airport to Makkah"),
 * and the notes say it came from the quick form so the team asks for time, passengers and luggage on WhatsApp.
 * Submitting the quick form is the consent: the form shows the privacy notice next to its button.
 */
export function quickToEnquiry(q: QuickInput): EnquiryInput {
  if (q.intent && q.fields) return intentToEnquiry(q.intent, q.fields, q);
  return {
    ...emptyEnquiry(),
    service: q.service,
    pickup: q.route,
    dropoff: QUICK_TBC,
    date: q.date,
    time: QUICK_TBC,
    name: "Quick quote (WhatsApp)",
    phone: q.phone,
    notes: "Sent from the 3-field quick quote form. Ask on WhatsApp for pickup time, passengers, luggage and vehicle.",
    consent: true,
    locale: q.locale,
    source: q.source,
    attribution: q.attribution,
    website: q.website,
    startedAt: q.startedAt,
  };
}

const DURATION_TEXT: Record<string, string> = { "4": "4 hours", "8": "8 hours", full_day: "Full day", multi_day: "Several days" };

/** Plain-English summary for staff (CRM notes). Customer-facing text is built in the browser, in the visitor's language. */
function staffMessage(intent: Intent, f: IntentValues): string {
  const base = staffBase(intent, f);
  const car = vehicleValue(f);
  return car ? `${base} Preferred vehicle: ${car}.` : base;
}

/** The chip key (sedan, suv, van, vip) as the CRM's fleet category value; "" when none was picked. */
function vehicleValue(f: IntentValues): string {
  return f.vehicle && (VEHICLE_OPTIONS as readonly string[]).includes(f.vehicle) ? VEHICLE_VALUE[f.vehicle as keyof typeof VEHICLE_VALUE] : "";
}

function staffBase(intent: Intent, f: IntentValues): string {
  const v = (s?: string) => s || "-";
  switch (intent) {
    case "airport": return `Airport transfer from ${v(f.from)} to ${v(f.to)} on ${v(f.date)} at ${v(f.time)} for ${v(f.passengers)} passengers.`;
    case "route": return `Private transfer from ${v(f.from)} to ${v(f.to)} on ${v(f.date)} for ${v(f.passengers)} passengers.`;
    case "chauffeur": return `Chauffeur from ${v(f.from)} on ${v(f.date)}, ${DURATION_TEXT[f.duration ?? ""] ?? v(f.duration)}, ${v(f.passengers)} passengers.`;
    case "corporate": return `Business quote for ${v(f.company)} (contact ${v(f.contact)}), service: ${v(f.serviceType)}, ${v(f.passengers)} passengers.`;
    case "event": return `Event transport for "${v(f.eventName)}" at ${v(f.venue)} on ${v(f.date)}, ${v(f.guests)} guests.`;
    case "umrah": return `Pilgrim transfer from ${v(f.from)} to ${v(f.to)}, arriving ${v(f.date)}, ${v(f.passengers)} pilgrims.`;
  }
}

/** Maps an intent-based quick quote onto the full enquiry shape. Fields the form did not ask for stay "TBC". */
function intentToEnquiry(intent: Intent, f: IntentValues, q: QuickInput): EnquiryInput {
  const hours = (DURATIONS as readonly string[]).includes(f.duration ?? "") ? f.duration ?? "" : "";
  return {
    ...emptyEnquiry(),
    service: q.service,
    pickup: f.from || f.venue || f.company || QUICK_TBC,
    dropoff: f.to || QUICK_TBC,
    date: f.date || q.date,
    time: f.time || QUICK_TBC,
    passengers: f.passengers || f.guests || "",
    vehicle: vehicleValue(f),
    hours: q.service === "chauffeur" || q.service === "hourly" || q.service === "event" ? hours : "",
    company: intent === "corporate" ? f.company ?? "" : "",
    name: f.contact || "Quick quote (WhatsApp)",
    phone: f.phone ?? q.phone,
    email: f.email ?? "",
    notes: `${staffMessage(intent, f)}\nSent from the ${intent} quote form. Ask on WhatsApp for anything not listed (luggage, vehicle, one way or return).`,
    consent: true,
    locale: q.locale,
    source: q.source,
    attribution: q.attribution,
    website: q.website,
    startedAt: q.startedAt,
  };
}
