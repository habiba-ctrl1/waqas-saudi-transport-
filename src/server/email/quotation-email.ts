import "server-only";
import { CONTACT } from "@/config/contact";
import { money, paymentLabel } from "@/lib/quotation";
import { prettyDate, prettyTime } from "@/lib/messages";
import { renderQuotationPdf, quotationFilename } from "../pdf/quotation";
import type { QuotationBundle } from "../services/crm";
import { emailConfig, sendEmail, type SendOutcome } from "./send";
import { copyRecipients } from "./crm-emails";
import { bookingConfirmationEmail, quotationEmail } from "./templates";

const PAYMENT_AR: Record<string, string> = { cash: "نقدًا عند الركوب", link: "رابط دفع", stc_pay: "STC Pay", bank: "تحويل بنكي", crypto: "عملات رقمية" };

/** Trip rows for the booking confirmation, in the customer's language. Zero counts are left out. */
export function tripExtras(i: QuotationBundle["inquiry"], paymentMethod: string) {
  const ar = i.locale === "ar";
  const n = (v: number, one: string, many: string, arabic: string) => (v ? (ar ? `${arabic}: ${v}` : `${v} ${v === 1 ? one : many}`) : "");
  const join = (x: string[]) => x.filter(Boolean).join(ar ? "، " : ", ");
  const bags = i.largeBags + i.smallBags;
  return {
    passengers: join([n(i.adults, "adult", "adults", "البالغون"), n(i.children, "child", "children", "الأطفال"), n(i.infants, "infant", "infants", "الرضع")]),
    bags: bags ? (ar ? String(bags) : `${bags} ${bags === 1 ? "bag" : "bags"}`) : "",
    payment: ar ? (PAYMENT_AR[paymentMethod] ?? PAYMENT_AR.cash) : paymentLabel(paymentMethod),
    returnTrip: i.returnDate ? (ar ? `${i.returnDate} ${i.returnTime ?? ""}` : `${prettyDate(i.returnDate)} ${i.returnTime ? prettyTime(i.returnTime) : ""}`).trim() : "",
  };
}

/**
 * Emails a quotation PDF to the customer. Each send gets its own idempotency key (quotation id + attempt time), so a
 * double click is caught by the UI guard while a deliberate re-send still works.
 */
export async function sendQuotationEmail(b: QuotationBundle, opts: { attemptKey: string }): Promise<SendOutcome> {
  const to = b.customer.email;
  if (!to) return { status: "skipped", reason: "customer has no email address" };
  const cfg = emailConfig();
  if (cfg.provider === "none") return { status: "skipped", reason: "EMAIL_PROVIDER is not configured" };
  const pdf = await renderQuotationPdf(b, new Date());
  const confirmed = b.quote.status === "accepted";
  const m = (confirmed ? bookingConfirmationEmail : quotationEmail)({
    quoteRef: b.quote.reference, inquiryRef: b.inquiry.reference, name: b.customer.name,
    pickup: b.inquiry.pickup, dropoff: b.inquiry.dropoff, date: b.inquiry.locale === "ar" ? b.inquiry.pickupDate : prettyDate(b.inquiry.pickupDate), time: b.inquiry.locale === "ar" ? b.inquiry.pickupTime : prettyTime(b.inquiry.pickupTime),
    vehicle: b.quote.vehicle, price: money(b.quote.amount, b.quote.currency), validUntil: b.quote.validUntil,
    locale: b.inquiry.locale, whatsapp: `+${CONTACT.whatsapp}`, ...tripExtras(b.inquiry, b.quote.paymentMethod),
  });
  return sendEmail({
    template: confirmed ? "booking_confirmation" : "quotation", to, bcc: await copyRecipients(to), subject: m.subject, html: m.html, text: m.text,
    relatedType: "quotation", relatedId: b.quote.id, idempotencyKey: `quotation:${b.quote.id}:${opts.attemptKey}`,
    attachments: [{ filename: quotationFilename(b.quote.reference, confirmed), content: pdf, contentType: "application/pdf" }],
  }, cfg);
}
