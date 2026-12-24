import "server-only";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "../db/client";
import { syncLeadStages } from "../analytics";
import { ksaToday, STATUS_GROUPS } from "@/lib/quotation";
import { sendLateReplyEmail } from "../email/crm-emails";
import type { SendOutcome } from "../email/send";
import { sorryFor, triage, type Bucket, type LeadMessageKindFor } from "@/lib/lead-triage";

/** Smart inbox: open enquiries sorted by what to do next. Callers must have passed requireAdmin() first. */
type Actor = { id: string; email: string };
const OPEN = [...STATUS_GROUPS.new, ...STATUS_GROUPS.pending, ...STATUS_GROUPS.quoted];
const isOpen = sql`${schema.inquiries.status}::text in (${sql.join(OPEN.map((v) => sql`${v}`), sql`, `)})`;

export async function smartInbox(now = new Date()) {
  const today = ksaToday(now);
  const i = schema.inquiries, c = schema.customers;
  // Every enquiry of the same person, also when they typed their email only once and so have two customer records.
  const same = sql`from inquiries p join customers pc on pc.id = p.customer_id where p.deleted_at is null and (pc.id = ${c.id} or pc.phone = ${c.phone} or lower(pc.email) = lower(${c.email}))`;
  const rows = await db().select({
    id: i.id, reference: i.reference, status: i.status, pickup: i.pickup, dropoff: i.dropoff, pickupDate: i.pickupDate, pickupTime: i.pickupTime, tripType: i.tripType,
    returnDate: i.returnDate, returnTime: i.returnTime, adults: i.adults, children: i.children, largeBags: i.largeBags, smallBags: i.smallBags, vehiclePref: i.vehiclePref,
    serviceKey: i.serviceKey, followUpAt: i.followUpAt, locale: i.locale, source: i.source, createdAt: i.createdAt, priceSentAt: i.priceSentAt, priceSentAmount: i.priceSentAmount,
    lastContactAt: i.lastContactAt, contactCount: i.contactCount, name: c.name, phone: c.phone, email: c.email,
    earlierBookings: sql<number>`(select count(*)::int from inquiries p where p.customer_id = ${i.customerId} and p.status = 'completed' and p.deleted_at is null)`,
    notes: i.customerNotes,
    hadRide: sql<boolean>`exists (select 1 ${same} and p.status::text in (${sql.join([...STATUS_GROUPS.confirmed, ...STATUS_GROUPS.completed].map((v) => sql`${v}`), sql`, `)}))`,
    hadPrice: sql<boolean>`exists (select 1 ${same} and (p.price_sent_at is not null or exists (select 1 from quotations pq where pq.inquiry_id = p.id)))`,
    upcoming: sql<boolean>`exists (select 1 ${same} and p.pickup_date >= ${today} and p.status::text in (${sql.join(OPEN.map((v) => sql`${v}`), sql`, `)}))`,
    sorrySent: sql<boolean>`exists (select 1 ${same} and exists (select 1 from inquiry_activities a where a.inquiry_id = p.id and a.type = 'contact' and a.meta->>'kind' = 'past_silent'))`,
    quoted: sql<string | null>`(select q.amount::text from quotations q where q.inquiry_id = ${i.id} and q.status::text not in ('cancelled','declined') order by q.created_at desc limit 1)`,
  }).from(i).innerJoin(c, eq(c.id, i.customerId)).where(and(isNull(i.deletedAt), isOpen)).orderBy(asc(i.pickupDate), asc(i.createdAt)).limit(1000);

  const leads = rows.flatMap((r) => { const t = triage(r, today, now); return t ? [{ ...r, ...t, sorry: sorryFor({ ...r, bucket: t.bucket, sorrySentAt: r.sorrySent ? now : null }) }] : []; });
  // Upcoming: most urgent first. Passed: newest date first, because an old date is the least likely to come back.
  leads.sort((a, b) => (a.daysToTrip < 0 && b.daysToTrip < 0 ? b.daysToTrip - a.daysToTrip : b.score - a.score || a.daysToTrip - b.daysToTrip));
  const counts = { price: 0, follow: 0, waiting: 0, past_price: 0, past_silent: 0 } as Record<Bucket, number>;
  for (const l of leads) counts[l.bucket]++;
  return { today, leads, counts, hot: leads.filter((l) => l.heat === "hot").length };
}
export type Lead = Awaited<ReturnType<typeof smartInbox>>["leads"][number];

