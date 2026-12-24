import { stageOf } from "./quotation";
import { isCrossBorder } from "./places";

/**
 * Sorts every open enquiry into "what do I do now". Pure rules on data the CRM already has, no outside service, so each
 * result can explain itself (`reasons`). It only advises: nothing is sent or closed by this file.
 */
export type TriageLead = {
  status: string; pickup: string; dropoff: string; pickupDate: string; tripType: string; adults: number; children: number;
  serviceKey: string | null; followUpAt: string | null; phone: string | null; email: string | null; createdAt: Date;
  priceSentAt: Date | null; lastContactAt: Date | null; contactCount: number; earlierBookings: number;
};

export const BUCKETS = ["price", "follow", "waiting", "past_price", "past_silent"] as const;
export type Bucket = (typeof BUCKETS)[number];
export const BUCKET_INFO: Record<Bucket, { label: string; hint: string; empty: string }> = {
  price: { label: "Send price", hint: "Travel date is still ahead and no price has gone out. Start at the top.", empty: "Every upcoming customer has a price." },
  follow: { label: "Follow up", hint: "They have the price and have been quiet for a day, or your reminder is due.", empty: "Nobody to chase right now." },
  waiting: { label: "Waiting", hint: "Price sent less than a day ago, or you set a reminder for later. Nothing to do yet.", empty: "Nobody is waiting." },
  past_price: { label: "Date passed, price was sent", hint: "The travel date is over. Ask once if they still need a ride, then close.", empty: "Nothing here." },
  past_silent: { label: "Date passed, no price sent", hint: "The travel date is over and we never answered. Say sorry once, by email or WhatsApp, then close them.", empty: "Nothing here." },
};

export type Heat = "hot" | "warm" | "cold";
export type Triage = { bucket: Bucket; heat: Heat | null; score: number; reasons: string[]; next: string; canClose: boolean; daysToTrip: number };

const DAY = 86_400_000;
export const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY);

/** Null for bookings that are confirmed, completed or closed: they are not leads any more. */
export function triage(l: TriageLead, today: string, now = new Date()): Triage | null {
  if (!["new", "pending", "quoted"].includes(stageOf(l.status))) return null;
  const days = daysBetween(today, l.pickupDate);
  const priced = !!l.priceSentAt;
  const quietDays = l.lastContactAt ? (now.getTime() - l.lastContactAt.getTime()) / DAY : null;

  if (days < 0) {
    // "Asked" means a message after the travel date, not the price that went out before it.
    const asked = !!l.lastContactAt && l.lastContactAt.getTime() >= Date.parse(`${l.pickupDate}T00:00:00+03:00`) + DAY;
    const old = -days > 14;
    const next = asked ? (quietDays! >= 2 ? "Asked already, no answer: close it" : "Asked already: give them 2 days")
      : old ? "Over 2 weeks old: one message, or close it" : priced ? "Ask once if they still need a ride" : "Say sorry for the late reply";
    return { bucket: priced ? "past_price" : "past_silent", heat: null, score: 0, reasons: [`Travelled ${-days} day${days === -1 ? "" : "s"} ago`], next, canClose: old || (asked && quietDays! >= 2), daysToTrip: days };
  }

  const reasons: string[] = [];
  let score = 20;
  const add = (n: number, why?: string) => { score += n; if (why) reasons.push(why); };
  if (days <= 2) add(35, days === 0 ? "Travels today" : days === 1 ? "Travels tomorrow" : "Travels in 2 days");
  else if (days <= 7) add(25, `Travels in ${days} days`);
  else if (days <= 21) add(12, `Travels in ${days} days`);
  else add(0, `Travels in ${days} days`);
  const age = (now.getTime() - l.createdAt.getTime()) / DAY;
  if (age < 1) add(15, "Asked in the last 24 h"); else if (age > 7) add(-8, `Asked ${Math.floor(age)} days ago`);
  if (isCrossBorder(l.pickup, l.dropoff)) add(12, "Cross-border trip");
  if (l.serviceKey === "luxury_car_recovery" || l.serviceKey?.startsWith("heavy_")) add(12, "High-value job");
  if (l.tripType === "round_trip") add(6, "Round trip");
  if (l.adults + l.children >= 5) add(5, `${l.adults + l.children} passengers`);
  if (l.earlierBookings > 0) add(12, "Came back to us");
  if (!l.phone && !l.email) add(-30, "No phone or email");
  if (priced && l.contactCount >= 3) add(-20, `${l.contactCount} messages, no booking yet`);
  score = Math.max(0, Math.min(100, score));
  const heat: Heat = score >= 60 ? "hot" : score >= 38 ? "warm" : "cold";

  const base = { heat, score, reasons, canClose: false, daysToTrip: days };
  if (l.followUpAt && l.followUpAt > today) return { ...base, bucket: "waiting", next: `Reminder set for ${l.followUpAt}` };
  if (!priced) return { ...base, bucket: "price", next: days <= 1 ? "Send the price now" : heat === "hot" ? "Send the price today" : "Send the price" };
  if (l.followUpAt && l.followUpAt <= today) return { ...base, bucket: "follow", next: "Your reminder is due: message them" };
  if (quietDays === null || quietDays >= 1 || (days <= 1 && quietDays >= 0.125)) {
    return { ...base, bucket: "follow", next: l.contactCount >= 3 ? "Last try, then close it" : days <= 1 ? "Trip is close: ask for a yes or no now" : "Ask if they want to confirm" };
  }
  return { ...base, bucket: "waiting", next: "Price is with the customer. Check again tomorrow" };
}

/**
 * Who may get the "sorry, we saw your message late" text. Only people we never answered: not customers who had a price or
 * a ride, and nobody twice. "check" means the CRM cannot know (the talk may be on WhatsApp), so staff look first.
 */
export type SorryFacts = {
  bucket: Bucket; source: string; notes: string | null; contactCount: number; status: string;
  /** Same customer, any enquiry (matched by customer record, phone or email). */
  hadRide: boolean; hadPrice: boolean; upcoming: boolean; sorrySentAt: Date | null;
};
export type Sorry = { state: "ok" | "check" | "no"; why: string };
export function sorryFor(f: SorryFacts): Sorry {
  if (f.bucket !== "past_silent") return { state: "no", why: "Only for passed dates without a price" };
  if (f.sorrySentAt) return { state: "no", why: "Sorry message already sent to this customer" };
  if (f.hadRide) return { state: "no", why: "This customer has a booking with us" };
  if (f.hadPrice) return { state: "no", why: "This customer already had a price from us" };
  if (f.upcoming) return { state: "no", why: "They have a newer trip ahead: send that price instead" };
  if (f.source !== "website") return { state: "check", why: "Did not come from the website form" };
  if (/Ask on WhatsApp (for|when)/.test(f.notes ?? "")) return { state: "check", why: "Quick form that opens WhatsApp: look at the chat first" };
  if (f.contactCount > 0 || f.status !== "new") return { state: "check", why: "We messaged them before: look at the chat first" };
  return { state: "ok", why: "Website form, no reply on record" };
}

export type LeadMessageKindFor = "price" | "follow" | "past_price" | "past_silent" | "hello";
