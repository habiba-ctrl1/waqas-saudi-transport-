import { formServiceKeys } from "./site";
import { DURATIONS, emptyEnquiry, sanitizeAttribution, usesDuration, validPhone, type EnquiryInput } from "./enquiry";

/**
 * Booking request form (Dec 2026 redesign): one short form for every passenger page, in English and Arabic.
 * Shared by the browser (instant validation, WhatsApp message) and the server (authority, CRM mapping), so both
 * sides apply exactly the same rules.
 *
 * Fields: pickup, destination, travel date, passengers, luggage, vehicle, trip type, return date (round trip only),
 * name, WhatsApp number. There is deliberately no pickup time (owner, 2026-12-14): the team asks for it on WhatsApp.
 * Chauffeur / hourly / event pages add one service-specific field, the duration.
 */

export const BOOKING_VEHICLES = ["sedan", "suv", "staria", "not_sure"] as const;
export type BookingVehicle = (typeof BOOKING_VEHICLES)[number];
export const TRIP_TYPES = ["one_way", "round_trip"] as const;
export type TripType = (typeof TRIP_TYPES)[number];

/** Value stored in the CRM (inquiries.vehicle_pref, free text, English). "Not sure" is stored as empty = "Not sure – recommend". */
export const VEHICLE_CRM_VALUE: Record<BookingVehicle, string> = {
  sedan: "Sedan",
  suv: "SUV / GMC",
  staria: "Hyundai Staria",
  not_sure: "",
};

/** Key sent to GA4 vehicle_selection (same values the old form used, so reports stay comparable). */
export const VEHICLE_ANALYTICS_KEY: Record<BookingVehicle, string> = {
  sedan: "sedan", suv: "gmc-yukon", staria: "hyundai-staria", not_sure: "any",
};

/** Maps a vehicle handed over by a vehicle page (fleet value, e.g. "Chevrolet Suburban") onto one of the four cards. */
export function vehicleFromFleetValue(v?: string): BookingVehicle {
  if (!v) return "not_sure";
  const s = v.toLowerCase();
  if (/staria/.test(s)) return "staria";
  if (/gmc|yukon|suburban|tahoe|prado|suv|lexus|vip/.test(s)) return "suv";
  if (/sedan|camry|sonata|taurus/.test(s)) return "sedan";
  return "not_sure";
}

export const LIMITS = { text: 160, passengers: { min: 1, max: 50 }, luggage: { min: 0, max: 50 } } as const;

export type BookingInput = {
  pickup: string;
  dropoff: string;
  /** YYYY-MM-DD */
  date: string;
  passengers: number;
  luggage: number;
  vehicle: BookingVehicle;
  tripType: TripType;
  /** YYYY-MM-DD, round trip only */
  returnDate: string;
  name: string;
  phone: string;
  /** Service-specific: duration for chauffeur / hourly / event pages (one of DURATIONS), else "". */
  hours: string;
  service: string;
  locale: "en" | "ar";
  source: string;
  attribution: Record<string, string>;
  /** honeypot — must be empty */
  website: string;
  startedAt: number;
};

export type BookingField = "pickup" | "dropoff" | "date" | "passengers" | "luggage" | "vehicle" | "tripType" | "returnDate" | "name" | "phone" | "hours";
export type BookingErrorCode = "required" | "pastDate" | "badDate" | "returnBefore" | "phone" | "name" | "range" | "same";
export type BookingErrors = Partial<Record<BookingField, BookingErrorCode>>;

/** Field order on screen: the first failing field gets focus. */
export const FIELD_ORDER: BookingField[] = ["pickup", "dropoff", "tripType", "date", "returnDate", "hours", "passengers", "luggage", "vehicle", "name", "phone"];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Calendar date YYYY-MM-DD as seen in Saudi Arabia (UTC+3, no DST). Customers book Saudi trips, so Riyadh's "today" is the reference. */
export function riyadhToday(now = new Date()): string {
  return new Date(now.getTime() + 3 * 3600_000).toISOString().slice(0, 10);
}

const validIso = (d: string) => {
  if (!ISO_DATE.test(d)) return false;
  const dt = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === d;
};

/**
 * Normalises a WhatsApp number: Arabic-Indic digits become 0-9, spaces/dashes/brackets go, "00" becomes "+".
 * A Saudi local number (05XXXXXXXX or 5XXXXXXXX) becomes +9665XXXXXXXX. Returns "" when it cannot be a real number.
 */
