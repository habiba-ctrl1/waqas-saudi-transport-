import "server-only";
import { and, desc, eq, gte, isNull, lte, ne, or, sql } from "drizzle-orm";
import type { Db } from "../db/client";
import { db, schema } from "../db/client";
import { syncLeadStages } from "../analytics";
import { addDays, ksaToday, STATUS_GROUPS } from "@/lib/quotation";
import { createInquiry, type NewInquiry } from "./inquiry";

/**
 * CRM Pro operations (2026-12-09): manual bookings, edits, driver details, follow-ups, trip completion with receipt,
 * and the read models behind the dashboard, board, customers, receipts and quotations pages.
 * Callers must have passed requireAdmin() first; none of this is reachable from the public site.
 */
type Actor = { id: string; email: string };
type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

const ACTIVE = ["new", "contacted", "waiting_for_details", "checking_availability", "preparing_quotation", "quotation_sent", "follow_up_required", "accepted", "booked", "driver_assigned"] as const;
const inList = (col: unknown, values: readonly string[]) => sql`${col}::text in (${sql.join(values.map((v) => sql`${v}`), sql`, `)})`;

/* ----------------------------------------------------------------------------------------------------------------
 * Create / edit
 * ------------------------------------------------------------------------------------------------------------- */

export type ManualBooking = NewInquiry & { pastedText?: string; internalNote?: string };

/** Adds a booking by hand or from pasted text. The pasted text is kept as an internal note so nothing is lost. */
export async function createManualBooking(b: ManualBooking, actor: Actor) {
  // Same phone format as the website form, so a returning customer is recognised however the number was typed.
  const r = await createInquiry({ ...b, source: "manual", phone: (b.phone || "").replace(/[^\d+]/g, ""), sourcePage: "crm-manual" });
  if (r.duplicate) return r;
  const notes = [b.pastedText ? `Pasted details:\n${b.pastedText}` : "", b.internalNote ?? ""].filter(Boolean);
  await db().transaction(async (tx) => {
    for (const body of notes) await tx.insert(schema.inquiryMessages).values({ inquiryId: r.id, direction: "internal", channel: "note", body: body.slice(0, 8000), authorId: actor.id });
    await tx.insert(schema.inquiryActivities).values({ inquiryId: r.id, actorId: actor.id, type: "manual", summary: `Added manually by ${actor.email}` });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.manual_create", entity: "inquiry", entityId: r.id, after: { reference: r.reference } });
  });
  return r;
}

/**
 * Open booking of the same customer for the same day. Website requests are already in the CRM when staff paste the
 * WhatsApp chat about them, so the form offers to complete that booking instead of adding a second one.
 */
export async function findOpenBooking(b: { phone?: string; email?: string; pickupDate: string }) {
  const digits = (b.phone ?? "").replace(/\D/g, "").slice(-9);
  const mail = (b.email ?? "").trim().toLowerCase();
  if (digits.length < 9 && !mail) return null;
  const [row] = await db().select({ id: schema.inquiries.id, reference: schema.inquiries.reference })
    .from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(and(isNull(schema.inquiries.deletedAt), eq(schema.inquiries.pickupDate, b.pickupDate), inList(schema.inquiries.status, ACTIVE), or(
      digits.length === 9 ? sql`right(regexp_replace(coalesce(${schema.customers.phone}, ''), '[^0-9]', '', 'g'), 9) = ${digits}` : undefined,
      mail ? sql`lower(${schema.customers.email}) = ${mail}` : undefined,
    ))).orderBy(desc(schema.inquiries.createdAt)).limit(1);
  return row ?? null;
}

export type BookingEdit = {
  name: string; email: string | null; phone: string | null;
  pickup: string; dropoff: string; pickupDate: string; pickupTime: string;
  tripType: "one_way" | "round_trip"; returnDate: string | null; returnTime: string | null;
  adults: number; children: number; largeBags: number; smallBags: number;
  vehiclePref: string | null; flightNo: string | null; customerNotes: string | null;
};

