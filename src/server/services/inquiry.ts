import "server-only";
import { createHash } from "node:crypto";
import { and, desc, eq, gt, isNull, sql } from "drizzle-orm";
import type { Db } from "../db/client";
import { db, schema } from "../db/client";
import { ksaToday } from "@/lib/quotation";
import { paidSql, quotedSql } from "./money";

export type NewInquiry = {
  name: string; phone: string; email?: string; countryCode?: string;
  serviceKey?: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string;
  tripType?: "one_way" | "round_trip" | "multi_stop"; returnDate?: string; returnTime?: string;
  adults?: number; children?: number; infants?: number; largeBags?: number; smallBags?: number;
  childSeats?: number; vehiclePref?: string; flightNo?: string; customerNotes?: string; locale?: string; sourcePage?: string;
  /** Service-specific extras (company, duration, vehicle count) as readable lines. */
  specialRequirements?: string;
  /** First-touch campaign data (utm_*, click IDs, landing page, referring host). Stored on the "created" activity. */
  attribution?: Record<string, string>;
  source?: "website" | "whatsapp_ai" | "manual" | "email" | "phone";
  idempotencyKey?: string;
  /** Extra text in the duplicate check, so two different machines from one site are two enquiries. */
  dedupeExtra?: string;
};

/** `returning`: the email or phone already belonged to a customer from an earlier inquiry. */
export type CreateResult = { id: string; reference: string; duplicate: boolean; returning?: boolean };

const DEDUPE_WINDOW_MS = 10 * 60 * 1000;
type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

export const dedupeHash = (i: Pick<NewInquiry, "email" | "phone" | "pickup" | "dropoff" | "pickupDate" | "pickupTime" | "dedupeExtra">) =>
  createHash("sha256")
    .update([(i.email || "").toLowerCase(), i.phone.replace(/\D/g, ""), i.pickup.toLowerCase(), i.dropoff.toLowerCase(), i.pickupDate, i.pickupTime, ...(i.dedupeExtra ? [i.dedupeExtra] : [])].join("|"))
    .digest("hex");

/** RS-YYMM-NNNN, sequence kept per month in `counters` (atomic upsert inside the caller's TX). */
export async function nextReference(tx: Tx, now = new Date()): Promise<string> {
  const ym = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const [row] = await tx
    .insert(schema.counters)
    .values({ name: `inquiry-${ym}`, value: 1 })
    .onConflictDoUpdate({ target: schema.counters.name, set: { value: sql`${schema.counters.value} + 1` } })
    .returning({ value: schema.counters.value });
  return `RS-${ym}-${String(row.value).padStart(4, "0")}`;
}

async function upsertCustomer(tx: Tx, i: NewInquiry): Promise<{ id: string; existed: boolean }> {
  const email = i.email?.trim().toLowerCase() || null;
  let existing = email
    ? (await tx.select({ id: schema.customers.id }).from(schema.customers)
        .where(and(sql`lower(${schema.customers.email}) = ${email}`, isNull(schema.customers.deletedAt))).limit(1))[0]
    : undefined;
  if (!existing && i.phone) {
    existing = (await tx.select({ id: schema.customers.id }).from(schema.customers)
      .where(and(eq(schema.customers.phone, i.phone), isNull(schema.customers.deletedAt))).limit(1))[0];
  }
  if (existing) {
    // fill gaps only; never overwrite what staff may have corrected
    await tx.update(schema.customers).set({
      email: sql`coalesce(${schema.customers.email}, ${email})`,
      phone: sql`coalesce(${schema.customers.phone}, ${i.phone})`,
      updatedAt: new Date(),
    }).where(eq(schema.customers.id, existing.id));
    return { id: existing.id, existed: true };
  }
  const [c] = await tx.insert(schema.customers)
    .values({ name: i.name, email, phone: i.phone || null, countryCode: i.countryCode ?? null })
    .returning({ id: schema.customers.id });
  return { id: c.id, existed: false };
}