/**
 * Records that the team messaged a customer. `price` also marks the price as sent, with the amount when it was typed.
 * The enquiry only ever moves forward: a confirmed booking keeps its status.
 */
export async function logContact(id: string, kind: LeadMessageKindFor, amount: string | null, actor: Actor, via: "whatsapp" | "email" = "whatsapp") {
  await db().transaction(async (tx) => {
    const [cur] = await tx.select({ status: schema.inquiries.status }).from(schema.inquiries).where(and(eq(schema.inquiries.id, id), isNull(schema.inquiries.deletedAt))).limit(1).for("update");
    if (!cur) throw new Error("not_found");
    const now = new Date();
    const status = kind === "price" && ([...STATUS_GROUPS.new, ...STATUS_GROUPS.pending] as string[]).includes(cur.status) ? "quotation_sent" as const
      : cur.status === "new" ? "contacted" as const : cur.status;
    await tx.update(schema.inquiries).set({
      status, lastContactAt: now, contactCount: sql`${schema.inquiries.contactCount} + 1`, updatedAt: now,
      // A reminder that was due is done once the customer has been messaged.
      followUpAt: sql`case when ${schema.inquiries.followUpAt} <= ${ksaToday(now)} then null else ${schema.inquiries.followUpAt} end`,
      ...(kind === "price" ? { priceSentAt: now, ...(amount ? { priceSentAmount: amount } : {}) } : {}),
    }).where(eq(schema.inquiries.id, id));
    const summary = kind === "price" ? `Price sent to customer${amount ? `: SAR ${amount}` : ""}` : kind === "follow" ? "Follow-up message to customer" : kind === "hello" ? "WhatsApp message to customer" : kind === "past_silent" ? `Sorry message for the late reply, by ${via === "email" ? "email" : "WhatsApp"}` : "Asked customer if they still need a ride";
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "contact", summary, meta: { kind, via, ...(amount ? { amount } : {}) } });
    if (status !== cur.status) await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "status", summary: `Status: ${cur.status} → ${status}` });
  });
  await syncLeadStages(id);
}

/** Sends the "sorry for our late reply" email, after checking again that this customer may get it. `checked`: staff looked at the chat. */
export async function sendSorryEmail(id: string, checked: boolean, actor: Actor): Promise<SendOutcome> {
  const l = (await smartInbox()).leads.find((x) => x.id === id);
  if (!l) return { status: "skipped", reason: "this enquiry is not open any more" };
  if (l.sorry.state === "no" || (l.sorry.state === "check" && !checked)) return { status: "skipped", reason: l.sorry.why };
  if (!l.email) return { status: "skipped", reason: "customer has no email address" };
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(schema.emailLogs)
    .where(and(eq(schema.emailLogs.template, "late_reply"), eq(schema.emailLogs.relatedId, id), eq(schema.emailLogs.status, "failed")));
  const r = await sendLateReplyEmail(l, { name: l.name, email: l.email }, n);
  if (r.status === "accepted") await logContact(id, "past_silent", null, actor, "email");
  return r;
}

/** For a wrong click: the enquiry goes back to "Send price". */
export async function undoPriceSent(id: string, actor: Actor) {
  await db().transaction(async (tx) => {
    await tx.update(schema.inquiries).set({
      priceSentAt: null, priceSentAmount: null, updatedAt: new Date(),
      status: sql`case when ${schema.inquiries.status}::text in ('quotation_sent','follow_up_required') then 'contacted'::inquiry_status else ${schema.inquiries.status} end`,
    }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "contact", summary: "Corrected: price was not sent" });
  });
}

/** Closes several enquiries as lost. Confirmed or completed bookings in the list are left alone. */
export async function closeLeads(ids: string[], actor: Actor): Promise<number> {
  if (!ids.length) return 0;
  return db().transaction(async (tx) => {
    const rows = await tx.update(schema.inquiries).set({ status: "lost", followUpAt: null, updatedAt: new Date() })
      .where(and(sql`${schema.inquiries.id} in (${sql.join(ids.map((v) => sql`${v}::uuid`), sql`, `)})`, isOpen, isNull(schema.inquiries.deletedAt))).returning({ id: schema.inquiries.id });
    if (rows.length) await tx.insert(schema.inquiryActivities).values(rows.map((r) => ({ inquiryId: r.id, actorId: actor.id, type: "status", summary: "Closed from the smart inbox (lost)" })));
    if (rows.length) await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.bulk_close", entity: "inquiry", after: { ids: rows.map((r) => r.id) } });
    return rows.length;
  });
}