export function normalizePhone(raw: string): string {
  const latin = raw.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06f0));
  let s = latin.trim().replace(/[\s\-().]/g, "");
  if (s.startsWith("00")) s = `+${s.slice(2)}`;
  if (!/^\+?\d+$/.test(s)) return "";
  if (/^05\d{8}$/.test(s)) s = `+966${s.slice(1)}`;
  else if (/^5\d{8}$/.test(s)) s = `+966${s}`;
  else if (/^9665\d{8}$/.test(s)) s = `+${s}`;
  const digits = s.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return "";
  // A Saudi number must be a 9-digit mobile after +966.
  if (s.startsWith("+966") && !/^\+9665\d{8}$/.test(s)) return "";
  return s.startsWith("+") ? s : `+${s}`;
}

export const validWhatsApp = (p: string) => normalizePhone(p) !== "" && validPhone(normalizePhone(p));

/** Shared by client (UX) and server (authority). `today` is the YYYY-MM-DD reference date (Riyadh by default). */
export function validateBooking(d: BookingInput, today = riyadhToday()): BookingErrors {
  const e: BookingErrors = {};
  if (!d.pickup.trim()) e.pickup = "required";
  if (!d.dropoff.trim()) e.dropoff = "required";
  else if (d.pickup.trim() && d.pickup.trim().toLowerCase() === d.dropoff.trim().toLowerCase() && !usesDuration(d.service)) e.dropoff = "same";
  if (!d.date) e.date = "required";
  else if (!validIso(d.date)) e.date = "badDate";
  // One day of grace for visitors whose own clock is behind Riyadh (e.g. booking late at night from Europe).
  else if (d.date < shiftDays(today, -1)) e.date = "pastDate";
  if (!(TRIP_TYPES as readonly string[]).includes(d.tripType)) e.tripType = "required";
  if (d.tripType === "round_trip") {
    if (!d.returnDate) e.returnDate = "required";
    else if (!validIso(d.returnDate)) e.returnDate = "badDate";
    else if (d.date && d.returnDate < d.date) e.returnDate = "returnBefore";
  }
  if (!Number.isInteger(d.passengers) || d.passengers < LIMITS.passengers.min || d.passengers > LIMITS.passengers.max) e.passengers = "range";
  if (!Number.isInteger(d.luggage) || d.luggage < LIMITS.luggage.min || d.luggage > LIMITS.luggage.max) e.luggage = "range";
  if (!(BOOKING_VEHICLES as readonly string[]).includes(d.vehicle)) e.vehicle = "required";
  if (d.service === "hourly" && !d.hours) e.hours = "required";
  if (!d.name.trim()) e.name = "required";
  else if (d.name.trim().length < 2 || !/\p{L}/u.test(d.name)) e.name = "name";
  if (!d.phone.trim()) e.phone = "required";
  else if (!validWhatsApp(d.phone)) e.phone = "phone";
  return e;
}