export async function updateBooking(id: string, e: BookingEdit, actor: Actor) {
  return db().transaction(async (tx) => {
    const [cur] = await tx.select({ customerId: schema.inquiries.customerId }).from(schema.inquiries)
      .where(and(eq(schema.inquiries.id, id), isNull(schema.inquiries.deletedAt))).limit(1);
    if (!cur) throw new Error("not_found");
    await tx.update(schema.customers).set({ name: e.name, email: e.email, phone: e.phone, updatedAt: new Date() }).where(eq(schema.customers.id, cur.customerId));
    await tx.update(schema.inquiries).set({
      pickup: e.pickup, dropoff: e.dropoff, pickupDate: e.pickupDate, pickupTime: e.pickupTime, tripType: e.tripType,
      returnDate: e.tripType === "round_trip" ? e.returnDate : null, returnTime: e.tripType === "round_trip" ? e.returnTime : null,
      adults: e.adults, children: e.children, largeBags: e.largeBags, smallBags: e.smallBags,
      vehiclePref: e.vehiclePref, flightNo: e.flightNo, customerNotes: e.customerNotes, updatedAt: new Date(),
    }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "edit", summary: "Booking details edited" });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.edit", entity: "inquiry", entityId: id, after: { ...e } });
  });
}

export async function setFollowUp(id: string, date: string | null, actor: Actor) {
  await db().transaction(async (tx) => {
    await tx.update(schema.inquiries).set({ followUpAt: date, updatedAt: new Date() }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "follow_up", summary: date ? `Follow-up set for ${date}` : "Follow-up cleared" });
  });
}

export type DriverInfo = { driverId?: string | null; driverName: string | null; driverPhone: string | null; vehicleModel: string | null; vehiclePlate: string | null };
/** Saves the driver on the booking and moves a confirmed booking to "Driver assigned" (or back when the driver is removed). */
export async function saveDriver(id: string, d: DriverInfo, actor: Actor) {
  await db().transaction(async (tx) => {
    const [cur] = await tx.select({ status: schema.inquiries.status }).from(schema.inquiries).where(eq(schema.inquiries.id, id)).limit(1).for("update");
    if (!cur) throw new Error("not_found");
    const status = d.driverName && (cur.status === "accepted" || cur.status === "booked") ? "driver_assigned" as const
      : !d.driverName && cur.status === "driver_assigned" ? "booked" as const : cur.status;
    await tx.update(schema.inquiries).set({ ...d, driverId: d.driverId ?? null, status, updatedAt: new Date() }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "driver", summary: d.driverName ? `Driver assigned: ${d.driverName}` : "Driver removed" });
    if (status !== cur.status) await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "status", summary: `Status: ${cur.status} → ${status}` });
  });
}
export async function logDriverEmail(id: string, to: string, actor: Actor) {
  await db().insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "driver_email", summary: `Driver details emailed to ${to}` });
}

