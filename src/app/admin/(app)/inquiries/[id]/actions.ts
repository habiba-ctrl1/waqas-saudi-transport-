"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { addNote, createQuotation, getInquiry, getQuotation, logReviewRequest, markQuotationSent, setCustomerEmail, setInquiryStatus, setQuotationStatus, updateDraftQuotation } from "@/server/services/crm";
import { archiveBooking, completeTrip, deleteBookingPermanently, getReceipt, logDriverEmail, logThankYou, markReceiptSent, saveDriver, setFollowUp, updateBooking, voidReceipt } from "@/server/services/bookings";
import { sendQuotationEmail } from "@/server/email/quotation-email";
import { sendReceiptEmail, sendThankYouEmail } from "@/server/email/crm-emails";
import { sendDriverDetailsEmail } from "@/server/email/ride-emails";
import { saveDriverRecord } from "@/server/services/drivers";
import { setDriverCost } from "@/server/services/money";
import { driverCostInput } from "@/lib/profit";
import { bookingRef } from "@/lib/messages";
import type { SendOutcome } from "@/server/email/send";
import { checkValidity, crmPickupTime, INQUIRY_STATUSES, PAYMENT_KEYS, quotationInput } from "@/lib/quotation";
import { marginFor, RATE_CARD_VERSION, suggestForInquiry } from "@/server/pricing/rate-card";

/**
 * Every action authorises on its own (server actions are public POST endpoints): requireAdmin() verifies the Supabase
 * session with the Auth server AND an active admin_users row. Customer data never leaves the server except in the
 * emails the admin chooses to send.
 */
export type ActionState = { ok?: string; error?: string; fields?: Record<string, string>; at?: number };

const uuid = z.string().uuid();
const path = (id: string) => `/admin/inquiries/${id}/`;
const done = (ok: string): ActionState => ({ ok, at: Date.now() });
const fail = (error: string, fields?: Record<string, string>): ActionState => ({ error, fields, at: Date.now() });
const text = (form: FormData, k: string) => String(form.get(k) ?? "").trim();
const opt = (form: FormData, k: string) => text(form, k) || null;

/** One plain sentence for what happened to an email, so staff never wonder whether it went out. */
function mailResult(what: string, to: string | null, r: SendOutcome | null): string {
  if (!r) return "";
  if (r.status === "accepted") return `${what} sent to ${to}.`;
  if (r.status === "duplicate") return `${what}: already sent.`;
  if (r.status === "skipped") return `${what} not sent (${r.reason}).`;
  return `${what} FAILED (${r.error}).`;
}

export async function changeStatus(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  const status = z.enum(INQUIRY_STATUSES).safeParse(form.get("status"));
  if (!id.success || !status.success) return fail("Choose a valid status.");
  // "Completed" set here would skip the payment, so no receipt and no review link would ever go out (same rule as the board).
  if (status.data === "completed") {
    const d = await getInquiry(id.data);
    if (d && !d.receipts.some((r) => !r.voidedAt)) return fail('Use "Mark completed & send receipt" in Payment & receipt: it completes the trip and emails the receipt with your review link.');
  }
  try {
    await setInquiryStatus(id.data, status.data, me);
  } catch {
    return fail("Could not update the status.");
  }
  revalidatePath(path(id.data));
  return done("Status updated.");
}

export async function requestReview(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown inquiry.");
  try {
    await logReviewRequest(id.data, me);
  } catch {
    return fail("WhatsApp opened, but the request could not be logged.");
  }
  revalidatePath(path(id.data));
  return done("Logged. Send the message in the WhatsApp tab that opened.");
}

export async function saveNote(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  const body = z.string().trim().min(1).max(4000).safeParse(form.get("body"));
  if (!id.success || !body.success) return fail("Write a note first (max 4000 characters).");
  await addNote(id.data, body.data, me);
  revalidatePath(path(id.data));
  return done("Note saved.");
}

