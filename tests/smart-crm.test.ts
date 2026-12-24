import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { areasIn, driverGroup, isCrossBorder, suggestDrivers } from "@/lib/places";
import { bucketMoney, clientPrice, driverCostInput, profitOf, rankMoney, splitPayment, sumMoney, type MoneyRow } from "@/lib/profit";
import { sorryFor, triage, type SorryFacts, type TriageLead } from "@/lib/lead-triage";
import { lateReplyEmail } from "@/server/email/crm-emails";
import { greetName, leadMessage, waLink } from "@/lib/messages";
import { sqlClient } from "@/server/db/client";
import { completeTrip, createManualBooking, customerCounts, listCustomers } from "@/server/services/bookings";
import { createQuotation, getInquiry, setInquiryStatus, setQuotationStatus } from "@/server/services/crm";
import { listInquiries } from "@/server/services/inquiry";
import { closeLeads, logContact, sendSorryEmail, smartInbox, undoPriceSent } from "@/server/services/leads";
import { moneyRides, moneyRows, setDriverCost } from "@/server/services/money";
import { listDrivers, saveDriverRecord } from "@/server/services/drivers";
import { cleanup } from "./helpers";

describe("driver for a route", () => {
  const drivers = [
    { id: "s", name: "Shiraz", areas: ["jeddah", "makkah", "madinah"], vehicleModel: null },
    { id: "a", name: "Ajmal", areas: ["cross_border", "uae", "riyadh"], vehicleModel: "GMC" },
    { id: "k", name: "Ahmed", areas: ["kuwait"], vehicleModel: null },
  ];
  const best = (pickup: string, dropoff: string, vehicle?: string) => suggestDrivers(drivers, { pickup, dropoff, vehicle }).map((m) => m.driver.id);
  it("matches the owner's own examples, in English and Arabic", () => {
    expect(best("Riyadh", "Dubai", "GMC Yukon")[0]).toBe("a");
    expect(best("الرياض", "دبي")[0]).toBe("a");
    expect(best("Riyadh", "Kuwait City")).toEqual(["k", "a"]);
    expect(best("Jeddah Airport T1", "Makkah hotel")).toEqual(["s"]);
    expect(best("Abha", "Jazan")).toEqual([]);
    expect(best("Jeddah", "Doha")).toEqual(["a"]);
  });
  it("reads places as whole words", () => {
    expect(areasIn("Duba port")).toEqual([]);
    expect(areasIn("المدينة المنورة")).toEqual(["madinah"]);
    expect(isCrossBorder("Dammam", "Manama")).toBe(true);
    expect([driverGroup([]), driverGroup(["jeddah"]), driverGroup(["riyadh", "kuwait"])]).toEqual(["unset", "saudi", "cross_border"]);
  });
});

describe("profit", () => {
  const row = (o: Partial<MoneyRow> = {}): MoneyRow => ({ day: "2026-12-09", amount: 3000, inquiryId: "1", status: "completed", ridePaid: 3000, quoted: 3000, driverCost: 2800, driverName: "Ajmal", pickup: "Riyadh", dropoff: "Dubai", ...o });
  it("3000 client, 2800 driver, 200 profit", () => {
    expect(splitPayment(row())).toEqual({ revenue: 3000, driver: 2800, profit: 200, unknown: 0 });
    expect(profitOf(3000, 2800)).toBe(200);
    expect(profitOf(3000, null)).toBeNull();
  });
  it("keeps rides without a driver price out of the profit", () => {
    expect(sumMoney([row(), row({ inquiryId: "2", driverCost: null, amount: 900 })])).toEqual({ revenue: 3900, driver: 2800, profit: 200, unknown: 900 });
  });
  it("shares the driver price between a deposit and the balance", () => {
    const deposit = row({ status: "booked", amount: 1000, ridePaid: 1000 });
    expect(splitPayment(deposit).profit).toBeCloseTo(66.67);
    expect(sumMoney([row({ amount: 1000 }), row({ amount: 2000 })])).toMatchObject({ driver: 2800, profit: 200 });
  });
  it("client price is the money received once completed, the quotation before", () => {
    expect(clientPrice({ status: "completed", paid: 2900, quoted: 3000 })).toBe(2900);
    expect(clientPrice({ status: "booked", paid: 500, quoted: 3000 })).toBe(3000);
    expect(clientPrice({ status: "new", paid: 0, quoted: null })).toBeNull();
  });
  it("groups by day, week and month without losing money", () => {
    for (const p of ["weeks", "months"] as const) expect(bucketMoney([row()], p, "2026-12-24").reduce((a, b) => a + b.revenue, 0)).toBe(3000);
    expect(bucketMoney([row()], "months", "2026-12-24").at(-1)).toMatchObject({ key: "2026-12", label: "Dec 26", profit: 200 });
    expect(bucketMoney([], "months", "2027-01-31").map((b) => b.key).slice(-2)).toEqual(["2026-12", "2027-01"]);
    expect(rankMoney([row(), row({ driverName: "Ahmed", driverCost: 2500, inquiryId: "2" })], (r) => r.driverName!).map((r) => [r.name, r.profit])).toEqual([["Ahmed", 500], ["Ajmal", 200]]);
  });
  it("driver price is optional but must be a number", () => {
    expect(["", "2800", "2800.50"].every((v) => driverCostInput.safeParse(v).success)).toBe(true);
    expect(["-1", "abc", "2,800"].some((v) => driverCostInput.safeParse(v).success)).toBe(false);
  });
});

