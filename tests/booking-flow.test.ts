import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import { parseBooking } from "@/lib/booking-parser";
import { dueReminder, pickupMoment, rideLegs, timeLeft } from "@/lib/reminders";
import { bookingRef, prettyTime } from "@/lib/messages";
import { rideReminderEmail, driverDetailsEmail } from "@/server/email/ride-emails";
import { receiptEmail } from "@/server/email/crm-emails";
import { renderQuotationPdf } from "@/server/pdf/quotation";
import { renderReceiptPdf } from "@/server/pdf/receipt";
import { sqlClient } from "@/server/db/client";
import { createManualBooking, completeTrip, findOpenBooking, getReceipt, saveDriver, deleteBookingPermanently } from "@/server/services/bookings";
import { createQuotation, getInquiry, getQuotation, markQuotationSent, setQuotationStatus, updateDraftQuotation, type QuotationBundle } from "@/server/services/crm";
import { listDrivers, saveDriverRecord } from "@/server/services/drivers";
import { cronAuthorised, runRideReminders, upcomingRides } from "@/server/services/reminders";
import { cleanup } from "./helpers";

const TODAY = "2026-12-24";

describe("paste a chat", () => {
  it("reads the team's own booking summary with bullets", () => {
    const p = parseBooking("New Booking – RideSaudi\n\n• Customer: Sample Person\n• Customer Contact: 0500000001\n• Pickup: Dammam Airport\n• Drop-off: Riyadh\n• Date: 26 December 2026\n• Pickup Time: Around 1:00 AM\n• Passengers: 1\n• Luggage: 1\n• Vehicle: Ford Taurus\n• Fare: 800 SAR\n• Trip: One Way", TODAY);
    expect(p).toMatchObject({ name: "Sample Person", phone: "+966 50 000 0001", pickup: "Dammam Airport", dropoff: "Riyadh", date: "2026-12-26", time: "01:00", adults: 1, bags: 1, vehicle: "Ford Taurus", price: "800", tripType: "one_way" });
  });
  it("reads name, mobile, email, date line and a lower-case route", () => {
    const p = parseBooking("Name: Sample Person \nMobile: 0500000002\nEmail: sample@example.com\nDate : 26th December 2026 at 6:00 pm\nriyadh to dammam 650 SAR", TODAY);
    expect(p).toMatchObject({ name: "Sample Person", phone: "+966 50 000 0002", email: "sample@example.com", pickup: "Riyadh", dropoff: "Dammam", date: "2026-12-26", time: "18:00", price: "650" });
  });
  it("reads Roman Urdu", () => {
    expect(parseBooking("riyadh se jeddah kal shaam 6 baje, 3 passengers, fare 1200", TODAY)).toMatchObject({ pickup: "Riyadh", dropoff: "Jeddah", date: "2026-12-25", time: "18:00", adults: 3, price: "1200" });
  });
});

describe("reminder timing", () => {
  const at = pickupMoment("2026-12-26", "18:00")!.at;
  const before = (h: number) => new Date(at.getTime() - h * 3600_000);
  it("uses Saudi time and falls back when the time is not set", () => {
    expect(at.toISOString()).toBe("2026-12-26T15:00:00.000Z");
    expect(pickupMoment("2026-12-26", "TBC")).toMatchObject({ timeKnown: false });
    expect(pickupMoment("soon", "18:00")).toBeNull();
  });
  it("picks one reminder per window and stops at the pickup", () => {
    expect([49, 48, 30, 24, 10, 3, 1, 0, -2].map((h) => dueReminder(at, before(h), 3))).toEqual([null, "two_days", "two_days", "one_day", "one_day", "hours", "hours", null, null]);
    expect(timeLeft(at, before(27))).toBe("in 1 day 3 h");
  });
  it("covers the return ride", () => {
    expect(rideLegs({ pickupDate: "2026-12-26", pickupTime: "18:00", tripType: "round_trip", returnDate: "2026-12-29", returnTime: "10:00" }).map((l) => l.leg)).toEqual(["outbound", "return"]);
  });
});

const inquiry = { id: "00000000-0000-0000-0000-000000000001", reference: "RS-2612-9999", pickup: "Dammam Airport", dropoff: "Riyadh", pickupDate: "2026-12-26", pickupTime: "01:00", tripType: "one_way", returnDate: null, returnTime: null, adults: 1, children: 0, infants: 0, largeBags: 1, smallBags: 0, flightNo: null, vehiclePref: "Ford Taurus", vehicleModel: null, vehiclePlate: null, driverName: null, driverPhone: null, locale: "en" };
const customer = { name: "<b>Sample</b>", email: "sample@example.com", phone: "+966500000001" };

