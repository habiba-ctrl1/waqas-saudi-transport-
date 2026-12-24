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

export const waDigits = (phone?: string | null) => (phone ?? "").replace(/\D/g, "").replace(/^00/, "");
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
