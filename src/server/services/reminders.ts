import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "../db/client";
import { addDays, ksaToday, STATUS_GROUPS } from "@/lib/quotation";
import { dueReminder, rideLegs } from "@/lib/reminders";

import { emailConfig, type SendOutcome } from "../email/send";
import { sendRideReminderEmail } from "../email/ride-emails";
import { splitEmails } from "@/lib/crm-settings";
import { getSettings } from "./settings";

const confirmed = sql`${schema.inquiries.status}::text in (${sql.join(STATUS_GROUPS.confirmed.map((v) => sql`${v}`), sql`, `)})`;

/** Confirmed rides (either leg) from today up to `days` ahead, with their customer. */
async function confirmedRides(days: number) {
  const from = ksaToday(), to = addDays(from, days);
  return db().select({ inquiry: schema.inquiries, customer: schema.customers }).from(schema.inquiries)
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(and(isNull(schema.inquiries.deletedAt), confirmed, sql`(${schema.inquiries.pickupDate} between ${from} and ${to} or (${schema.inquiries.tripType} = 'round_trip' and ${schema.inquiries.returnDate} between ${from} and ${to}))`))
    .orderBy(asc(schema.inquiries.pickupDate), asc(schema.inquiries.pickupTime)).limit(500);
}

/** The next confirmed rides in time order, one entry per leg, for the dashboard. */
export async function upcomingRides(days = 14, now = new Date()) {
  const rows = await confirmedRides(days);
  return rows.flatMap((r) => rideLegs(r.inquiry).filter((l) => l.at > now).map((l) => ({ ...l, ...r })))
    .sort((a, b) => a.at.getTime() - b.at.getTime());
}

const RETRY_MS = 9 * 60_000;

/**
 * Sends every reminder that is due. Safe to call as often as you like: a row is claimed in the database before the
 * email goes out, so overlapping runs cannot send twice, and a failed email is tried again on the next runs until the
 * ride starts.
 */
export async function runRideReminders(now = new Date(), send: typeof sendRideReminderEmail = sendRideReminderEmail) {
  const s = await getSettings();
  const result = { due: 0, sent: 0, failed: 0 };
  if (!s.remindersOn) return result;
  const to = s.reminderEmails ? splitEmails(s.reminderEmails) : emailConfig().adminTo;

  for (const { inquiry, customer } of await confirmedRides(3)) {
    for (const leg of rideLegs(inquiry)) {
      const kind = dueReminder(leg.at, now, s.reminderHours);
      if (!kind) continue;
      const [claim] = await db().insert(schema.rideReminders).values({ inquiryId: inquiry.id, leg: leg.leg, kind, pickupAt: leg.at })
        .onConflictDoUpdate({
          target: [schema.rideReminders.inquiryId, schema.rideReminders.leg, schema.rideReminders.kind, schema.rideReminders.pickupAt],
          set: { status: "sending", attempts: sql`${schema.rideReminders.attempts} + 1`, updatedAt: sql`now()` },
          setWhere: sql`${schema.rideReminders.status} <> 'sent' and ${schema.rideReminders.updatedAt} < now() - make_interval(secs => case when ${schema.rideReminders.attempts} < 3 then ${RETRY_MS / 1000}::int else 3500 end)`, // after 3 failures: about once an hour,
        }).returning();
      if (!claim) continue;
      result.due++;
      let r: SendOutcome;
      try {
        r = to.length ? await send({ to, inquiry, customer, leg, kind, now, key: `ride-reminder:${claim.id}:${claim.attempts}` }) : { status: "skipped", reason: "no reminder email address" };
      } catch (e) {
        r = { status: "failed", logId: "", error: e instanceof Error ? e.message : String(e) };
      }
      const ok = r.status === "accepted" || r.status === "duplicate";
      const error = r.status === "failed" ? r.error : r.status === "skipped" ? r.reason : null;
      await db().update(schema.rideReminders).set({ status: ok ? "sent" : "failed", sentTo: to.join(", ") || null, error: error?.slice(0, 300) ?? null, updatedAt: sql`now()` }).where(eq(schema.rideReminders.id, claim.id));
      if (ok) result.sent++; else result.failed++;
    }
  }
  return result;
}

/** The scheduler's token lives in system_settings (key "cron"), readable only by the server and the database job. */
export async function cronAuthorised(header: string | null): Promise<boolean> {
  const given = /^Bearer (.{20,200})$/.exec(header ?? "")?.[1];
  if (!given) return false;
  const [row] = await db().select({ value: schema.systemSettings.value }).from(schema.systemSettings).where(eq(schema.systemSettings.key, "cron")).limit(1);
  const token = (row?.value as { token?: unknown } | undefined)?.token;
  if (typeof token !== "string" || token.length < 20) return false;
  const h = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(h(given), h(token));
}
