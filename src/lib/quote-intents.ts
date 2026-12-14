import { validPhone } from "./enquiry";

/**
 * Intent-based quote forms. One form template per visitor intent, each with 5-6 fields at most.
 * Shared by the browser (instant validation, message preview) and the server (authority, CRM mapping).
 *
 *   airport    pickup, drop-off, date, time, passengers, WhatsApp
 *   route      from, to, date, passengers, vehicle (optional), WhatsApp   (city-to-city and cross-border; from/to pre-filled on route pages)
 *   chauffeur  pickup, date, duration, passengers, vehicle (optional), WhatsApp
 *   corporate  company, contact name, service type, passengers, email (optional), WhatsApp
 *   event      event name, venue, date, guests, WhatsApp
 *   umrah      pickup city, destination, arrival date, pilgrims, vehicle (optional), WhatsApp
 *
 * Vehicle (2026-12-14): an optional one-tap choice of vehicle class, so the team can see who wants a GMC Yukon-class SUV
 * or a VIP car before replying and quote that vehicle first. It is never required, and the airport form keeps its 6 fields.
 * The classes are the owner-confirmed fleet categories in content/fleet.ts (no new vehicle is claimed).
 */
export const INTENTS = ["airport", "route", "chauffeur", "corporate", "event", "umrah"] as const;
export type Intent = (typeof INTENTS)[number];

export type FieldKey =
  | "from" | "to" | "date" | "time" | "passengers" | "duration"
  | "company" | "contact" | "serviceType" | "email" | "eventName" | "venue" | "guests" | "phone" | "vehicle";

export type FieldKind = "text" | "date" | "time" | "count" | "chips" | "email" | "tel";
export type FieldDef = { key: FieldKey; kind: FieldKind; required: boolean; options?: readonly string[] };

export const DURATION_OPTIONS = ["4", "8", "full_day", "multi_day"] as const;
export const SERVICE_TYPE_OPTIONS = ["airport", "intercity", "chauffeur", "events"] as const;
export const VEHICLE_OPTIONS = ["sedan", "suv", "van", "vip"] as const;

/** CRM vehicle preference for each chip: the fleet category `value` strings from content/fleet.ts, so the CRM and GA4 vehicle key read them as before. */
export const VEHICLE_VALUE: Record<(typeof VEHICLE_OPTIONS)[number], string> = {
  sedan: "Sedan", suv: "GMC Yukon", van: "Hyundai Staria", vip: "Luxury SUV / VIP",
};

const phone: FieldDef = { key: "phone", kind: "tel", required: true };
const date: FieldDef = { key: "date", kind: "date", required: true };
const pax: FieldDef = { key: "passengers", kind: "count", required: true };
const vehicle: FieldDef = { key: "vehicle", kind: "chips", required: false, options: VEHICLE_OPTIONS };

export const INTENT_FIELDS: Record<Intent, readonly FieldDef[]> = {
  airport: [
    { key: "from", kind: "text", required: true },
    { key: "to", kind: "text", required: true },
    date,
    { key: "time", kind: "time", required: true },
    pax,
    phone,
  ],
  route: [{ key: "from", kind: "text", required: true }, { key: "to", kind: "text", required: true }, date, pax, vehicle, phone],
  chauffeur: [{ key: "from", kind: "text", required: true }, date, { key: "duration", kind: "chips", required: true, options: DURATION_OPTIONS }, pax, vehicle, phone],
  corporate: [
    { key: "company", kind: "text", required: true },
    { key: "contact", kind: "text", required: true },
    { key: "serviceType", kind: "chips", required: true, options: SERVICE_TYPE_OPTIONS },
    pax,
    { key: "email", kind: "email", required: false },
    phone,
  ],
  event: [{ key: "eventName", kind: "text", required: true }, { key: "venue", kind: "text", required: true }, date, { key: "guests", kind: "count", required: true }, phone],
  umrah: [{ key: "from", kind: "text", required: true }, { key: "to", kind: "text", required: true }, date, pax, vehicle, phone],
};