/** Soft delete (kept in the database, hidden everywhere). */
export async function archiveBooking(id: string, actor: Actor) {
  await db().transaction(async (tx) => {
    await tx.update(schema.inquiries).set({ deletedAt: new Date(), updatedAt: new Date() }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.delete", entity: "inquiry", entityId: id });
  });
}

/**
 * Permanent delete for test and spam enquiries (owner only, typed confirmation in the UI). Unlike archiveBooking this
 * removes the booking, its quotations, receipts, notes, activity and email log rows, and the customer when nothing else
 * refers to them. The audit log keeps who did it and the reference.
 */
export async function deleteBookingPermanently(id: string, actor: Actor) {
  return db().transaction(async (tx) => {
    const [inq] = await tx.select({ reference: schema.inquiries.reference, customerId: schema.inquiries.customerId }).from(schema.inquiries).where(eq(schema.inquiries.id, id)).limit(1);
    if (!inq) throw new Error("not_found");
    const qs = await tx.select({ id: schema.quotations.id }).from(schema.quotations).where(eq(schema.quotations.inquiryId, id));
    const rs = await tx.select({ id: schema.receipts.id }).from(schema.receipts).where(eq(schema.receipts.inquiryId, id));
    const related = [id, ...qs.map((x) => x.id), ...rs.map((x) => x.id)];
    await tx.delete(schema.emailLogs).where(sql`${schema.emailLogs.relatedId} in (${sql.join(related.map((v) => sql`${v}::uuid`), sql`, `)})`);
    await tx.delete(schema.receipts).where(eq(schema.receipts.inquiryId, id));
    await tx.delete(schema.quotations).where(eq(schema.quotations.inquiryId, id));
    await tx.delete(schema.inquiryMessages).where(eq(schema.inquiryMessages.inquiryId, id));
    await tx.delete(schema.inquiryActivities).where(eq(schema.inquiryActivities.inquiryId, id));
    await tx.delete(schema.rideReminders).where(eq(schema.rideReminders.inquiryId, id));
    await tx.delete(schema.inquiries).where(eq(schema.inquiries.id, id));
    await tx.delete(schema.customers).where(and(eq(schema.customers.id, inq.customerId), sql`not exists (select 1 from inquiries i where i.customer_id = ${inq.customerId})`));
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.purge", entity: "inquiry", entityId: id, before: { reference: inq.reference } });
    return inq.reference;
  });
}

/* ----------------------------------------------------------------------------------------------------------------
 * Receipts
 * ------------------------------------------------------------------------------------------------------------- */

async function nextReceiptRef(tx: Tx, now = new Date()) {
  const ym = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const [row] = await tx.insert(schema.counters).values({ name: `receipt-${ym}`, value: 1 })
    .onConflictDoUpdate({ target: schema.counters.name, set: { value: sql`${schema.counters.value} + 1` } })
    .returning({ value: schema.counters.value });
  return `RC-${ym}-${String(row.value).padStart(4, "0")}`;
}

export type PaymentInput = { amount: string; currency: string; method: string; paidAt: Date; note: string | null; quotationId: string | null };

/**
 * Records the payment, creates the receipt and marks the trip completed, in one transaction. A booking can have
 * several receipts (deposit + balance); completion is idempotent on the status.
 */
export async function completeTrip(inquiryId: string, p: PaymentInput, actor: Actor, opts: { markCompleted: boolean } = { markCompleted: true }) {
  const row = await db().transaction(async (tx) => {
    const [inq] = await tx.select({ id: schema.inquiries.id, status: schema.inquiries.status }).from(schema.inquiries)
      .where(and(eq(schema.inquiries.id, inquiryId), isNull(schema.inquiries.deletedAt))).limit(1);
    if (!inq) throw new Error("not_found");
    const reference = await nextReceiptRef(tx);
    const [row] = await tx.insert(schema.receipts).values({
      reference, inquiryId, quotationId: p.quotationId, amount: p.amount, currency: p.currency, method: p.method, paidAt: p.paidAt, note: p.note, createdBy: actor.id,
    }).returning({ id: schema.receipts.id, reference: schema.receipts.reference });
    if (p.quotationId) await tx.update(schema.quotations).set({ status: "accepted", updatedAt: new Date() })
      .where(and(eq(schema.quotations.id, p.quotationId), ne(schema.quotations.status, "cancelled")));
    if (opts.markCompleted && inq.status !== "completed") {
      await tx.update(schema.inquiries).set({ status: "completed", completedAt: new Date(), followUpAt: null, updatedAt: new Date() }).where(eq(schema.inquiries.id, inquiryId));
      await tx.insert(schema.inquiryActivities).values({ inquiryId, actorId: actor.id, type: "status", summary: `Status: ${inq.status} → completed` });
    }
    await tx.insert(schema.inquiryActivities).values({ inquiryId, actorId: actor.id, type: "receipt", summary: `Payment recorded: ${p.currency} ${p.amount} (${p.method}), receipt ${reference}`, meta: { receiptId: row.id } });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "receipt.create", entity: "receipt", entityId: row.id, after: { ...p, reference } });
    return row;
  });
  await syncLeadStages(inquiryId);
  return row;
}