export async function saveQuotation(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown inquiry.");
  const parsed = quotationInput.safeParse(Object.fromEntries(["vehicle", "amount", "currency", "validUntil", "paymentMethod", "inclusions", "exclusions", "notes"].map((k) => [k, form.get(k) ?? undefined])));
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0])] ??= i.message;
    return fail("Please fix the highlighted fields.", fields);
  }
  const late = checkValidity(parsed.data.validUntil);
  if (late) return fail(late, { validUntil: late });
  try {
    // Rate-card routes: keep vendor cost and margin on the internal activity log (never on the quotation or PDF).
    const inq = await getInquiry(id.data);
    const rate = inq ? suggestForInquiry(inq.inquiry) : null;
    const m = rate ? marginFor(Number(parsed.data.amount), rate) : null;
    const pricing = rate && m ? { rateId: rate.rate.id, rateVersion: RATE_CARD_VERSION, tripType: rate.tripType, vendorCostSar: rate.vendorCostSar, suggestedSar: rate.sellingSar, quotedSar: Number(parsed.data.amount), marginSar: m.marginSar } : undefined;
    const confirmed = form.get("confirmed") === "1";
    const draft = uuid.safeParse(form.get("quotationId"));
    if (draft.success) {
      const b = await getQuotation(draft.data);
      if (!b || b.inquiry.id !== id.data) return fail("Unknown quotation.");
      const q = await updateDraftQuotation(draft.data, parsed.data, me);
      revalidatePath(path(id.data));
      return done(`${q.reference} corrected. Check the PDF again, then send it.`);
    }
    const q = await createQuotation(id.data, parsed.data, me, pricing);
    if (confirmed) await setQuotationStatus(q.id, "accepted", me);
    revalidatePath(path(id.data));
    if (m?.belowCost) return done(`Quotation ${q.reference} created, but the amount is BELOW the vendor cost (${pricing!.vendorCostSar} SAR). Check before sending.`);
    return done(`${confirmed ? "Booking confirmation" : "Quotation"} ${q.reference} created. Check the PDF, then press "Send to customer email".`);
  } catch (e) {
    if (e instanceof Error && e.message === "not_editable") return fail("This one was already sent. Create a revised quotation instead.");
    return fail("Could not save the quotation.");
  }
}

/** An email typed next to a send button for a customer who had none. Returns an error sentence, or null when all is fine. */
async function saveTypedEmail(c: { id: string; email: string | null }, inquiryId: string, form: FormData, me: Parameters<typeof setCustomerEmail>[3]): Promise<string | null> {
  if (c.email || !text(form, "email")) return null;
  const typed = z.string().trim().email().max(200).safeParse(form.get("email"));
  if (!typed.success) return "Enter a valid email address.";
  try {
    await setCustomerEmail(c.id, inquiryId, typed.data, me);
    return null;
  } catch {
    return "Another customer already uses that email. Check it, or correct the booking details.";
  }
}

export async function emailQuotation(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const qid = uuid.safeParse(form.get("quotationId"));
  const attempt = z.string().regex(/^[a-z0-9-]{6,40}$/i).safeParse(form.get("attempt"));
  if (!qid.success || !attempt.success) return fail("Unknown quotation.");
  let b = await getQuotation(qid.data);
  if (!b) return fail("Unknown quotation.");
  const emailError = await saveTypedEmail(b.customer, b.inquiry.id, form, me);
  if (emailError) return fail(emailError);
  if (!b.customer.email) b = (await getQuotation(qid.data))!;
  if (!b.customer.email) return fail("Type the customer's email first, or send the PDF on WhatsApp.");
  if (b.quote.status === "cancelled") return fail("This quotation is cancelled.");
  const r = await sendQuotationEmail(b, { attemptKey: attempt.data });
  revalidatePath(path(b.inquiry.id));
  if (r.status === "accepted") {
    await markQuotationSent(b.quote.id, b.customer.email, me);
    revalidatePath(path(b.inquiry.id));
    return done(`Sent to ${b.customer.email}. (Accepted by the mail server; delivery itself is not confirmed.)`);
  }
  if (r.status === "duplicate") return fail("This send was already processed. Reload the page.");
  if (r.status === "skipped") return fail(`Not sent: ${r.reason}.`);
  return fail(`Sending failed: ${r.error}`);
}

