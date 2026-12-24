import "server-only";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "../db/client";
import { clientPrice, profitOf, type MoneyRow } from "@/lib/profit";
import { STATUS_GROUPS } from "@/lib/quotation";

/** Driver price and profit. INTERNAL: never read by a public page, customer email or PDF. */
type Actor = { id: string; email: string };

export const quotedSql = sql<string | null>`(select q.amount::text from quotations q where q.inquiry_id = ${schema.inquiries.id} and q.status::text not in ('cancelled','declined') order by (q.status = 'accepted') desc, q.created_at desc limit 1)`;
export const paidSql = sql<string>`coalesce((select sum(r.amount) from receipts r where r.inquiry_id = ${schema.inquiries.id} and r.voided_at is null), 0)::text`;
const num = (v: string | null | undefined) => (v === null || v === undefined ? null : Number(v));

/** Every valid payment with the driver price of its ride; the charts are worked out from this in src/lib/profit.ts. */
export async function moneyRows(): Promise<MoneyRow[]> {
  const i = schema.inquiries, r = schema.receipts;
  const rows = await db().select({
    day: sql<string>`to_char(${r.paidAt} at time zone 'Asia/Riyadh', 'YYYY-MM-DD')`, amount: r.amount, inquiryId: i.id, status: i.status,
    paid: paidSql, quoted: quotedSql, driverCost: i.driverCost, driverName: i.driverName, pickup: i.pickup, dropoff: i.dropoff,
  }).from(r).innerJoin(i, eq(i.id, r.inquiryId)).where(isNull(r.voidedAt)).orderBy(r.paidAt).limit(10000);
  return rows.map(({ paid, ...x }) => ({ ...x, amount: Number(x.amount), ridePaid: Number(paid), quoted: num(x.quoted), driverCost: num(x.driverCost) }));
}

/** Confirmed and completed rides with client price, driver price and profit, newest travel date first. */
export async function moneyRides(limit = 200) {
  const i = schema.inquiries;
  const rows = await db().select({
    id: i.id, reference: i.reference, status: i.status, pickup: i.pickup, dropoff: i.dropoff, pickupDate: i.pickupDate, name: schema.customers.name,
    driverName: i.driverName, driverCost: i.driverCost, quoted: quotedSql, paid: paidSql,
  }).from(i).innerJoin(schema.customers, eq(schema.customers.id, i.customerId))
    .where(and(isNull(i.deletedAt), sql`${i.status}::text in (${sql.join([...STATUS_GROUPS.confirmed, ...STATUS_GROUPS.completed].map((v) => sql`${v}`), sql`, `)})`))
    .orderBy(desc(i.pickupDate)).limit(limit);
  return rows.map((r) => {
    const client = clientPrice({ status: r.status, paid: Number(r.paid), quoted: num(r.quoted) });
    const driver = num(r.driverCost);
    return { ...r, paid: Number(r.paid), client, driver, profit: profitOf(client, driver) };
  });
}
export type MoneyRide = Awaited<ReturnType<typeof moneyRides>>[number];

/** `null` clears it. The amount goes to the activity log because both staff and owner may change it. */
export async function setDriverCost(id: string, cost: string | null, actor: Actor) {
  await db().transaction(async (tx) => {
    const [cur] = await tx.select({ cost: schema.inquiries.driverCost }).from(schema.inquiries).where(eq(schema.inquiries.id, id)).limit(1).for("update");
    if (!cur) throw new Error("not_found");
    if (num(cur.cost) === num(cost)) return;
    await tx.update(schema.inquiries).set({ driverCost: cost, updatedAt: new Date() }).where(eq(schema.inquiries.id, id));
    await tx.insert(schema.inquiryActivities).values({ inquiryId: id, actorId: actor.id, type: "driver_cost", summary: cost === null ? "Driver price removed" : `Driver price: SAR ${Number(cost)}` });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "inquiry.driver_cost", entity: "inquiry", entityId: id, before: { driverCost: cur.cost }, after: { driverCost: cost } });
  });
}