export async function getReceipt(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [row] = await db().select({
    receipt: schema.receipts, inquiry: schema.inquiries, customer: schema.customers,
    quotationRef: sql<string | null>`(select reference from quotations q where q.id = ${schema.receipts.quotationId})`,
    quotationVehicle: sql<string | null>`(select vehicle from quotations q where q.id = ${schema.receipts.quotationId})`,
  }).from(schema.receipts)
    .innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.receipts.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(eq(schema.receipts.id, id)).limit(1);
  return row ?? null;
}
export type ReceiptBundle = NonNullable<Awaited<ReturnType<typeof getReceipt>>>;

export async function markReceiptSent(id: string, to: string, actor: Actor) {
  await db().transaction(async (tx) => {
    const [r] = await tx.update(schema.receipts).set({ sentAt: new Date(), sentTo: to }).where(eq(schema.receipts.id, id))
      .returning({ inquiryId: schema.receipts.inquiryId, reference: schema.receipts.reference });
    if (r) await tx.insert(schema.inquiryActivities).values({ inquiryId: r.inquiryId, actorId: actor.id, type: "receipt_sent", summary: `Receipt ${r.reference} emailed to ${to}` });
  });
}
export async function logThankYou(inquiryId: string, to: string, actor: Actor) {
  await db().insert(schema.inquiryActivities).values({ inquiryId, actorId: actor.id, type: "thank_you", summary: `Thank-you email sent to ${to}` });
}
export async function voidReceipt(id: string, actor: Actor) {
  await db().transaction(async (tx) => {
    const [r] = await tx.update(schema.receipts).set({ voidedAt: new Date() }).where(and(eq(schema.receipts.id, id), isNull(schema.receipts.voidedAt)))
      .returning({ inquiryId: schema.receipts.inquiryId, reference: schema.receipts.reference });
    if (r) await tx.insert(schema.inquiryActivities).values({ inquiryId: r.inquiryId, actorId: actor.id, type: "receipt", summary: `Receipt ${r.reference} voided` });
  });
}

/* ----------------------------------------------------------------------------------------------------------------
 * Lists
 * ------------------------------------------------------------------------------------------------------------- */

export async function listReceipts(opts: { q?: string; limit?: number; offset?: number } = {}) {
  const limit = Math.min(opts.limit ?? 30, 100);
  const where = opts.q ? sql`(${schema.receipts.reference} ilike ${"%" + opts.q + "%"} or ${schema.customers.name} ilike ${"%" + opts.q + "%"} or ${schema.inquiries.reference} ilike ${"%" + opts.q + "%"})` : undefined;
  const rows = await db().select({
    id: schema.receipts.id, reference: schema.receipts.reference, amount: schema.receipts.amount, currency: schema.receipts.currency, method: schema.receipts.method,
    paidAt: schema.receipts.paidAt, sentAt: schema.receipts.sentAt, voidedAt: schema.receipts.voidedAt, inquiryId: schema.inquiries.id, bookingRef: schema.inquiries.reference,
    pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff, name: schema.customers.name, email: schema.customers.email,
  }).from(schema.receipts).innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.receipts.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(where).orderBy(desc(schema.receipts.paidAt)).limit(limit).offset(opts.offset ?? 0);
  const [t] = await db().select({
    n: sql<number>`count(*)::int`,
    total: sql<string>`coalesce(sum(${schema.receipts.amount}) filter (where ${schema.receipts.voidedAt} is null), 0)`,
  }).from(schema.receipts).innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.receipts.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId)).where(where);
  return { rows, total: t.n, sum: Number(t.total) };
}

