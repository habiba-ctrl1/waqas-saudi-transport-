import { afterAll, describe, expect, it } from "vitest";
import { sqlClient } from "@/server/db/client";
import { POST } from "@/app/api/enquiry/route";

const TAG = "vitest-booking-" + Date.now();
let ipN = 0;
const URL_ = "https://www.ridesaudi.com/api/enquiry/";
const call = (body: Record<string, unknown>) =>
  POST(new Request(URL_, {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.7.${Date.now() % 250}.${++ipN}` },
    body: JSON.stringify(body),
  }));
const valid = (extra: Record<string, unknown> = {}) => ({
  booking: true, pickup: "Jeddah Airport (JED) " + TAG, dropoff: "Makkah hotel", date: "2030-03-03", returnDate: "",
  passengers: 4, luggage: 3, vehicle: "staria", tripType: "one_way", name: "Booking Test", phone: "055 000 0001",
  hours: "", service: "airport", locale: "en", source: "/en/", website: "", startedAt: Date.now() - 20_000,
  attribution: { utm_source: "test" }, ...extra,
});

afterAll(async () => {
  const s = sqlClient();
  const like = `%${TAG}%`;
  await s`delete from email_logs where related_id in (select id from inquiries where pickup like ${like})`;
  await s`delete from audit_logs where entity_id in (select id::text from inquiries where pickup like ${like})`;
  await s`delete from inquiry_activities where inquiry_id in (select id from inquiries where pickup like ${like})`;
  await s`delete from inquiry_messages where inquiry_id in (select id from inquiries where pickup like ${like})`;
  await s`delete from inquiries where pickup like ${like}`;
  await s`delete from customers where name = 'Booking Test' and phone like '+96655000000%' and not exists (select 1 from inquiries i where i.customer_id = customers.id)`;
  await s`update counters set value = coalesce((select max(substr(reference, 9)::int) from inquiries where reference like 'RS-' || substr(counters.name, 9) || '-%'), 0) where name like 'inquiry-%'`;
  await s`delete from rate_limits where key like 'enq-%' and expires_at < now() + interval '2 hours'`;
});

describe("POST /api/enquiry (booking form)", () => {
  it("stores every field in its own column and echoes the saved values + WhatsApp text", async () => {
    const res = await call(valid({ tripType: "round_trip", returnDate: "2030-03-07" }));
    expect(res.status).toBe(200);
    const j = await res.json();
    expect(j.reference).toMatch(/^RS-\d{4}-\d{4}$/);
    expect(j.complete).toBe(true);
    expect(j.saved).toMatchObject({ passengers: 4, luggage: 3, vehicle: "staria", tripType: "round_trip", returnDate: "2030-03-07", phone: "+966550000001" });
    expect(j.whatsapp).toContain("Hello RideSaudi.com! I'd like to request a quote for a private transfer.");
    expect(j.whatsapp).toContain("• Return Date: Thu, 7 Mar 2030");
    const [row] = await sqlClient()`select service_key, pickup, dropoff, pickup_date, pickup_time, trip_type, return_date, return_time, adults, large_bags, vehicle_pref, c.phone, i.locale, special_requirements from inquiries i join customers c on c.id = i.customer_id where reference = ${j.reference}`;
    expect(row).toMatchObject({
      service_key: "airport", dropoff: "Makkah hotel", pickup_time: "TBC", trip_type: "round_trip", return_time: null,
      adults: 4, large_bags: 3, vehicle_pref: "Hyundai Staria", phone: "+966550000001", locale: "en",
    });
    expect(String(row.pickup_date).slice(0, 10) === "2030-03-03" || new Date(row.pickup_date).toISOString().startsWith("2030-03-0")).toBe(true);
    expect(row.special_requirements).toContain("complete details");
    expect(row.special_requirements).toContain("pickup time");
  });
  it("stores Arabic bookings with the Arabic WhatsApp text", async () => {
    const res = await call(valid({ locale: "ar", pickup: "مطار جدة " + TAG, dropoff: "مكة المكرمة", vehicle: "not_sure", phone: "٠٥٥٠٠٠٠٠٠٢" }));
    expect(res.status).toBe(200);
    const j = await res.json();
    expect(j.whatsapp).toContain("مرحباً RideSaudi.com");
    expect(j.whatsapp).toContain("• الوجهة: مكة المكرمة");
    const [row] = await sqlClient()`select pickup, vehicle_pref, c.phone, i.locale from inquiries i join customers c on c.id = i.customer_id where reference = ${j.reference}`;
    expect(row).toMatchObject({ pickup: "مطار جدة " + TAG, vehicle_pref: null, phone: "+966550000002", locale: "ar" });
  });
  it("double submit returns the same reference, not a second row", async () => {
    const body = valid({ pickup: "Dup " + TAG, phone: "0550000003" });
    const a = await (await call(body)).json();
    const b = await (await call(body)).json();
    expect(b.duplicate).toBe(true);
    expect(b.reference).toBe(a.reference);
  });
  it("validates on the server too (422 with field codes)", async () => {
    const res = await call(valid({ date: "2020-01-01", phone: "123", passengers: 0, vehicle: "bus", tripType: "round_trip", returnDate: "" }));
    expect(res.status).toBe(422);
    expect((await res.json()).fields).toMatchObject({ date: "pastDate", phone: "phone", passengers: "range", vehicle: "required", returnDate: "required" });
    const r2 = await call(valid({ tripType: "round_trip", returnDate: "2030-03-01" }));
    expect((await r2.json()).fields).toMatchObject({ returnDate: "returnBefore" });
  });
  it("rejects honeypot and too-fast submissions (400)", async () => {
    expect((await call(valid({ website: "http://spam" }))).status).toBe(400);
    expect((await call(valid({ startedAt: Date.now() }))).status).toBe(400);
  });
});
