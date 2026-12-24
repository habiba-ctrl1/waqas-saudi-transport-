import "server-only";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "../db/client";
import { syncLeadStages } from "../analytics";
import type { InquiryStatus, QuotationInput } from "@/lib/quotation";

/**
 * CRM operations behind the admin pages. Every exported function expects the caller to have checked
 * requireAdmin()/adminOrNull() first; none of them is reachable from the public site.
 */

type Actor = { id: string; email: string };

export async function getInquiry(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [row] = await db().select({ inquiry: schema.inquiries, customer: schema.customers })
    .from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(and(eq(schema.inquiries.id, id), isNull(schema.inquiries.deletedAt))).limit(1);
  if (!row) return null;
  const [activities, notes, quotes, emails, previous, receipts, reminders] = await Promise.all([
    db().select().from(schema.inquiryActivities).where(eq(schema.inquiryActivities.inquiryId, id)).orderBy(desc(schema.inquiryActivities.createdAt)),
    db().select({ id: schema.inquiryMessages.id, body: schema.inquiryMessages.body, createdAt: schema.inquiryMessages.createdAt, author: schema.adminUsers.name })
      .from(schema.inquiryMessages).leftJoin(schema.adminUsers, eq(schema.adminUsers.id, schema.inquiryMessages.authorId))
      .where(and(eq(schema.inquiryMessages.inquiryId, id), eq(schema.inquiryMessages.direction, "internal"))).orderBy(desc(schema.inquiryMessages.createdAt)),
    db().select().from(schema.quotations).where(eq(schema.quotations.inquiryId, id)).orderBy(desc(schema.quotations.createdAt)),
    db().select({ id: schema.emailLogs.id, template: schema.emailLogs.template, toEmail: schema.emailLogs.toEmail, status: schema.emailLogs.status, error: schema.emailLogs.error, createdAt: schema.emailLogs.createdAt, relatedId: schema.emailLogs.relatedId })
      .from(schema.emailLogs).where(sql`${schema.emailLogs.relatedId} = ${id} or ${schema.emailLogs.relatedId} in (select id from quotations where inquiry_id = ${id}) or ${schema.emailLogs.relatedId} in (select id from receipts where inquiry_id = ${id})`).orderBy(desc(schema.emailLogs.createdAt)),
    db().select({ id: schema.inquiries.id, reference: schema.inquiries.reference, status: schema.inquiries.status, createdAt: schema.inquiries.createdAt })
      .from(schema.inquiries).where(and(eq(schema.inquiries.customerId, row.customer.id), isNull(schema.inquiries.deletedAt), sql`${schema.inquiries.id} <> ${id}`))
      .orderBy(desc(schema.inquiries.createdAt)).limit(10),
    db().select().from(schema.receipts).where(eq(schema.receipts.inquiryId, id)).orderBy(desc(schema.receipts.createdAt)),
    db().select().from(schema.rideReminders).where(eq(schema.rideReminders.inquiryId, id)).orderBy(desc(schema.rideReminders.createdAt)),
  ]);
  return { ...row, activities, notes, quotes, emails, previous, receipts, reminders };
}
export type InquiryDetail = NonNullable<Awaited<ReturnType<typeof getInquiry>>>;

export async function setInquiryStatus(id: string, status: InquiryStatus, actor: Actor) {
  await db().transaction(async (tx) => {
    const [before] = await tx.select({ status: schema.inquiries.status }).from(schema.inquiries).where(eq(schema.inquiries.id, id)).limit(1);
    if (!before) throw new Error("not_found");
    if (before.status === status) return;
    await tx.update(schema.inquiries).set({
      status, updatedAt: new Date(),
      // Moving a card to "Quoted" by hand means the price went out, so the smart inbox must stop asking for it.
      ...(status === "quotation_sent" ? { priceSentAt: sql`coalesce(${schema.inquiries.priceSentAt}, now())`, lastContactAt: sql`coalesce(${schema.inquiries.lastContactAt}, now())` } : {}),
    }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "status", summary: `Status: ${before.status} → ${status}` });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.status", entity: "inquiry", entityId: id, before: { status: before.status }, after: { status } });
  });
  await syncLeadStages(id);
}

/** Records that the admin opened the post-trip review message on WhatsApp, so the customer is asked only once. */
export async function logReviewRequest(id: string, actor: Actor) {
  await db().insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "review_request", summary: "Review request opened on WhatsApp" });
}

export async function addNote(id: string, body: string, actor: Actor) {
  await db().transaction(async (tx) => {
    await tx.insert(schema.inquiryMessages).values({ inquiryId: id, direction: "internal", channel: "note", body, authorId: actor.id });
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "note", summary: "Internal note added" });
  });
}