export async function listQuotations(opts: { status?: string; q?: string; limit?: number; offset?: number } = {}) {
  const limit = Math.min(opts.limit ?? 30, 100);
  const where = and(
    opts.status ? sql`${schema.quotations.status} = ${opts.status}` : undefined,
    opts.q ? sql`(${schema.quotations.reference} ilike ${"%" + opts.q + "%"} or ${schema.customers.name} ilike ${"%" + opts.q + "%"} or ${schema.inquiries.reference} ilike ${"%" + opts.q + "%"})` : undefined,
  );
  const rows = await db().select({
    id: schema.quotations.id, reference: schema.quotations.reference, status: schema.quotations.status, amount: schema.quotations.amount, currency: schema.quotations.currency,
    vehicle: schema.quotations.vehicle, validUntil: schema.quotations.validUntil, sentAt: schema.quotations.sentAt, sentTo: schema.quotations.sentTo, createdAt: schema.quotations.createdAt,
    inquiryId: schema.inquiries.id, bookingRef: schema.inquiries.reference, pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff, name: schema.customers.name,
  }).from(schema.quotations).innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.quotations.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(where).orderBy(desc(schema.quotations.createdAt)).limit(limit).offset(opts.offset ?? 0);
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(schema.quotations)
    .innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.quotations.inquiryId))
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId)).where(where);
  return { rows, total: n };
}

/** Customer groups: open enquiry with a date ahead, open enquiry whose date passed, or booked / travelled with us. */
export const CUSTOMER_GROUPS = ["new", "old", "booked"] as const;
export type CustomerGroup = (typeof CUSTOMER_GROUPS)[number];
const OPEN_LEAD = sql.raw(`('${[...STATUS_GROUPS.new, ...STATUS_GROUPS.pending, ...STATUS_GROUPS.quoted].join("','")}')`);
const WON = sql.raw(`('${[...STATUS_GROUPS.confirmed, ...STATUS_GROUPS.completed].join("','")}')`);
const has = (cond: ReturnType<typeof sql>) => sql`exists (select 1 from inquiries i where i.customer_id = customers.id and i.deleted_at is null and ${cond})`;
function groupWhere(g?: CustomerGroup) {
  const won = has(sql`i.status::text in ${WON}`), ahead = has(sql`i.status::text in ${OPEN_LEAD} and i.pickup_date >= ${ksaToday()}`);
  return g === "booked" ? won : g === "new" ? sql`(${ahead} and not ${won})` : g === "old" ? sql`(not ${ahead} and not ${won})` : undefined;
}
/** Did the customer get a price for their latest request? A booked or completed ride always had one. */
export type PriceFilter = "given" | "missing";
const latest = (what: string) => sql.raw(`(select ${what} from inquiries i where i.customer_id = customers.id and i.deleted_at is null order by i.created_at desc limit 1)`);
const PRICED = sql`coalesce(${latest(`(i.price_sent_at is not null or i.status::text in ('${[...STATUS_GROUPS.confirmed, ...STATUS_GROUPS.completed].join("','")}'))`)}, false)`;
const priceWhere = (f?: PriceFilter) => (f === "given" ? PRICED : f === "missing" ? sql`not ${PRICED}` : undefined);

/** Tile numbers follow the chosen group and tab numbers follow the chosen price filter, so each one matches the list it opens. */
export async function customerCounts(f: { group?: CustomerGroup; price?: PriceFilter } = {}) {
  const n = (g?: CustomerGroup, p?: PriceFilter) => sql<number>`count(*) filter (where ${and(sql`true`, groupWhere(g), priceWhere(p))})::int`;
  const [r] = await db().select({
    all: n(f.group), given: n(f.group, "given"), missing: n(f.group, "missing"),
    groups: n(undefined, f.price), new: n("new", f.price), old: n("old", f.price), booked: n("booked", f.price),
  }).from(schema.customers).where(isNull(schema.customers.deletedAt));
  return r;
}

