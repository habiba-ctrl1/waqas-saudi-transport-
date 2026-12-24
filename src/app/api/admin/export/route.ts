import { NextResponse } from "next/server";
import { desc, isNull, eq } from "drizzle-orm";
import { adminOrNull } from "@/server/auth/session";
import { db, schema } from "@/server/db/client";
import { paidSql, quotedSql } from "@/server/services/money";
import { clientPrice, profitOf } from "@/lib/profit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };

const cell = (v: unknown) => {
  if (typeof v === "number") return String(v); // a loss starts with "-" and must stay a number
  let s = v instanceof Date ? v.toISOString() : String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection from customer-typed text
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** CSV of all bookings (with quoted and paid totals) for signed-in staff. */
export async function GET() {
  if (!(await adminOrNull())) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
  const rows = await db().select({
    ref: schema.inquiries.reference, status: schema.inquiries.status, created: schema.inquiries.createdAt, name: schema.customers.name, phone: schema.customers.phone, email: schema.customers.email,
    pickup: schema.inquiries.pickup, dropoff: schema.inquiries.dropoff, date: schema.inquiries.pickupDate, time: schema.inquiries.pickupTime, trip: schema.inquiries.tripType,
    pax: schema.inquiries.adults, vehicle: schema.inquiries.vehiclePref, source: schema.inquiries.source, driver: schema.inquiries.driverName,
    quoted: quotedSql, paid: paidSql, driverCost: schema.inquiries.driverCost, priceSentAt: schema.inquiries.priceSentAt,
  }).from(schema.inquiries).innerJoin(schema.customers, eq(schema.customers.id, schema.inquiries.customerId))
    .where(isNull(schema.inquiries.deletedAt)).orderBy(desc(schema.inquiries.createdAt)).limit(5000);
  const head = ["Reference", "Status", "Received", "Customer", "Phone", "Email", "Pickup", "Destination", "Travel date", "Time", "Trip", "Passengers", "Vehicle", "Source", "Driver", "Quoted SAR", "Paid SAR", "Driver price SAR", "Our revenue SAR", "Price sent"];
  const body = rows.map((r) => [r.ref, r.status, r.created, r.name, r.phone, r.email, r.pickup, r.dropoff, r.date, r.time, r.trip, r.pax, r.vehicle, r.source, r.driver, r.quoted, Number(r.paid) || "", r.driverCost,
    r.driverCost === null ? "" : profitOf(clientPrice({ status: r.status, paid: Number(r.paid), quoted: r.quoted === null ? null : Number(r.quoted) }), Number(r.driverCost)), r.priceSentAt ?? ""].map(cell).join(","));
  return new NextResponse("﻿" + [head.join(","), ...body].join("\r\n"), {
    headers: { ...PRIVATE, "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="ridesaudi-bookings-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
