/**
 * Ride reminders for the team. Every confirmed ride gets up to three: 2 days before, 1 day before and a few hours
 * before the pickup (Saudi time). Pure functions; the sending lives in server/services/reminders.ts.
 */
export const REMINDER_KINDS = ["two_days", "one_day", "hours"] as const;
export type ReminderKind = (typeof REMINDER_KINDS)[number];
export type Leg = "outbound" | "return";
export type RideLeg = { leg: Leg; at: Date; timeKnown: boolean };

const HOUR = 3600_000;
/** Bookings without a real time ("TBC") are treated as a 09:00 pickup so they are still reminded. */
const FALLBACK_TIME = "09:00";

export function pickupMoment(ymd?: string | null, time?: string | null): { at: Date; timeKnown: boolean } | null {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
  const timeKnown = /^([01]\d|2[0-3]):[0-5]\d$/.test(time ?? "");
  const at = new Date(`${ymd}T${timeKnown ? time : FALLBACK_TIME}:00+03:00`);
  return Number.isNaN(at.getTime()) ? null : { at, timeKnown };
}

export function rideLegs(i: { pickupDate: string; pickupTime: string; tripType: string; returnDate?: string | null; returnTime?: string | null }): RideLeg[] {
  const out = pickupMoment(i.pickupDate, i.pickupTime);
  const back = i.tripType === "round_trip" ? pickupMoment(i.returnDate, i.returnTime) : null;
  return [...(out ? [{ leg: "outbound" as const, ...out }] : []), ...(back ? [{ leg: "return" as const, ...back }] : [])];
}

export const hoursBefore = (kind: ReminderKind, shortHours: number) => (kind === "two_days" ? 48 : kind === "one_day" ? 24 : shortHours);

/** The reminder that should be out by now: the latest one whose moment has passed, until the pickup itself. */
export function dueReminder(at: Date, now: Date, shortHours: number): ReminderKind | null {
  const left = (at.getTime() - now.getTime()) / HOUR;
  if (left <= 0) return null;
  if (left <= shortHours) return "hours";
  if (left <= 24) return "one_day";
  if (left <= 48) return "two_days";
  return null;
}

/** "in 2 days 3 h", "in 5 h 20 min", "now". */
export function timeLeft(at: Date, now = new Date()): string {
  const min = Math.floor((at.getTime() - now.getTime()) / 60_000);
  if (min <= 0) return "now";
  const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60;
  if (d) return `in ${d} day${d === 1 ? "" : "s"}${h ? ` ${h} h` : ""}`;
  return h ? `in ${h} h${m ? ` ${m} min` : ""}` : `in ${m} min`;
}

export const REMINDER_LABEL: Record<ReminderKind, string> = { two_days: "2 days before", one_day: "1 day before", hours: "Hours before" };