export async function listCustomers(opts: { q?: string; group?: CustomerGroup; price?: PriceFilter; limit?: number; offset?: number } = {}) {
  const limit = Math.min(opts.limit ?? 30, 100);
  const like = opts.q ? "%" + opts.q + "%" : null;
  const where = and(isNull(schema.customers.deletedAt), groupWhere(opts.group), priceWhere(opts.price), like ? sql`(${schema.customers.name} ilike ${like} or ${schema.customers.email} ilike ${like} or ${schema.customers.phone} ilike ${like})` : undefined);
  // "customers.id" is spelled out: in a single-table select the column helper prints a bare "id", which is ambiguous here.
  const rows = await db().select({
    id: schema.customers.id, name: schema.customers.name, email: schema.customers.email, phone: schema.customers.phone, createdAt: schema.customers.createdAt,
    bookings: sql<number>`(select count(*)::int from inquiries i where i.customer_id = customers.id and i.deleted_at is null)`,
    spent: sql<string>`coalesce((select sum(r.amount) from receipts r join inquiries i on i.id = r.inquiry_id where i.customer_id = customers.id and r.voided_at is null), 0)`,
    lastBookingId: sql<string | null>`(select i.id from inquiries i where i.customer_id = customers.id and i.deleted_at is null order by i.created_at desc limit 1)`,
    lastDate: sql<string | null>`(select i.pickup_date from inquiries i where i.customer_id = customers.id and i.deleted_at is null order by i.created_at desc limit 1)`,
    lastStatus: sql<string | null>`(select i.status::text from inquiries i where i.customer_id = customers.id and i.deleted_at is null order by i.created_at desc limit 1)`,
    priceSent: sql<boolean>`${PRICED}`,
    priceSentAt: sql<string | null>`${latest("i.price_sent_at::text")}`,
    priceAmount: sql<string | null>`${latest("coalesce((select q.amount from quotations q where q.inquiry_id = i.id and q.status::text not in ('cancelled','declined') order by (q.status = 'accepted') desc, q.created_at desc limit 1), i.price_sent_amount)::text")}`,
    lastRoute: sql<string | null>`(select i.pickup || ' → ' || i.dropoff from inquiries i where i.customer_id = customers.id and i.deleted_at is null order by i.created_at desc limit 1)`,
  }).from(schema.customers).where(where).orderBy(desc(schema.customers.createdAt)).limit(limit).offset(opts.offset ?? 0);
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(schema.customers).where(where);
  return { rows, total: n };
}

export async function listBoard() {
  return db().select({
    id: schema.inquiries.id, reference: schema.inquiries.reference, status: schema.inquiries.status, pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff,
    pickupDate: schema.inquiries.pickupDate, pickupTime: schema.inquiries.pickupTime, adults: schema.inquiries.adults, vehiclePref: schema.inquiries.vehiclePref,
    followUpAt: schema.inquiries.followUpAt, createdAt: schema.inquiries.createdAt, name: schema.customers.name, phone: schema.customers.phone,
    quoted: sql<string | null>`(select max(q.amount)::text from quotations q where q.inquiry_id = ${schema.inquiries.id} and q.status <> 'cancelled')`,
    paid: sql<string | null>`(select sum(r.amount)::text from receipts r where r.inquiry_id = ${schema.inquiries.id} and r.voided_at is null)`,
  }).from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(and(isNull(schema.inquiries.deletedAt), or(inList(schema.inquiries.status, ACTIVE), and(eq(schema.inquiries.status, "completed"), gte(schema.inquiries.completedAt, sql`now() - interval '30 days'`)))))
    .orderBy(schema.inquiries.pickupDate, schema.inquiries.pickupTime).limit(300);
}
export type BoardCard = Awaited<ReturnType<typeof listBoard>>[number];