/**
 * Booking numbers RS-BK-0001, RS-BK-0002, ... in one unbroken sequence (owner's rule, 2026-12-23). A booking keeps its
 * number: the first quotation takes the next one, later revisions add -R2, -R3. The counter never falls behind the
 * numbers already used, and the counter row lock keeps two simultaneous quotations apart.
 */
const BASE = /^RS-BK-\d{4,}/;
type Tx = Parameters<Parameters<ReturnType<typeof db>["transaction"]>[0]>[0];
async function nextQuoteRef(tx: Tx, inquiryId: string) {
  const earlier = await tx.select({ reference: schema.quotations.reference }).from(schema.quotations).where(eq(schema.quotations.inquiryId, inquiryId));
  const own = earlier.map((q) => q.reference).filter((r) => BASE.test(r));
  if (own.length) {
    const rev = Math.max(...own.map((r) => Number(/-R(\d+)$/.exec(r)?.[1] ?? 1))) + 1;
    return `${BASE.exec(own[0])![0]}-R${rev}`;
  }
  const used = sql`(select coalesce(max(substring(reference from '^RS-BK-([0-9]+)')::int), 0) from quotations)`;
  const [row] = await tx.insert(schema.counters).values({ name: "booking", value: sql`${used} + 1` })
    .onConflictDoUpdate({ target: schema.counters.name, set: { value: sql`greatest(${schema.counters.value}, ${used}) + 1` } })
    .returning({ value: schema.counters.value });
  return `RS-BK-${String(row.value).padStart(4, "0")}`;
}

/** Internal pricing record (rate-card routes): stored in the activity log only, never on the quotation or its PDF. */
export type QuotePricing = { rateId: string; rateVersion: string; tripType: string; vendorCostSar: number; suggestedSar: number; quotedSar: number; marginSar: number };

export async function createQuotation(inquiryId: string, q: QuotationInput, actor: Actor, pricing?: QuotePricing) {
  const created = await db().transaction(async (tx) => {
    const [inq] = await tx.select({ status: schema.inquiries.status }).from(schema.inquiries)
      .where(and(eq(schema.inquiries.id, inquiryId), isNull(schema.inquiries.deletedAt))).limit(1).for("update");
    if (!inq) throw new Error("not_found");
    const reference = await nextQuoteRef(tx, inquiryId);
    const [row] = await tx.insert(schema.quotations).values({
      reference, inquiryId, vehicle: q.vehicle, amount: q.amount, currency: q.currency, validUntil: q.validUntil, paymentMethod: q.paymentMethod,
      inclusions: q.inclusions || null, exclusions: q.exclusions || null, notes: q.notes || null, createdBy: actor.id,
    }).returning({ id: schema.quotations.id, reference: schema.quotations.reference });
    await tx.insert(schema.inquiryActivities).values({
      inquiryId, actorId: actor.id, type: "quotation",
      summary: `Quotation ${reference} created: ${q.currency} ${q.amount}, ${q.vehicle}${pricing ? ` · rate card ${pricing.rateId}: vendor ${pricing.vendorCostSar}, margin ${pricing.marginSar} SAR` : ""}`,
      meta: { quotationId: row.id, ...(pricing ? { pricing } : {}) },
    });
    if (["new", "contacted", "waiting_for_details", "checking_availability"].includes(inq.status)) {
      await tx.update(schema.inquiries).set({ status: "preparing_quotation", updatedAt: new Date() }).where(eq(schema.inquiries.id, inquiryId));
    }
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "quotation.create", entity: "quotation", entityId: row.id, after: { ...q } });
    return row;
  });
  await syncLeadStages(inquiryId);
  return created;
}

/** Corrects a quotation that has not gone out yet, keeping its number. A sent or confirmed one needs a revision instead. */
export async function updateDraftQuotation(id: string, q: QuotationInput, actor: Actor) {
  return db().transaction(async (tx) => {
    const [row] = await tx.update(schema.quotations).set({
      vehicle: q.vehicle, amount: q.amount, currency: q.currency, validUntil: q.validUntil, paymentMethod: q.paymentMethod,
      inclusions: q.inclusions || null, exclusions: q.exclusions || null, notes: q.notes || null, updatedAt: new Date(),
    }).where(and(eq(schema.quotations.id, id), isNull(schema.quotations.sentAt), sql`${schema.quotations.status}::text in ('draft','accepted')`))
      .returning({ id: schema.quotations.id, reference: schema.quotations.reference, inquiryId: schema.quotations.inquiryId });
    if (!row) throw new Error("not_editable");
    await tx.insert(schema.inquiryActivities).values({ inquiryId: row.inquiryId, actorId: actor.id, type: "quotation", summary: `Quotation ${row.reference} corrected: ${q.currency} ${q.amount}, ${q.vehicle}`, meta: { quotationId: id } });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "quotation.update", entity: "quotation", entityId: id, after: { ...q } });
    return row;
  });
}