describe("smart inbox rules", () => {
  const now = new Date("2026-12-24T09:00:00Z"), today = "2026-12-24";
  const ago = (d: number) => new Date(now.getTime() - d * 86_400_000);
  const lead = (o: Partial<TriageLead> = {}): TriageLead => ({ status: "new", pickup: "Riyadh", dropoff: "Dubai", pickupDate: "2026-12-26", tripType: "one_way", adults: 2, children: 0, serviceKey: null, followUpAt: null, phone: "+966500000001", email: null, createdAt: ago(0.2), priceSentAt: null, lastContactAt: null, contactCount: 0, earlierBookings: 0, ...o });
  const t = (o: Partial<TriageLead> = {}) => triage(lead(o), today, now)!;
  it("puts every lead in one clear place", () => {
    expect(t()).toMatchObject({ bucket: "price", heat: "hot" });
    expect(t({ priceSentAt: ago(0.2), lastContactAt: ago(0.2), contactCount: 1 }).bucket).toBe("waiting");
    expect(t({ priceSentAt: ago(2), lastContactAt: ago(2), contactCount: 1 }).bucket).toBe("follow");
    expect(t({ followUpAt: "2026-12-25" }).bucket).toBe("waiting");
    expect(t({ priceSentAt: ago(0.1), lastContactAt: ago(0.1), followUpAt: today }).bucket).toBe("follow");
    expect(t({ pickupDate: "2026-12-23" }).bucket).toBe("past_silent");
    expect(t({ pickupDate: "2026-12-23", priceSentAt: ago(4), lastContactAt: ago(4) }).bucket).toBe("past_price");
    expect(t({ pickupDate: today }).bucket).toBe("price");
  });
  it("ignores confirmed and closed bookings", () => {
    for (const status of ["booked", "driver_assigned", "completed", "lost", "cancelled"]) expect(triage(lead({ status }), today, now)).toBeNull();
  });
  it("only suggests closing when it is old or was asked and stayed silent", () => {
    expect(t({ pickupDate: "2026-12-20" }).canClose).toBe(false);
    expect(t({ pickupDate: "2026-12-01" }).canClose).toBe(true);
    expect(t({ pickupDate: "2026-12-20", lastContactAt: ago(3) }).canClose).toBe(true);
    expect(t({ pickupDate: "2026-12-20", lastContactAt: ago(1) }).canClose).toBe(false);
  });
  it("cools down far, silent leads", () => {
    expect(t({ pickup: "Jeddah", dropoff: "Makkah", pickupDate: "2027-02-20", createdAt: ago(10) }).heat).toBe("cold");
  });
});

describe("who gets the sorry message", () => {
  const f = (o: Partial<SorryFacts> = {}) => sorryFor({ bucket: "past_silent", source: "website", notes: null, contactCount: 0, status: "new", hadRide: false, hadPrice: false, upcoming: false, sorrySentAt: null, ...o }).state;
  it("only form customers we never answered, once", () => {
    expect(f()).toBe("ok");
    for (const o of [{ hadRide: true }, { hadPrice: true }, { upcoming: true }, { sorrySentAt: new Date() }, { bucket: "past_price" as const }, { bucket: "price" as const }]) expect(f(o)).toBe("no");
    for (const o of [{ source: "email" }, { contactCount: 1 }, { status: "contacted" }, { notes: "Sent from the route quote form. Ask on WhatsApp for anything not listed" }]) expect(f(o)).toBe("check");
  });
});