export function shiftDays(iso: string, days: number): string {
  const dt = new Date(`${iso}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

/** Server-side: coerce unknown JSON into a trimmed, length-capped BookingInput, or null when it is not a booking payload. */
export function sanitizeBooking(raw: unknown): BookingInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (r.booking !== true) return null;
  const s = (k: string, max: number = LIMITS.text) => (typeof r[k] === "string" ? (r[k] as string).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");
  const n = (k: string) => {
    const v = r[k];
    const num = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
    return Number.isFinite(num) ? num : NaN;
  };
  const service = s("service", 20);
  const tripType = s("tripType", 12);
  const vehicle = s("vehicle", 12);
  const hours = s("hours", 10);
  return {
    pickup: s("pickup"),
    dropoff: s("dropoff"),
    date: s("date", 10),
    passengers: n("passengers"),
    luggage: n("luggage"),
    vehicle: (BOOKING_VEHICLES as readonly string[]).includes(vehicle) ? (vehicle as BookingVehicle) : ("" as BookingVehicle),
    tripType: (TRIP_TYPES as readonly string[]).includes(tripType) ? (tripType as TripType) : ("" as TripType),
    returnDate: tripType === "round_trip" ? s("returnDate", 10) : "",
    name: s("name"),
    phone: s("phone", 24),
    service: (formServiceKeys as readonly string[]).includes(service) ? service : "intercity",
    hours: usesDuration(service) && (DURATIONS as readonly string[]).includes(hours) ? hours : "",
    locale: s("locale", 2) === "ar" ? "ar" : "en",
    source: s("source", 200),
    attribution: sanitizeAttribution(r.attribution),
    website: s("website"),
    startedAt: typeof r.startedAt === "number" ? r.startedAt : 0,
  };
}

/** Marker stored in NOT NULL columns the form does not ask for (pickup time), same as the quick form. */
export const BOOKING_TBC = "TBC";

/**
 * Maps a validated booking onto the full enquiry shape the CRM, alert email and database already use.
 * Every field the customer typed lands in its own column; nothing is dropped. The phone is stored normalised (+966…).
 */
export function bookingToEnquiry(b: BookingInput): EnquiryInput {
  return {
    ...emptyEnquiry(),
    service: b.service,
    pickup: b.pickup,
    dropoff: b.dropoff,
    date: b.date,
    time: BOOKING_TBC,
    passengers: String(b.passengers),
    luggage: String(b.luggage),
    smallBags: "",
    childSeats: "0",
    tripType: b.tripType,
    returnDate: b.tripType === "round_trip" ? b.returnDate : "",
    // inquiries.return_time is nullable; the alert email shows it only when given.
    returnTime: "",
    vehicle: VEHICLE_CRM_VALUE[b.vehicle] ?? "",
    hours: b.hours,
    name: b.name,
    phone: normalizePhone(b.phone) || b.phone,
    email: "",
    notes: "",
    consent: true,
    locale: b.locale,
    source: b.source,
    attribution: b.attribution,
    website: b.website,
    startedAt: b.startedAt,
  };
}

/* ------------------------------------------------------------------ WhatsApp message */

const COPY = {
  en: {
    intro: (brand: string) => `Hello ${brand}! I'd like to request a quote for a private transfer.`,
    details: "Booking Details:",
    pickup: "Pickup", dropoff: "Destination", date: "Travel Date", passengers: "Passengers", luggage: "Luggage",
    vehicle: "Vehicle", trip: "Trip Type", ret: "Return Date", duration: "Duration",
    outro: "Please share the availability and quotation.",
    vehicles: { sedan: "Sedan", suv: "SUV / GMC", staria: "Staria", not_sure: "Not sure (please recommend)" } as Record<BookingVehicle, string>,
    trips: { one_way: "One Way", round_trip: "Round Trip" } as Record<TripType, string>,
  },
  ar: {
    intro: (brand: string) => `مرحباً ${brand}، أرغب في طلب عرض سعر لرحلة توصيل خاصة.`,
    details: "تفاصيل الحجز:",
    pickup: "مكان الانطلاق", dropoff: "الوجهة", date: "تاريخ السفر", passengers: "عدد الركاب", luggage: "عدد الحقائب",
    vehicle: "نوع السيارة", trip: "نوع الرحلة", ret: "تاريخ العودة", duration: "المدة",
    outro: "أرجو إفادتي بمدى التوفر وعرض السعر.",
    vehicles: { sedan: "سيدان", suv: "دفع رباعي / جمس", staria: "ستاريا", not_sure: "غير متأكد (أرجو الترشيح)" } as Record<BookingVehicle, string>,
    trips: { one_way: "ذهاب فقط", round_trip: "ذهاب وعودة" } as Record<TripType, string>,
  },
} as const;

const DURATION_TEXT = {
  en: (h: string) => (h === "full_day" ? "Full day" : h === "multi_day" ? "Several days" : `${h} hours`),
  ar: (h: string) => (h === "full_day" ? "يوم كامل" : h === "multi_day" ? "عدة أيام" : `${h} ساعات`),
};

/** "Fri, 18 Dec 2026" / "الجمعة، 18 ديسمبر 2026" (Gregorian, Latin digits on both sites, matching the rest of the site). */
export function formatBookingDate(iso: string, locale: "en" | "ar"): string {
  if (!validIso(iso)) return iso;
  const dt = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(dt);
}

export const vehicleLabel = (v: BookingVehicle, locale: "en" | "ar") => COPY[locale].vehicles[v] ?? v;
export const tripLabel = (t: TripType, locale: "en" | "ar") => COPY[locale].trips[t] ?? t;

/**
 * The WhatsApp message, exactly in the owner's structure. Built from the SAVED booking (the server echoes the stored
 * values back), so what the team reads on WhatsApp matches the CRM row.
 */
export function buildBookingMessage(
  b: Pick<BookingInput, "pickup" | "dropoff" | "date" | "passengers" | "luggage" | "vehicle" | "tripType" | "returnDate" | "hours">,
  locale: "en" | "ar",
  brand = "RideSaudi.com",
): string {
  const c = COPY[locale];
  const lines = [
    c.intro(brand),
    "",
    c.details,
    `• ${c.pickup}: ${b.pickup}`,
    `• ${c.dropoff}: ${b.dropoff}`,
    `• ${c.date}: ${formatBookingDate(b.date, locale)}`,
    `• ${c.passengers}: ${b.passengers}`,
    `• ${c.luggage}: ${b.luggage}`,
    `• ${c.vehicle}: ${c.vehicles[b.vehicle] ?? b.vehicle}`,
    `• ${c.trip}: ${c.trips[b.tripType] ?? b.tripType}`,
    ...(b.tripType === "round_trip" && b.returnDate ? [`• ${c.ret}: ${formatBookingDate(b.returnDate, locale)}`] : []),
    ...(b.hours ? [`• ${c.duration}: ${DURATION_TEXT[locale](b.hours)}`] : []),
    "",
    c.outro,
  ];
  return lines.join("\n");
}