export async function changeQuotationStatus(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const qid = uuid.safeParse(form.get("quotationId"));
  const st = z.enum(["accepted", "declined", "cancelled"]).safeParse(form.get("status"));
  if (!qid.success || !st.success) return fail("Invalid request.");
  const b = await getQuotation(qid.data);
  if (!b) return fail("Unknown quotation.");
  await setQuotationStatus(qid.data, st.data, me);
  revalidatePath(path(b.inquiry.id));
  return done(st.data === "accepted" ? "Quotation accepted. Email the booking confirmation to the customer below." : `Quotation marked ${st.data}.`);
}

/* ------------------------------------------------------------------ CRM Pro ------------------------------------------------------------------ */

const ymd = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const hm = z.string().regex(/^\d{2}:\d{2}$/);
const count = (max: number) => z.coerce.number().int().min(0).max(max);
const email = z.string().trim().email().max(200);

const editSchema = z.object({
  name: z.string().trim().min(2, "Enter the name").max(120),
  email: email.or(z.literal("")),
  phone: z.string().trim().max(40),
  pickup: z.string().trim().min(2, "Enter the pickup").max(200),
  dropoff: z.string().trim().min(2, "Enter the destination").max(200),
  pickupDate: ymd,
  pickupTime: crmPickupTime,
  tripType: z.enum(["one_way", "round_trip"]),
  returnDate: ymd.or(z.literal("")),
  returnTime: hm.or(z.literal("")),
  adults: count(60).refine((n) => n >= 1, "At least 1 passenger"),
  children: count(60),
  largeBags: count(60),
  smallBags: count(60),
  vehiclePref: z.string().trim().max(120),
  flightNo: z.string().trim().max(30),
  customerNotes: z.string().trim().max(2000),
});

export async function editBooking(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown booking.");
  const p = editSchema.safeParse(Object.fromEntries([...editSchema.keyof().options].map((k) => [k, form.get(k) ?? ""])));
  if (!p.success) {
    const fields: Record<string, string> = {};
    for (const i of p.error.issues) fields[String(i.path[0])] ??= i.message;
    return fail("Please fix the highlighted fields.", fields);
  }
  const d = p.data;
  if (!d.email && !d.phone) return fail("Add a phone or an email so you can reach the customer.", { phone: "Phone or email needed" });
  if (d.tripType === "round_trip" && (!d.returnDate || d.returnDate < d.pickupDate)) return fail("Choose a return date on or after the pickup date.", { returnDate: "Return date needed" });
  try {
    await updateBooking(id.data, {
      name: d.name, email: d.email || null, phone: d.phone || null, pickup: d.pickup, dropoff: d.dropoff, pickupDate: d.pickupDate, pickupTime: d.pickupTime,
      tripType: d.tripType, returnDate: d.returnDate || null, returnTime: d.returnTime || null, adults: d.adults, children: d.children, largeBags: d.largeBags, smallBags: d.smallBags,
      vehiclePref: d.vehiclePref || null, flightNo: d.flightNo || null, customerNotes: d.customerNotes || null,
    }, me);
  } catch (e) {
    return fail(/customers_email_uq|duplicate/i.test(String(e)) ? "Another customer already uses that email." : "Could not save the changes.");
  }
  revalidatePath(path(id.data));
  return done("Booking updated.");
}

