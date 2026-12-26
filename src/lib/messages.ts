import { CONTACT } from "@/config/contact";
import { money, paymentLabel } from "./quotation";

/**
 * Ready-to-send WhatsApp texts for the CRM. Pure functions; nothing is sent automatically, staff review each text
 * and open it in WhatsApp (wa.me) or copy it. Prices and margins never go into the driver message.
 */
export type MsgBooking = {
  reference: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: string;
  returnDate?: string | null; returnTime?: string | null; adults: number; children: number; largeBags: number; smallBags: number;
  vehiclePref?: string | null; flightNo?: string | null; driverName?: string | null; driverPhone?: string | null; vehicleModel?: string | null; vehiclePlate?: string | null;
  locale?: string | null;
};
export type MsgCustomer = { name: string; phone?: string | null; email?: string | null };
export type MsgQuote = { amount: string; currency: string; vehicle: string; paymentMethod: string; reference: string } | null;

/** Digits for wa.me. Saudi numbers typed without the country code (05…, 5…) get 966. */
export const waDigits = (phone?: string | null) => {
  const d = (phone ?? "").replace(/\D/g, "").replace(/^00/, "");
  return /^05\d{8}$/.test(d) ? `966${d.slice(1)}` : /^5\d{8}$/.test(d) ? `966${d}` : d;
};
export const waLink = (phone: string | null | undefined, message: string) => {
  const d = waDigits(phone);
  return d.length >= 8 ? `https://wa.me/${d}?text=${encodeURIComponent(message)}` : null;
};