describe("messages", () => {
  const b = { reference: "RS-1", pickup: "Riyadh", dropoff: "Dubai", pickupDate: "2026-12-26", pickupTime: "10:00", tripType: "one_way", adults: 2, children: 0, largeBags: 1, smallBags: 0 };
  it("carry the price only when it was typed, in the customer's language", () => {
    expect(leadMessage("price", b, { name: "A" }, "900")).toContain("SAR 900");
    expect(leadMessage("price", b, { name: "A" })).not.toContain("SAR");
    expect(leadMessage("past_silent", { ...b, locale: "ar" }, { name: "A" })).toContain("تاريخ جديد");
  });
  it("says sorry for the late reply, with our WhatsApp number and a usable greeting", () => {
    const en = leadMessage("past_silent", { ...b, dropoff: "TBC" }, { name: "Quick quote (WhatsApp)" });
    expect(en).toMatch(/^Hello, this is RideSaudi\./);
    expect(en).toContain("+966 53 854 7672");
    expect(en).not.toMatch(/TBC|Quick quote/);
    expect(leadMessage("past_price", b, { name: "A" })).not.toMatch(/sorry/i);
    expect([greetName("مروة – عرض سعر فقط دون حجز: الإجمالي؟"), greetName("Al-Harbi Ali"), greetName("+966 50"), greetName("a@b.co")]).toEqual(["مروة", "Al-Harbi Ali", "", ""]);
    const mail = lateReplyEmail({ ...b, pickup: "<b>x", locale: "ar" }, "A");
    expect(mail.html).toContain('dir="rtl"');
    expect(mail.html).toContain("wa.me/966538547672");
    expect(mail.html).not.toContain("<b>x");
  });
  it("adds the Saudi code to local numbers", () => {
    expect(waLink("0538547672", "x")).toContain("wa.me/966538547672");
    expect(waLink("+971 50 123 4567", "x")).toContain("wa.me/971501234567");
  });
});