export async function saveFollowUp(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  const date = ymd.or(z.literal("")).safeParse(form.get("clear") === "1" ? "" : (form.get("date") ?? ""));
  if (!id.success || !date.success) return fail("Choose a valid date.");
  await setFollowUp(id.data, date.data || null, me);
  revalidatePath(path(id.data));
  return done(date.data ? `Reminder set for ${date.data}.` : "Reminder cleared.");
}

export async function saveDriverInfo(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown booking.");
  const cut = (k: string, n: number) => opt(form, k)?.slice(0, n) ?? null;
  const d = { driverName: cut("driverName", 120), driverPhone: cut("driverPhone", 40), vehicleModel: cut("vehicleModel", 120), vehiclePlate: cut("vehiclePlate", 30) };
  if (!d.driverName && (d.driverPhone || form.get("emailCustomer") === "1")) return fail("Enter the driver's name.");
  const picked = uuid.safeParse(form.get("driverId"));
  let mail = "";
  try {
    let driverId = d.driverName && picked.success ? picked.data : null;
    if (d.driverName && !driverId && form.get("saveToList") === "1") driverId = await saveDriverRecord(null, { name: d.driverName, phone: d.driverPhone, vehicleModel: d.vehicleModel, vehiclePlate: d.vehiclePlate, notes: null }, me);
    await saveDriver(id.data, { ...d, driverId }, me);
    if (form.get("emailCustomer") === "1") {
      const b = await getInquiry(id.data);
      if (b) {
        const ref = bookingRef(b.quotes.find((q) => q.status === "accepted")?.reference ?? b.quotes[0]?.reference, b.inquiry.reference);
        const r = await sendDriverDetailsEmail(b.inquiry, b.customer, ref, String(Date.now()));
        if (r.status === "accepted" && b.customer.email) await logDriverEmail(id.data, b.customer.email, me);
        mail = ` ${mailResult("Driver details email", b.customer.email, r)}`;
      }
    }
  } catch {
    return fail("Could not save the driver.");
  }
  revalidatePath(path(id.data));
  const text = `${d.driverName ? `${d.driverName} assigned.` : "Driver removed."}${mail}`;
  return /FAILED|not sent/.test(mail) ? fail(text) : done(text);
}

const payment = z.object({
  amount: z.string().trim().regex(/^\d{1,9}(\.\d{1,2})?$/, "Enter an amount like 3000").refine((v) => Number(v) > 0, "Amount must be more than 0"),
  method: z.enum(PAYMENT_KEYS),
  paidOn: ymd,
  note: z.string().trim().max(500),
});

/** Records the payment, issues the PAID receipt, marks the trip completed, and (optionally) emails receipt + thank-you. */
export async function completeBooking(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown booking.");
  const p = payment.safeParse({ amount: form.get("amount"), method: form.get("method"), paidOn: form.get("paidOn"), note: form.get("note") ?? "" });
  if (!p.success) {
    const fields: Record<string, string> = {};
    for (const i of p.error.issues) fields[String(i.path[0])] ??= i.message;
    return fail("Please fix the highlighted fields.", fields);
  }
  const cost = driverCostInput.safeParse(form.get("driverCost") ?? "");
  if (!cost.success) return fail("Please fix the highlighted fields.", { driverCost: cost.error.issues[0].message });
  const qid = uuid.safeParse(form.get("quotationId"));
  // The email comes first: a wrong one must stop here, before a payment is recorded.
  const cur = await getInquiry(id.data);
  if (!cur) return fail("Unknown booking.");
  const emailError = await saveTypedEmail(cur.customer, id.data, form, me);
  if (emailError) return fail(emailError, { email: emailError });
  let receiptId: string, ref: string;
  try {
    if (cost.data) await setDriverCost(id.data, cost.data, me);
    const r = await completeTrip(id.data, {
      amount: p.data.amount, currency: "SAR", method: p.data.method, note: p.data.note || null, quotationId: qid.success ? qid.data : null,
      paidAt: new Date(`${p.data.paidOn}T12:00:00+03:00`),
    }, me);
    receiptId = r.id; ref = r.reference;
  } catch {
    return fail("Could not record the payment.");
  }
  const parts: string[] = [];
  const b = await getReceipt(receiptId);
  if (b && form.get("sendReceipt") === "1") {
    const to = b.customer.email;
    const r = await sendReceiptEmail(b, { attemptKey: String(Date.now()) });
    if (r.status === "accepted" && to) await markReceiptSent(b.receipt.id, to, me);
    parts.push(mailResult("Receipt email", to, r));
  }
  if (b && form.get("sendThanks") === "1") {
    const to = b.customer.email;
    const r = await sendThankYouEmail({ inquiry: b.inquiry, customer: b.customer }, { attemptKey: String(Date.now()) });
    if (r.status === "accepted" && to) await logThankYou(b.inquiry.id, to, me);
    parts.push(mailResult("Thank-you email", to, r));
  }
  revalidatePath(path(id.data));
  const summary = `Trip completed. Receipt ${ref} created. ${parts.join(" ")}`.trim();
  return parts.some((x) => /FAILED|not sent/.test(x)) ? fail(`${summary} Use "Send receipt & review link to email" on the receipt.`) : done(summary);
}