describe("emails and PDFs", () => {
  it("team reminder warns when there is no driver and escapes customer text", () => {
    const leg = rideLegs(inquiry)[0];
    const m = rideReminderEmail({ inquiry: inquiry as never, customer: customer as never, leg, kind: "hours", now: new Date(leg.at.getTime() - 3 * 3600_000) });
    expect(m.subject).toContain("[NO DRIVER]");
    expect(m.html).not.toContain("<b>Sample</b>");
    expect(m.text).toContain("1:00 AM");
  });
  it("driver email and receipt carry the booking number; the review button needs a link", () => {
    expect(driverDetailsEmail({ ...inquiry, driverName: "Ali" } as never, customer, "RS-BK-0003").text).toContain("RS-BK-0003");
    const base = { name: "A", receiptRef: "RC-1", bookingRef: "RS-BK-0003", pickup: "A", dropoff: "B", amount: "SAR 1", method: "Cash" };
    expect(receiptEmail({ ...base, reviewUrl: "https://www.trustpilot.com/evaluate/x" }).html).toContain("https://www.trustpilot.com/evaluate/x");
    expect(receiptEmail(base).html).not.toContain("review");
    expect(bookingRef("RS-BK-0003-R2", "x")).toBe("RS-BK-0003");
    expect([prettyTime("00:05"), prettyTime("12:00"), prettyTime("TBC")]).toEqual(["12:05 AM", "12:00 PM", "To be confirmed"]);
  });
  it("renders every document", async () => {
    const now = new Date("2026-12-24T10:00:00Z");
    const quote = { reference: "RS-BK-0003", vehicle: "Ford Taurus", amount: "800.00", currency: "SAR", inclusions: null, exclusions: null, notes: null, validUntil: "2026-12-26", paymentMethod: "cash", createdAt: now, sentAt: null };
    const c = { name: "Sample Customer", email: "sample@example.com", phone: "+966500000001" };
    const docs: [string, Buffer][] = [
      ["confirmation", await renderQuotationPdf({ quote: { ...quote, status: "accepted" }, inquiry, customer: c } as unknown as QuotationBundle, now)],
      ["quotation-long", await renderQuotationPdf({ quote: { ...quote, status: "draft", inclusions: "Fuel\nTolls", exclusions: "Border fees", notes: "Driver waits at arrivals." }, inquiry: { ...inquiry, tripType: "round_trip", returnDate: "2026-12-29", returnTime: "10:00", pickup: "شارع الملك فهد، حي العليا، الرياض", dropoff: "Hilton Garden Inn, King Abdullah Road, Al Khobar", flightNo: "SV1020", children: 2 }, customer: { ...c, name: "محمد العتيبي" } } as unknown as QuotationBundle, now)],
      ["receipt", await renderReceiptPdf({ receipt: { reference: "RC-2612-0001", amount: "800", currency: "SAR", method: "cash", paidAt: now, quotationRef: "RS-BK-0003" }, inquiry, customer: c, vehicle: "Ford Taurus" })],
    ];
    for (const [name, buf] of docs) {
      expect(buf.subarray(0, 5).toString()).toBe("%PDF-");
      if (process.env.PDF_OUT) { mkdirSync(process.env.PDF_OUT, { recursive: true }); writeFileSync(`${process.env.PDF_OUT}/${name}.pdf`, buf); }
    }
  });
});