// Needs migration 0005; run with CRM_PRO_DB=1 against an isolated database.
describe.skipIf(!process.env.CRM_PRO_DB)("smart CRM in the database", () => {
  const TAG = "vitest-smart-" + Date.now();
  let actor: { id: string; email: string };
  const day = (n: number) => new Date(Date.now() + 3 * 3600_000 + n * 86400_000).toISOString().slice(0, 10);
  const make = (n: number, at: number) => createManualBooking({ name: `Smart ${n}`, phone: `+96650111000${n}`, email: `${TAG}-${n}@example.com`, pickup: "Riyadh", dropoff: "Dubai", pickupDate: day(at), pickupTime: "10:00", customerNotes: TAG }, actor);
  const q = { vehicle: "GMC", amount: "3000", currency: "SAR" as const, validUntil: "2099-05-01", paymentMethod: "cash" as const, inclusions: "", exclusions: "", notes: "" };
  const bucket = async (id: string) => (await smartInbox()).leads.find((l) => l.id === id)?.bucket;
  beforeAll(async () => { actor = (await sqlClient()`insert into admin_users (email, name, role, active) values (${TAG + "@admin.example.com"}, 'Vitest', 'staff', false) returning id, email`)[0] as typeof actor; });
  afterAll(async () => { await cleanup(TAG); await sqlClient()`delete from drivers where notes = ${TAG}`; await sqlClient()`delete from audit_logs where actor_id = ${actor.id}`; await sqlClient()`delete from admin_users where id = ${actor.id}`; });

  it("price sent on WhatsApp moves the lead on, and can be undone", async () => {
    const a = await make(1, 3);
    expect(await bucket(a.id)).toBe("price");
    await logContact(a.id, "hello", null, actor);
    expect(await bucket(a.id)).toBe("price");
    await logContact(a.id, "price", "900", actor);
    expect(await bucket(a.id)).toBe("waiting");
    expect((await getInquiry(a.id))!.inquiry).toMatchObject({ status: "quotation_sent", priceSentAmount: "900.00", contactCount: 2 });
    await undoPriceSent(a.id, actor);
    expect(await bucket(a.id)).toBe("price");
    await setInquiryStatus(a.id, "quotation_sent", actor);
    expect(await bucket(a.id)).not.toBe("price");
  });

  it("closes old leads together but never a confirmed booking", async () => {
    const old = await make(2, -5), won = await make(3, -5);
    expect(await bucket(old.id)).toBe("past_silent");
    expect((await listInquiries({ when: "past", q: "Smart" })).rows.map((r) => r.id)).toEqual(expect.arrayContaining([old.id, won.id]));
    await setQuotationStatus((await createQuotation(won.id, q, actor)).id, "accepted", actor);
    expect(await closeLeads([old.id, won.id], actor)).toBe(1);
    expect((await getInquiry(won.id))!.inquiry.status).toBe("booked");
    const groups = await Promise.all((["new", "old", "booked"] as const).map(async (group) => (await listCustomers({ q: TAG, group })).rows.map((r) => r.name)));
    expect(groups[1]).toEqual(["Smart 2"]);
    expect(groups[2]).toEqual(["Smart 3"]);
    expect((await listCustomers({ q: TAG, price: "given" })).rows.map((r) => r.name).sort()).toEqual(["Smart 1", "Smart 3"]);
    expect((await listCustomers({ q: TAG, price: "missing" })).rows.map((r) => r.name)).toEqual(["Smart 2"]);
    const n = await customerCounts();
    expect(n.given + n.missing).toBe(n.all);
    expect(n.new + n.old + n.booked).toBe(n.all);
  });

  it("driver price gives the profit on the ride, the driver and the totals", async () => {
    const r = await make(4, 2);
    const quote = await createQuotation(r.id, q, actor);
    await setQuotationStatus(quote.id, "accepted", actor);
    const driverId = await saveDriverRecord(null, { name: "Ajmal T", phone: null, vehicleModel: "GMC", vehiclePlate: null, notes: TAG, areas: ["uae"] }, actor);
    await sqlClient()`update inquiries set driver_id = ${driverId}, driver_name = 'Ajmal T' where id = ${r.id}`;
    const ride = async () => (await moneyRides()).find((x) => x.id === r.id);
    expect(await ride()).toMatchObject({ client: 3000, driver: null, profit: null });
    await setDriverCost(r.id, "2800", actor);
    expect(await ride()).toMatchObject({ client: 3000, driver: 2800, profit: 200 });
    await completeTrip(r.id, { amount: "3000", currency: "SAR", method: "cash", paidAt: new Date(), note: null, quotationId: quote.id }, actor);
    expect(sumMoney((await moneyRows()).filter((x) => x.inquiryId === r.id))).toEqual({ revenue: 3000, driver: 2800, profit: 200, unknown: 0 });
    expect((await listDrivers()).find((d) => d.id === driverId)).toMatchObject({ areas: ["uae"], completed: 1 });
    await setDriverCost(r.id, null, actor);
    expect(await ride()).toMatchObject({ driver: null, profit: null });
  });

  it("offers the sorry message once per customer and never after a price", async () => {
    const sorry = async (id: string) => (await smartInbox()).leads.find((l) => l.id === id)?.sorry.state;
    const a = await make(7, -3), twin = await make(7, -4), priced = await make(8, -3), other = await make(8, -5);
    await sqlClient()`update inquiries set source = 'website' where id in ${sqlClient()([a.id, twin.id, priced.id, other.id])}`;
    expect([await sorry(a.id), await sorry(twin.id), await sorry(priced.id)]).toEqual(["ok", "ok", "ok"]);
    await logContact(priced.id, "price", null, actor);
    expect([await sorry(priced.id), await sorry(other.id)]).toEqual(["no", "no"]);
    expect(await sendSorryEmail(priced.id, true, actor)).toMatchObject({ status: "skipped" });
    await logContact(a.id, "past_silent", null, actor);
    expect([await sorry(a.id), await sorry(twin.id)]).toEqual(["no", "no"]);
    await sqlClient()`update inquiries set deleted_at = now() where id in ${sqlClient()([a.id, twin.id, priced.id, other.id])}`;
  });
});