export async function resendReceipt(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const rid = uuid.safeParse(form.get("receiptId"));
  if (!rid.success) return fail("Unknown receipt.");
  let b = await getReceipt(rid.data);
  if (!b) return fail("Unknown receipt.");
  if (b.receipt.voidedAt) return fail("This receipt is void.");
  const emailError = await saveTypedEmail(b.customer, b.inquiry.id, form, me);
  if (emailError) return fail(emailError);
  if (!b.customer.email) b = (await getReceipt(rid.data))!;
  if (!b.customer.email) return fail("Type the customer's email first, or download the PDF and send it on WhatsApp.");
  const r = await sendReceiptEmail(b, { attemptKey: String(Date.now()) });
  if (r.status === "accepted") await markReceiptSent(b.receipt.id, b.customer.email, me);
  revalidatePath(path(b.inquiry.id));
  revalidatePath("/admin/receipts/");
  return r.status === "accepted" ? done(mailResult("Receipt email", b.customer.email, r)) : fail(mailResult("Receipt email", b.customer.email, r));
}

export async function resendThanks(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown booking.");
  const d = await getInquiry(id.data);
  if (!d) return fail("Unknown booking.");
  if (!d.customer.email) return fail("No customer email.");
  const r = await sendThankYouEmail({ inquiry: d.inquiry, customer: d.customer }, { attemptKey: String(Date.now()) });
  if (r.status === "accepted") await logThankYou(d.inquiry.id, d.customer.email, me);
  revalidatePath(path(id.data));
  return r.status === "accepted" ? done(mailResult("Thank-you email", d.customer.email, r)) : fail(mailResult("Thank-you email", d.customer.email, r));
}

export async function voidReceiptAction(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin("admin");
  const rid = uuid.safeParse(form.get("receiptId"));
  if (!rid.success) return fail("Unknown receipt.");
  const b = await getReceipt(rid.data);
  if (!b) return fail("Unknown receipt.");
  await voidReceipt(rid.data, me);
  revalidatePath(path(b.inquiry.id));
  return done("Receipt voided.");
}

export async function archiveBookingAction(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin("admin");
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown booking.");
  await archiveBooking(id.data, me);
  revalidatePath("/admin/inquiries/");
  return done("Booking archived. It is hidden from every list.");
}

export async function deleteBookingAction(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin("owner");
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return fail("Unknown booking.");
  if (text(form, "confirm") !== "DELETE") return fail("Type DELETE in capitals to confirm.");
  try {
    await deleteBookingPermanently(id.data, me);
  } catch {
    return fail("Could not delete this booking.");
  }
  revalidatePath("/admin/inquiries/");
  revalidatePath("/admin/dashboard/");
  return done("Booking deleted permanently.");
}