// Needs migration 0004; run with CRM_PRO_DB=1 against an isolated database.
describe.skipIf(!process.env.CRM_PRO_DB)("booking flow in the database", () => {
  const TAG = "vitest-flow-" + Date.now();
  let actor: { id: string; email: string };
  const day = (n: number) => new Date(Date.now() + 3 * 3600_000 + n * 86400_000).toISOString();
  const make = (n: number, over = {}) => createManualBooking({ name: "Flow Test", phone: `+966 50 00${n} 0000`, email: `${TAG}-${n}@example.com`, pickup: `P${n} ${TAG}`, dropoff: "Dubai", pickupDate: day(1).slice(0, 10), pickupTime: day(1).slice(11, 16), customerNotes: TAG, ...over }, actor);
  const q = { vehicle: "SUV", amount: "3000", currency: "SAR" as const, validUntil: "2099-05-01", paymentMethod: "cash" as const, inclusions: "", exclusions: "", notes: "" };
  beforeAll(async () => { actor = (await sqlClient()`insert into admin_users (email, name, role, active) values (${TAG + "@admin.example.com"}, 'Vitest', 'staff', false) returning id, email`)[0] as typeof actor; });
  afterAll(async () => { await cleanup(TAG); await sqlClient()`delete from drivers where notes = ${TAG}`; await sqlClient()`delete from admin_users where id = ${actor.id}`; });

  it("numbers bookings in one sequence, also when two are created at once, and keeps the number on revisions", async () => {
    const [a, b] = await Promise.all([make(1), make(2)]);
    const [qa, qb] = await Promise.all([createQuotation(a.id, q, actor), createQuotation(b.id, q, actor)]);
    const n = [qa, qb].map((x) => Number(/^RS-BK-(\d{4})$/.exec(x.reference)![1])).sort((x, y) => x - y);
    expect(n[1]).toBe(n[0] + 1);
    expect((await createQuotation(a.id, q, actor)).reference).toBe(`${qa.reference}-R2`);
    expect((await createQuotation(a.id, q, actor)).reference).toBe(`${qa.reference}-R3`);
  });

  it("corrects a draft, confirms, keeps it confirmed after emailing, assigns a driver, completes", async () => {
    const r = await make(3);
    expect((await findOpenBooking({ phone: "0500030000", pickupDate: day(1).slice(0, 10) }))?.id).toBe(r.id);
    const quote = await createQuotation(r.id, q, actor);
    await updateDraftQuotation(quote.id, { ...q, amount: "2800" }, actor);
    await setQuotationStatus(quote.id, "accepted", actor);
    await markQuotationSent(quote.id, "x@example.com", actor);
    expect((await getQuotation(quote.id))!.quote).toMatchObject({ status: "accepted", amount: "2800.00" });
    await expect(updateDraftQuotation(quote.id, q, actor)).rejects.toThrow("not_editable");
    const driverId = await saveDriverRecord(null, { name: "Ali", phone: "+966500000009", vehicleModel: "GMC", vehiclePlate: null, notes: TAG }, actor);
    await saveDriver(r.id, { driverId, driverName: "Ali", driverPhone: null, vehicleModel: null, vehiclePlate: null }, actor);
    expect((await getInquiry(r.id))!.inquiry.status).toBe("driver_assigned");
    expect((await listDrivers()).find((d) => d.id === driverId)).toMatchObject({ upcoming: 1, completed: 0 });
    const rc = await completeTrip(r.id, { amount: "2800", currency: "SAR", method: "cash", paidAt: new Date(), note: null, quotationId: quote.id }, actor);
    expect((await getReceipt(rc.id))!.quotationRef).toBe(quote.reference);
    expect((await getInquiry(r.id))!.inquiry.status).toBe("completed");
  });

  it("sends each reminder once, retries failures, and skips unconfirmed rides", async () => {
    const r = await make(4), open = await make(5);
    const quote = await createQuotation(r.id, q, actor);
    await setQuotationStatus(quote.id, "accepted", actor);
    expect((await upcomingRides()).some((x) => x.inquiry.id === r.id)).toBe(true);
    process.env.ADMIN_NOTIFY_EMAIL = "team@example.com";
    const calls: string[] = [];
    let ok = false;
    const send = async (p: { inquiry: { id: string }; kind: string }) => { calls.push(p.inquiry.id + p.kind); return ok ? { status: "accepted" as const, logId: "" } : { status: "failed" as const, logId: "", error: "down" }; };
    const mine = () => calls.filter((c) => c.startsWith(r.id));
    await Promise.all([runRideReminders(new Date(), send), runRideReminders(new Date(), send)]);
    expect(mine()).toEqual([r.id + "one_day"]);
    await runRideReminders(new Date(), send);
    expect(mine()).toHaveLength(1);
    await sqlClient()`update ride_reminders set updated_at = now() - interval '10 minutes' where inquiry_id = ${r.id}`;
    await sqlClient()`update ride_reminders set attempts = 3 where inquiry_id = ${r.id}`;
    await runRideReminders(new Date(), send);
    expect(mine()).toHaveLength(1);
    await sqlClient()`update ride_reminders set attempts = 1 where inquiry_id = ${r.id}`;
    ok = true;
    await runRideReminders(new Date(), send);
    await sqlClient()`update ride_reminders set updated_at = now() - interval '1 hour' where inquiry_id = ${r.id}`;
    await runRideReminders(new Date(), send);
    expect(mine()).toHaveLength(2);
    expect((await getInquiry(r.id))!.reminders[0]).toMatchObject({ status: "sent", attempts: 2 });
    expect(calls.some((c) => c.startsWith(open.id))).toBe(false);
    await deleteBookingPermanently(r.id, actor);
  });

  it("the scheduler endpoint needs the stored token", async () => {
    await sqlClient()`insert into system_settings (key, value) values ('cron', ${JSON.stringify({ token: "t".repeat(40) })}::text::jsonb) on conflict (key) do update set value = excluded.value`;
    expect(await cronAuthorised(`Bearer ${"t".repeat(40)}`)).toBe(true);
    expect(await cronAuthorised(`Bearer ${"x".repeat(40)}`)).toBe(false);
    expect(await cronAuthorised(null)).toBe(false);
    await sqlClient()`delete from system_settings where key = 'cron'`;
  });
});