/* ----------------------------------------------------------------------------------------------------------------
 * Dashboard + search + live pulse
 * ------------------------------------------------------------------------------------------------------------- */

export async function dashboardData() {
  const today = ksaToday();
  const weekEnd = addDays(today, 7);
  const trip = (where: ReturnType<typeof and>, order: "asc" | "desc" = "asc", limit = 8) => db().select({
    id: schema.inquiries.id, reference: schema.inquiries.reference, status: schema.inquiries.status, pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff,
    pickupDate: schema.inquiries.pickupDate, pickupTime: schema.inquiries.pickupTime, name: schema.customers.name, phone: schema.customers.phone, followUpAt: schema.inquiries.followUpAt,
    driverName: schema.inquiries.driverName, vehiclePref: schema.inquiries.vehiclePref, tripType: schema.inquiries.tripType, returnDate: schema.inquiries.returnDate, returnTime: schema.inquiries.returnTime, createdAt: schema.inquiries.createdAt,
  }).from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId)).where(and(isNull(schema.inquiries.deletedAt), where))
    .orderBy(order === "asc" ? schema.inquiries.pickupDate : desc(schema.inquiries.pickupDate), schema.inquiries.pickupTime).limit(limit);
  const live = inList(schema.inquiries.status, STATUS_GROUPS.confirmed);

  const [counts, revenue, days, todays, upcoming, followUps, fresh, overdue, awaiting, recent] = await Promise.all([
    db().select({ status: schema.inquiries.status, n: sql<number>`count(*)::int` }).from(schema.inquiries).where(isNull(schema.inquiries.deletedAt)).groupBy(schema.inquiries.status),
    db().select({
      month: sql<string>`coalesce(sum(amount) filter (where date_trunc('month', paid_at at time zone 'Asia/Riyadh') = date_trunc('month', now() at time zone 'Asia/Riyadh')), 0)`,
      last: sql<string>`coalesce(sum(amount) filter (where date_trunc('month', paid_at at time zone 'Asia/Riyadh') = date_trunc('month', now() at time zone 'Asia/Riyadh') - interval '1 month'), 0)`,
      all: sql<string>`coalesce(sum(amount), 0)`, n: sql<number>`count(*)::int`,
    }).from(schema.receipts).where(isNull(schema.receipts.voidedAt)),
    db().select({ d: sql<string>`to_char(paid_at at time zone 'Asia/Riyadh', 'YYYY-MM-DD')`, v: sql<string>`sum(amount)` }).from(schema.receipts)
      .where(and(isNull(schema.receipts.voidedAt), gte(schema.receipts.paidAt, sql`now() - interval '14 days'`))).groupBy(sql`1`),
    trip(and(eq(schema.inquiries.pickupDate, today), inList(schema.inquiries.status, ACTIVE))),
    trip(and(gte(schema.inquiries.pickupDate, addDays(today, 1)), lte(schema.inquiries.pickupDate, weekEnd), live), "asc", 10),
    trip(and(lte(schema.inquiries.followUpAt, today), inList(schema.inquiries.status, ACTIVE)), "asc", 8),
    trip(and(eq(schema.inquiries.status, "new"), gte(schema.inquiries.pickupDate, today)), "desc", 8),
    trip(and(sql`${schema.inquiries.pickupDate} < ${today}`, live), "desc", 8),
    trip(and(eq(schema.inquiries.status, "quotation_sent"), sql`${schema.inquiries.updatedAt} < now() - interval '1 day'`), "asc", 8),
    db().select({ id: schema.inquiryActivities.id, inquiryId: schema.inquiryActivities.inquiryId, summary: schema.inquiryActivities.summary, type: schema.inquiryActivities.type, createdAt: schema.inquiryActivities.createdAt, reference: schema.inquiries.reference })
      .from(schema.inquiryActivities).innerJoin(schema.inquiries, eq(schema.inquiries.id, schema.inquiryActivities.inquiryId))
      .where(isNull(schema.inquiries.deletedAt)).orderBy(desc(schema.inquiryActivities.createdAt)).limit(10),
  ]);
  const byStatus = Object.fromEntries(counts.map((r) => [r.status, r.n])) as Record<string, number>;
  const spark = Array.from({ length: 14 }, (_, k) => {
    const d = addDays(today, k - 13);
    return { d, v: Number(days.find((x) => x.d === d)?.v ?? 0) };
  });
  return { today, byStatus, revenue: { month: Number(revenue[0].month), last: Number(revenue[0].last), all: Number(revenue[0].all), receipts: revenue[0].n }, spark, todays, upcoming, followUps, fresh, overdue, awaiting, recent };
}
export type DashboardData = Awaited<ReturnType<typeof dashboardData>>;