/** Adds the email a customer gave later (typed next to the Send button). */
export async function setCustomerEmail(customerId: string, inquiryId: string, email: string, actor: Actor) {
  await db().transaction(async (tx) => {
    await tx.update(schema.customers).set({ email: email.toLowerCase(), updatedAt: new Date() }).where(eq(schema.customers.id, customerId));
    await tx.insert(schema.inquiryActivities).values({ inquiryId, actorId: actor.id, type: "edit", summary: `Customer email added: ${email.toLowerCase()}` });
  });
}

/** Quotation plus everything the PDF / email needs. */
export async function getQuotation(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [row] = await db().select({ quote: schema.quotations, inquiry: schema.inquiries, customer: schema.customers })
    .from(schema.quotations)
    .innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.quotations.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(eq(schema.quotations.id, id)).limit(1);
  return row ?? null;
}
export type QuotationBundle = NonNullable<Awaited<ReturnType<typeof getQuotation>>>;

export async function markQuotationSent(id: string, to: string, actor: Actor) {
  const inquiryId = await db().transaction(async (tx) => {
    const [q] = await tx.update(schema.quotations).set({ status: sql`case when ${schema.quotations.status} = 'accepted' then 'accepted'::quotation_status else 'sent'::quotation_status end`, sentAt: new Date(), sentTo: to, updatedAt: new Date() })
      .where(eq(schema.quotations.id, id)).returning({ inquiryId: schema.quotations.inquiryId, reference: schema.quotations.reference });
    if (!q) return null;
    await tx.update(schema.inquiries).set({ priceSentAt: new Date(), lastContactAt: new Date(), contactCount: sql`${schema.inquiries.contactCount} + 1` }).where(eq(schema.inquiries.id, q.inquiryId));
    await tx.update(schema.inquiries).set({ status: "quotation_sent", updatedAt: new Date() })
      .where(and(eq(schema.inquiries.id, q.inquiryId), sql`${schema.inquiries.status} ::text not in ('accepted','booked','driver_assigned','completed','cancelled','lost')`));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: q.inquiryId, actorId: actor.id, type: "quotation_sent", summary: `Quotation ${q.reference} emailed to ${to}`, meta: { quotationId: id } });
    return q.inquiryId;
  });
  if (inquiryId) await syncLeadStages(inquiryId);
}

export async function setQuotationStatus(id: string, status: "accepted" | "declined" | "cancelled", actor: Actor) {
  const inquiryId = await db().transaction(async (tx) => {
    const [q] = await tx.update(schema.quotations).set({ status, updatedAt: new Date() }).where(eq(schema.quotations.id, id))
      .returning({ inquiryId: schema.quotations.inquiryId, reference: schema.quotations.reference });
    if (!q) return null;
    // Confirming a price must never move a booking backwards (driver already assigned, trip already completed).
    if (status === "accepted") {
      const moved = await tx.update(schema.inquiries).set({ status: "booked", updatedAt: new Date() })
        .where(and(eq(schema.inquiries.id, q.inquiryId), sql`${schema.inquiries.status}::text not in ('booked','driver_assigned','completed')`)).returning({ id: schema.inquiries.id });
      if (moved.length) await tx.insert(schema.inquiryActivities).values({ inquiryId: q.inquiryId, actorId: actor.id, type: "status", summary: "Status: → booked" });
    }
    await tx.insert(schema.inquiryActivities).values({ inquiryId: q.inquiryId, actorId: actor.id, type: "quotation", summary: `Quotation ${q.reference} marked ${status}` });
    return q.inquiryId;
  });
  if (inquiryId) await syncLeadStages(inquiryId);
}

export async function quotationCounts() {
  const rows = await db().select({ status: schema.quotations.status, n: sql<number>`count(*)::int` }).from(schema.quotations).groupBy(schema.quotations.status);
  return Object.fromEntries(rows.map((r) => [r.status, r.n])) as Record<string, number>;
}

export async function recentQuotations(limit = 8) {
  return db().select({ id: schema.quotations.id, reference: schema.quotations.reference, status: schema.quotations.status, amount: schema.quotations.amount, currency: schema.quotations.currency, inquiryId: schema.quotations.inquiryId, createdAt: schema.quotations.createdAt, name: schema.customers.name })
    .from(schema.quotations).innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.quotations.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .orderBy(desc(schema.quotations.createdAt)).limit(limit);
}

