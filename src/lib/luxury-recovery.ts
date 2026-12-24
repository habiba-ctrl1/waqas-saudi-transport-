/**
 * Luxury & exotic car recovery enquiry (owner brief 2026-12-20): shared by the client form (UX) and the API (authority).
 * Stored in the same `inquiries` table as every other lead, with serviceKey `luxury_car_recovery`, so it appears in the
 * CRM, gets an RS-YYMM-NNNN reference and the same alert email. Car details go into `special_requirements` as readable
 * lines (no database migration).
 */

export const LUXURY_SERVICE_KEY = "luxury_car_recovery";

export const LUX_CONDITIONS = ["running", "not_starting", "accident", "mechanical", "low_clearance", "other"] as const;
export const LUX_METHODS = ["half_down", "full_down", "enclosed", "recommend"] as const;

/** Suggestions only (datalist): any city may be typed. */
export const LUX_CITIES = {
  en: ["Riyadh", "Jeddah", "Dammam", "Al Khobar", "Dhahran", "Jubail", "Makkah", "Madinah", "Taif", "Abha", "AlUla", "Yanbu", "Tabuk", "NEOM"],
  ar: ["الرياض", "جدة", "الدمام", "الخبر", "الظهران", "الجبيل", "مكة المكرمة", "المدينة المنورة", "الطائف", "أبها", "العلا", "ينبع", "تبوك", "نيوم"],
} as const;

export type LuxuryInput = {
  name: string;
  phone: string;
  email: string;
  make: string;
  model: string;
  year: string;
  condition: string;
  pickupCity: string;
  pickupLocation: string;
  dropoffCity: string;
  dropoffLocation: string;
  method: string;
  date: string;
  notes: string;
  consent: boolean;
  locale: string;
  source: string;
  attribution: Record<string, string>;
  website: string;
  startedAt: number;
};

export type LuxuryErrorCode = "required" | "phone" | "email" | "date" | "year" | "consent";
export type LuxuryErrors = Partial<Record<keyof LuxuryInput, LuxuryErrorCode>>;

const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const YEAR_RE = /^(19[0-9]{2}|20[0-9]{2})$/;

export const emptyLuxury = (): LuxuryInput => ({
  name: "", phone: "", email: "", make: "", model: "", year: "", condition: "", pickupCity: "", pickupLocation: "",
  dropoffCity: "", dropoffLocation: "", method: "", date: "", notes: "", consent: false,
  locale: "en", source: "", attribution: {}, website: "", startedAt: 0,
});

export function validateLuxury(d: LuxuryInput, today = new Date()): LuxuryErrors {
  // Keys in form order, so the first error focused is the first one on screen.
  const e: LuxuryErrors = {};
  const need = (k: keyof LuxuryInput) => { if (!String(d[k]).trim()) e[k] = "required"; };
  need("make");
  need("model");
  if (d.year.trim() && !YEAR_RE.test(d.year.trim())) e.year = "year";
  if (!(LUX_CONDITIONS as readonly string[]).includes(d.condition)) e.condition = "required";
  for (const k of ["pickupCity", "pickupLocation", "dropoffCity", "dropoffLocation"] as const) need(k);
  if (!(LUX_METHODS as readonly string[]).includes(d.method)) e.method = "required";
  if (!d.date) e.date = "required";
  else {
    const picked = new Date(`${d.date}T00:00:00`);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    if (Number.isNaN(picked.getTime()) || picked < start) e.date = "date";
  }
  need("name");
  if (!d.phone.trim()) e.phone = "required";
  else if (!PHONE_RE.test(d.phone.trim())) e.phone = "phone";
  if (d.email.trim() && !EMAIL_RE.test(d.email.trim())) e.email = "email";
  if (!d.consent) e.consent = "consent";
  return e;
}

const pick = (v: string, list: readonly string[]) => (list.includes(v) ? v : "");

export function sanitizeLuxury(raw: unknown): LuxuryInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const s = (k: string, max = 160) => (typeof r[k] === "string" ? (r[k] as string).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max) : "");
  const att: Record<string, string> = {};
  if (r.attribution && typeof r.attribution === "object") {
    for (const [k, v] of Object.entries(r.attribution as Record<string, unknown>).slice(0, 12)) {
      if (typeof v === "string" && /^[a-z_]{2,20}$/.test(k)) att[k] = v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 200);
    }
  }
  return {
    name: s("name"), phone: s("phone", 20), email: s("email"), make: s("make", 60), model: s("model", 80), year: s("year", 4),
    condition: pick(s("condition", 20), LUX_CONDITIONS), pickupCity: s("pickupCity", 60), pickupLocation: s("pickupLocation", 200),
    dropoffCity: s("dropoffCity", 60), dropoffLocation: s("dropoffLocation", 200), method: pick(s("method", 20), LUX_METHODS),
    date: /^\d{4}-\d{2}-\d{2}$/.test(s("date", 10)) ? s("date", 10) : "", notes: s("notes", 1500), consent: r.consent === true,
    locale: s("locale", 2) === "ar" ? "ar" : "en", source: s("source", 200), attribution: att, website: s("website"),
    startedAt: typeof r.startedAt === "number" ? r.startedAt : 0,
  };
}

/** Staff-facing English labels (CRM row, alert email). */
export const CONDITION_LABEL: Record<string, string> = {
  running: "Running normally", not_starting: "Not starting", accident: "Accident damaged", mechanical: "Mechanical failure",
  low_clearance: "Low ground clearance", other: "Other (see notes)",
};
export const METHOD_LABEL: Record<string, string> = {
  half_down: "Hydraulic half-down recovery", full_down: "Hydraulic full-down recovery", enclosed: "Fully enclosed transportation",
  recommend: "Needs professional recommendation",
};

export const vehicleLine = (d: Pick<LuxuryInput, "make" | "model" | "year">) => [d.make, d.model, d.year].filter(Boolean).join(" ");
export const placeLine = (city: string, location: string) => [city, location].filter(Boolean).join(" - ");

/** Readable block for the CRM row and the alert email. */
export function luxurySummary(d: LuxuryInput): string {
  return [
    "LUXURY / EXOTIC CAR RECOVERY",
    `Service: ${LUXURY_SERVICE_KEY}`,
    `Vehicle: ${vehicleLine(d)}`,
    `Condition: ${CONDITION_LABEL[d.condition] ?? d.condition}`,
    `Requested method: ${METHOD_LABEL[d.method] ?? d.method}`,
    `Pickup: ${placeLine(d.pickupCity, d.pickupLocation)}`,
    `Destination: ${placeLine(d.dropoffCity, d.dropoffLocation)}`,
    `Preferred pickup date: ${d.date}`,
    "Photos: ask the customer to send them on WhatsApp with the reference.",
  ].join("\n");
}