export const prettyDate = (ymd: string) => {
  const d = new Date(`${ymd}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? ymd : d.toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });
};
/** "18:00" -> "6:00 PM"; anything that is not a time ("TBC") -> "To be confirmed". */
export const prettyTime = (hm?: string | null) => {
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(hm ?? "");
  return m ? `${Number(m[1]) % 12 || 12}:${m[2]} ${Number(m[1]) < 12 ? "AM" : "PM"}` : "To be confirmed";
};
/** Time beside the date in customer emails; a booking without an agreed time says so in the customer's language. */
export const emailTime = (hm: string | null | undefined, ar: boolean) =>
  /^([01]\d|2[0-3]):[0-5]\d$/.test(hm ?? "") ? (ar ? hm! : prettyTime(hm)) : ar ? "(وقت الانطلاق يُحدد لاحقًا)" : "(pickup time to be confirmed)";
/** Customers know their booking by the number on the quotation (RS-BK-0001); the enquiry number is the fallback. */
export const bookingRef = (quoteRef: string | null | undefined, inquiryRef: string) => quoteRef?.replace(/-R\d+$/, "") || inquiryRef;
const bags = (b: MsgBooking) => {
  const n = b.largeBags + b.smallBags;
  return n ? `${n} bag${n === 1 ? "" : "s"}` : "no luggage";
};
const pax = (b: MsgBooking) => `${b.adults + b.children} passenger${b.adults + b.children === 1 ? "" : "s"}`;
const trip = (b: MsgBooking) => (b.tripType === "round_trip" ? "round trip" : "one way");

/** English job message for the driver or partner. Cash is only mentioned when the driver must collect it. */
export function driverMessage(b: MsgBooking, c: MsgCustomer, q: MsgQuote): string {
  const cash = q && q.paymentMethod === "cash";
  return [
    `NEW BOOKING - ${b.reference}`,
    "",
    `Route: ${b.pickup} to ${b.dropoff} (${trip(b)})`,
    `Date: ${prettyDate(b.pickupDate)}`,
    `Pickup time: ${b.pickupTime}`,
    ...(b.tripType === "round_trip" && b.returnDate ? [`Return: ${prettyDate(b.returnDate)}${b.returnTime ? ` ${b.returnTime}` : ""}`] : []),
    `Client: ${c.name}`,
    `Client number: ${c.phone || "-"}`,
    `Passengers: ${pax(b)}, ${bags(b)}`,
    `Vehicle: ${b.vehicleModel || q?.vehicle || b.vehiclePref || "SUV"}${b.vehiclePlate ? ` (${b.vehiclePlate})` : ""}`,
    ...(b.flightNo ? [`Flight: ${b.flightNo}`] : []),
    ...(q ? [`Payment: ${cash ? `${money(q.amount, q.currency).replace("SAR ", "")} SAR CASH ON PICKUP` : `${paymentLabel(q.paymentMethod)}. Do not collect cash.`}`] : []),
    "",
    "Please confirm and contact the client for the exact pickup location.",
  ].join("\n");
}

/** Message to the customer with the assigned driver and vehicle. */
export function driverDetailsForCustomer(b: MsgBooking, c: MsgCustomer): string {
  if (b.locale === "ar") {
    return [`مرحبًا ${c.name}،`, `تفاصيل رحلتكم ${b.reference} (${prettyDate(b.pickupDate)} - ${b.pickupTime}):`, `السائق: ${b.driverName || "-"}`, `رقم السائق: ${b.driverPhone || "-"}`, `السيارة: ${b.vehicleModel || "-"}${b.vehiclePlate ? ` (${b.vehiclePlate})` : ""}`, "نتمنى لكم رحلة آمنة."].join("\n");
  }
  return [`Hello ${c.name},`, `Your trip ${b.reference} (${prettyDate(b.pickupDate)}, ${b.pickupTime}):`, `Driver: ${b.driverName || "-"}`, `Driver number: ${b.driverPhone || "-"}`, `Vehicle: ${b.vehicleModel || "-"}${b.vehiclePlate ? ` (${b.vehiclePlate})` : ""}`, "Have a safe trip."].join("\n");
}

export function quoteWhatsApp(b: MsgBooking, c: MsgCustomer, q: NonNullable<MsgQuote>): string {
  if (b.locale === "ar") {
    return [`مرحبًا ${c.name}، شكرًا لتواصلكم مع RideSaudi.`, `عرض السعر لرحلة ${b.pickup} إلى ${b.dropoff} بتاريخ ${b.pickupDate}:`, `${money(q.amount, q.currency).replace("SAR", "ريال")}، ${q.vehicle}.`, "يرجى تأكيد رغبتكم بالحجز."].join("\n");
  }
  return [`Hello ${c.name}, thank you for contacting RideSaudi.`, `Quotation ${q.reference} for ${b.pickup} to ${b.dropoff} on ${prettyDate(b.pickupDate)}:`, `${money(q.amount, q.currency)}, ${q.vehicle}. ${paymentLabel(q.paymentMethod)}.`, "Please confirm if you would like to book."].join("\n");
}

export function followUpWhatsApp(b: MsgBooking, c: MsgCustomer): string {
  if (b.locale === "ar") return `مرحبًا ${c.name}، نتابع معكم بخصوص طلبكم ${b.reference} (${b.pickup} إلى ${b.dropoff}). هل ترغبون في تأكيد الحجز؟`;
  return `Hello ${c.name}, following up on your request ${b.reference} (${b.pickup} to ${b.dropoff}). Would you like us to confirm the booking?`;
}

export function thanksWhatsApp(b: MsgBooking, c: MsgCustomer): string {
  if (b.locale === "ar") return `شكرًا لك ${c.name} على اختيارك RideSaudi. أرسلنا لك الإيصال على بريدك الإلكتروني. نتطلع لخدمتك مرة أخرى.`;
  return `Thank you ${c.name} for travelling with RideSaudi. We have emailed your receipt. We look forward to serving you again.`;
}

/* ---------- Smart inbox: one text per situation, in the customer's language ---------- */
/** Name for a greeting. Empty when the form had no real name ("Quick quote", a phone number); drops questions typed after it. */
export const greetName = (name: string) => {
  const n = name.split(/\s[-–—|]\s|[:؟?\n]/)[0].trim();
  return /^quick quote/i.test(n) || n.includes("@") || !/\p{L}/u.test(n) || n.length > 60 ? "" : n;
};
export type LeadMessageKind = "price" | "follow" | "past_price" | "past_silent" | "hello";
export function leadMessage(kind: LeadMessageKind, b: MsgBooking, c: MsgCustomer, amount?: string | null): string {
  const ar = b.locale === "ar";
  const route = b.dropoff === "TBC" ? b.pickup : ar ? `${b.pickup} إلى ${b.dropoff}` : `${b.pickup} to ${b.dropoff}`;
  const who = greetName(c.name);
  const hi = `${ar ? "مرحبًا" : "Hello"}${who ? ` ${who}` : ""}`;
  if (kind === "follow") return followUpWhatsApp(b, c);
  if (kind === "hello") return ar
    ? `${hi}، معكم RideSaudi بخصوص رحلتكم من ${route} بتاريخ ${b.pickupDate}.`
    : `${hi}, this is RideSaudi about your trip from ${route} on ${prettyDate(b.pickupDate)}.`;
  if (kind === "price") {
    const car = b.vehiclePref ? `, ${b.vehiclePref}` : "";
    if (ar) return [`${hi}، شكرًا لتواصلكم مع RideSaudi.`, `بخصوص رحلتكم من ${route} بتاريخ ${b.pickupDate}${amount ? ":" : "."}`, amount ? `السعر: ${money(amount).replace("SAR ", "")} ريال.` : "نراجع التوفر ونرسل لكم السعر.", amount ? "هل ترغبون في تأكيد الحجز؟" : `عدد الركاب لدينا: ${b.adults + b.children}. هل هذا صحيح؟`].join("\n");
    return [`${hi}, thank you for contacting RideSaudi.`, `Your trip: ${route}, ${prettyDate(b.pickupDate)}${car}.`, amount ? `Price: ${money(amount)}.` : "We are checking availability and will send you the price.", amount ? "Shall we confirm the booking?" : `We have ${pax(b)} and ${bags(b)}. Is that right?`].join("\n");
  }
  if (kind === "past_silent") {
    // \u2066..\u2069 keeps the number left-to-right inside Arabic text.
    if (ar) return [`${hi}، معكم RideSaudi.`, `نعتذر منكم، رأينا طلبكم لرحلة ${route} (${b.pickupDate}) متأخرًا ولم نرد عليكم في الوقت المناسب.`, `في المرة القادمة راسلونا مباشرة على واتساب \u2066${CONTACT.whatsappDisplay}\u2069 وسنرد عليكم.`, "إن كنتم ما زلتم بحاجة إلى سيارة أو لديكم تاريخ جديد، يكفي الرد على هذه الرسالة."].join("\n");
    return [`${hi}, this is RideSaudi.`, `We are sorry. We saw your request for ${route} (${prettyDate(b.pickupDate)}) late and did not reply to you in time.`, `Next time, please message us directly on WhatsApp at ${CONTACT.whatsappDisplay} and we will reply to you.`, "If you still need a ride or have a new date, just reply to this message."].join("\n");
  }
  if (ar) return [`${hi}، معكم RideSaudi.`, `أرسلنا لكم سابقًا سعر رحلة ${route} (${b.pickupDate}).`, "هل ما زلتم بحاجة إلى سيارة، أو لديكم تاريخ جديد؟"].join("\n");
  return [`${hi}, this is RideSaudi.`, `We sent you a price earlier for ${route} (${prettyDate(b.pickupDate)}).`, "Do you still need a ride, or do you have a new date?"].join("\n");
}