export async function createInquiry(i: NewInquiry, meta: { ipHash?: string } = {}): Promise<CreateResult> {
  const hash = dedupeHash(i);
  return db().transaction(async (tx) => {
    // Serialise concurrent identical submissions so the window check below is race-free.
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${hash}))`);

    const dup = (await tx
      .select({ id: schema.inquiries.id, reference: schema.inquiries.reference })
      .from(schema.inquiries)
      .where(and(
        i.idempotencyKey
          ? eq(schema.inquiries.idempotencyKey, i.idempotencyKey)
          : and(eq(schema.inquiries.dedupeHash, hash), gt(schema.inquiries.createdAt, new Date(Date.now() - DEDUPE_WINDOW_MS))),
        isNull(schema.inquiries.deletedAt)))
      .orderBy(desc(schema.inquiries.createdAt)).limit(1))[0];
    if (dup) return { ...dup, duplicate: true };

    const { id: customerId, existed } = await upsertCustomer(tx, i);
    const reference = await nextReference(tx);
    const [row] = await tx.insert(schema.inquiries).values({
      reference, customerId,
      source: i.source ?? "website", locale: i.locale || null,
      serviceKey: i.serviceKey || null, tripType: i.tripType ?? "one_way",
      pickup: i.pickup, dropoff: i.dropoff, pickupDate: i.pickupDate, pickupTime: i.pickupTime,
      returnDate: i.returnDate || null, returnTime: i.returnTime || null,
      adults: i.adults ?? 1, children: i.children ?? 0, infants: i.infants ?? 0,
      largeBags: i.largeBags ?? 0, smallBags: i.smallBags ?? 0,
      childSeat: (i.childSeats ?? 0) > 0,
      vehiclePref: i.vehiclePref || null, flightNo: i.flightNo || null,
      specialRequirements: i.specialRequirements || null,
      customerNotes: [(i.childSeats ?? 0) > 0 ? `Child seats requested: ${i.childSeats}` : "", i.customerNotes ?? ""].filter(Boolean).join("\n") || null, sourcePage: i.sourcePage || null,
      idempotencyKey: i.idempotencyKey ?? null, dedupeHash: hash, ipHash: meta.ipHash ?? null,
    }).returning({ id: schema.inquiries.id });

    await tx.insert(schema.inquiryActivities).values({
      inquiryId: row.id, type: "created", summary: `Inquiry received via ${i.source ?? "website"}`,
      meta: i.attribution && Object.keys(i.attribution).length ? { attribution: i.attribution } : null,
    });
    return { id: row.id, reference, duplicate: false, returning: existed };
  });
}

export type InquiryListItem = {
  id: string; reference: string; status: string; name: string; email: string | null; phone: string | null;
  pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: string;
  adults: number; largeBags: number; vehiclePref: string | null; source: string; createdAt: Date; quotes: number; serviceKey: string | null; priceSentAt: Date | null; quoted: string | null; paid: string; driverCost: string | null; driverName: string | null;
};

/** Service groups for the CRM list filter: luxury car recovery, every heavy_* key, or everything else (passenger). */
export const SERVICE_FILTERS = ["luxury_car_recovery", "heavy", "passenger"] as const;
export type ServiceFilter = (typeof SERVICE_FILTERS)[number];
function serviceWhere(f?: ServiceFilter) {
  const k = schema.inquiries.serviceKey;
  if (f === "luxury_car_recovery") return sql`${k} = 'luxury_car_recovery'`;
  if (f === "heavy") return sql`${k} like ${"heavy\\_%"}`;
  if (f === "passenger") return sql`(${k} is null or (${k} <> 'luxury_car_recovery' and ${k} not like ${"heavy\\_%"}))`;
  return undefined;
}

export async function listInquiries(opts: { limit?: number; offset?: number; status?: string; statuses?: readonly string[]; q?: string; service?: ServiceFilter; when?: "upcoming" | "past" } = {}) {
  const limit = Math.min(Math.max(opts.limit ?? 25, 1), 100);
  const offset = Math.max(opts.offset ?? 0, 0);
  const where = and(
    isNull(schema.inquiries.deletedAt),
    opts.status ? sql`${schema.inquiries.status} = ${opts.status}` : undefined,
    serviceWhere(opts.service),
    opts.when === "upcoming" ? sql`${schema.inquiries.pickupDate} >= ${ksaToday()}` : opts.when === "past" ? sql`${schema.inquiries.pickupDate} < ${ksaToday()}` : undefined,
    !opts.status && opts.statuses?.length ? sql`${schema.inquiries.status}::text in (${sql.join(opts.statuses.map((x) => sql`${x}`), sql`, `)})` : undefined,
    opts.q ? sql`(${schema.customers.name} ilike ${"%" + opts.q + "%"} or ${schema.inquiries.reference} ilike ${"%" + opts.q + "%"} or ${schema.customers.email} ilike ${"%" + opts.q + "%"} or ${schema.customers.phone} ilike ${"%" + opts.q + "%"} or ${schema.inquiries.pickup} ilike ${"%" + opts.q + "%"} or ${schema.inquiries.dropoff} ilike ${"%" + opts.q + "%"})` : undefined,
  );
  const rows = await db().select({
    id: schema.inquiries.id, reference: schema.inquiries.reference, status: schema.inquiries.status,
    name: schema.customers.name, email: schema.customers.email, phone: schema.customers.phone,
    pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff, pickupDate: schema.inquiries.pickupDate,
    pickupTime: schema.inquiries.pickupTime, tripType: schema.inquiries.tripType, adults: schema.inquiries.adults, largeBags: schema.inquiries.largeBags,
    quotes: sql<number>`(select count(*)::int from quotations q where q.inquiry_id = ${schema.inquiries.id})`,
    vehiclePref: schema.inquiries.vehiclePref, source: schema.inquiries.source, createdAt: schema.inquiries.createdAt,
    serviceKey: schema.inquiries.serviceKey, priceSentAt: schema.inquiries.priceSentAt, quoted: quotedSql, paid: paidSql, driverCost: schema.inquiries.driverCost, driverName: schema.inquiries.driverName,
  }).from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(where).orderBy(desc(schema.inquiries.createdAt)).limit(limit).offset(offset);
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(schema.inquiries)
    .innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId)).where(where);
  return { rows: rows as InquiryListItem[], total: n };
}

export async function inquiryCounts() {
  const rows = await db().select({ status: schema.inquiries.status, n: sql<number>`count(*)::int` })
    .from(schema.inquiries).where(isNull(schema.inquiries.deletedAt)).groupBy(schema.inquiries.status);
  const byStatus = Object.fromEntries(rows.map((r) => [r.status, r.n])) as Record<string, number>;
  return { total: rows.reduce((a, r) => a + r.n, 0), byStatus };
}