export async function searchAll(q: string) {
  const like = "%" + q.replace(/[%_]/g, "") + "%";
  const [bookings, customers, quotes] = await Promise.all([
    db().select({ id: schema.inquiries.id, reference: schema.inquiries.reference, pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff, name: schema.customers.name, status: schema.inquiries.status })
      .from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
      .where(and(isNull(schema.inquiries.deletedAt), sql`(${schema.inquiries.reference} ilike ${like} or ${schema.customers.name} ilike ${like} or ${schema.customers.phone} ilike ${like} or ${schema.customers.email} ilike ${like} or ${schema.inquiries.pickup} ilike ${like} or ${schema.inquiries.dropoff} ilike ${like})`))
      .orderBy(desc(schema.inquiries.createdAt)).limit(6),
    db().select({ id: schema.customers.id, name: schema.customers.name, email: schema.customers.email, phone: schema.customers.phone })
      .from(schema.customers).where(and(isNull(schema.customers.deletedAt), sql`(${schema.customers.name} ilike ${like} or ${schema.customers.email} ilike ${like} or ${schema.customers.phone} ilike ${like})`)).limit(4),
    db().select({ id: schema.quotations.id, reference: schema.quotations.reference, inquiryId: schema.quotations.inquiryId, amount: schema.quotations.amount })
      .from(schema.quotations).where(sql`${schema.quotations.reference} ilike ${like}`).limit(3),
  ]);
  return { bookings, customers, quotes };
}

/** Cheap query polled by the live badge: how many bookings are new, and the newest one. */
export async function pulse() {
  const [r] = await db().select({
    // Only travel dates still ahead: an old enquiry is not "new" work.
    newCount: sql<number>`count(*) filter (where ${schema.inquiries.status} = 'new' and ${schema.inquiries.pickupDate} >= ${ksaToday()})::int`,
    latestId: sql<string | null>`(select id from inquiries where deleted_at is null order by created_at desc limit 1)`,
    reminderId: sql<string | null>`(select id from ride_reminders where pickup_at > now() order by created_at desc limit 1)`,
    reminderText: sql<string | null>`(select i.reference || ': ' || i.pickup || ' → ' || i.dropoff from ride_reminders r join inquiries i on i.id = r.inquiry_id where r.pickup_at > now() order by r.created_at desc limit 1)`,
    latestRef: sql<string | null>`(select reference from inquiries where deleted_at is null order by created_at desc limit 1)`,
    latestRoute: sql<string | null>`(select pickup || ' → ' || dropoff from inquiries where deleted_at is null order by created_at desc limit 1)`,
  }).from(schema.inquiries).where(isNull(schema.inquiries.deletedAt));
  return r;
}

/** Last customer/team email result, so a broken mail connection is shown on the dashboard instead of failing quietly. */
export async function emailHealth() {
  const [last] = await db().select({ status: schema.emailLogs.status, error: schema.emailLogs.error, createdAt: schema.emailLogs.createdAt })
    .from(schema.emailLogs).orderBy(desc(schema.emailLogs.createdAt)).limit(1);
  return last ?? null;
}