/** Service key stored in the CRM for each intent (the page can refine "route" to "crossborder"). */
export const INTENT_SERVICE: Record<Intent, string> = {
  airport: "airport", route: "intercity", chauffeur: "chauffeur", corporate: "corporate", event: "event", umrah: "umrah",
};

export const isIntent = (v: unknown): v is Intent => typeof v === "string" && (INTENTS as readonly string[]).includes(v);

export type IntentValues = Partial<Record<FieldKey, string>>;
export type IntentErrorCode = "required" | "phone" | "date" | "number" | "email";
export type IntentErrors = Partial<Record<FieldKey, IntentErrorCode>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LEN: Partial<Record<FieldKey, number>> = { phone: 20, date: 10, time: 5, passengers: 3, guests: 4, duration: 10, serviceType: 12, vehicle: 10 };
export const maxLen = (k: FieldKey) => MAX_LEN[k] ?? 160;

export function validateField(def: FieldDef, raw: string | undefined, today = new Date()): IntentErrorCode | undefined {
  const v = (raw ?? "").trim();
  if (!v) return def.required ? "required" : undefined;
  switch (def.kind) {
    case "tel": return validPhone(v) ? undefined : "phone";
    case "email": return EMAIL_RE.test(v) ? undefined : "email";
    case "count": { const n = Number(v); return Number.isInteger(n) && n >= 1 && n <= (def.key === "guests" ? 5000 : 100) ? undefined : "number"; }
    case "date": {
      const picked = new Date(`${v}T00:00:00`);
      const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
      return Number.isNaN(picked.getTime()) || picked < start ? "date" : undefined;
    }
    case "chips": return def.options && !def.options.includes(v) ? "required" : undefined;
    default: return undefined;
  }
}

export function validateIntent(intent: Intent, values: IntentValues, today = new Date()): IntentErrors {
  const errors: IntentErrors = {};
  for (const def of INTENT_FIELDS[intent]) {
    const code = validateField(def, values[def.key], today);
    if (code) errors[def.key] = code;
  }
  return errors;
}

/** Keeps only the fields this intent uses, trimmed and length-capped (server side). */
export function pickIntentValues(intent: Intent, raw: unknown): IntentValues {
  const out: IntentValues = {};
  if (!raw || typeof raw !== "object") return out;
  const r = raw as Record<string, unknown>;
  for (const def of INTENT_FIELDS[intent]) {
    const v = r[def.key];
    if (typeof v === "string") out[def.key] = v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLen(def.key));
  }
  return out;
}

/** Pre-written WhatsApp / CRM message per intent. `t` is the translator for the `qf.message` namespace. */
export function buildMessage(intent: Intent, v: IntentValues, t: (key: string, values: Record<string, string>) => string, durationLabel?: string, typeLabel?: string, vehicleLabel?: string): string {
  const x = (s: string | undefined) => (s && s.trim() ? s.trim() : "-");
  const base = t(intent, {
    from: x(v.from), to: x(v.to), date: x(v.date), time: x(v.time), passengers: x(v.passengers), guests: x(v.guests),
    duration: x(durationLabel ?? v.duration), company: x(v.company), contact: x(v.contact), serviceType: x(typeLabel ?? v.serviceType),
    eventName: x(v.eventName), venue: x(v.venue),
  });
  return vehicleLabel ? `${base} ${t("vehicle", { vehicle: vehicleLabel })}` : base;
}

/** Which form a page gets, from its content path and service key. */
export function intentForPage(path: string, service?: string): Intent {
  if (path.startsWith("services/airport-transfers")) return "airport";
  if (path.startsWith("services/umrah-transport")) return "umrah";
  if (path.startsWith("services/event-transportation")) return "event";
  if (path.startsWith("services/chauffeur-services/business-chauffeur") || service === "corporate") return "corporate";
  if (path.startsWith("services/chauffeur-services") || path.startsWith("services/city-transport") || path.startsWith("services/tourism-transport") || path.startsWith("services/special-transportation") || path.startsWith("luxury-transportation") || service === "hourly" || service === "vip" || service === "luxury") return "chauffeur";
  return "route";
}
