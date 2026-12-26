import "server-only";
import { and, eq } from "drizzle-orm";
import { CONTACT } from "@/config/contact";
import { money, paymentReceiptLabel } from "@/lib/quotation";
import { splitEmails } from "@/lib/crm-settings";
import { SITE_URL } from "@/lib/site";
import { db, schema } from "../db/client";
import { receiptFilename, receiptPdfData, renderReceiptPdf } from "../pdf/receipt";
import type { ReceiptBundle } from "../services/bookings";
import { getSettings } from "../services/settings";
import { emailConfig, sendEmail, type SendOutcome } from "./send";
import { bookingRef, leadMessage, type MsgBooking } from "@/lib/messages";
import { BRAND, details, esc, layout, linkButton as button, priceBox, statusBadge, type Rendered } from "./templates";

/** Staff copy: BCC from the CRM settings, else the ADMIN_NOTIFY_EMAIL address. Never the customer's own address twice. */
export async function copyRecipients(to: string): Promise<string[]> {
  const s = await getSettings();
  const list = s.bccEmails ? splitEmails(s.bccEmails) : emailConfig().adminTo;
  const seen = new Set([to.toLowerCase()]);
  return list.filter((e) => { const k = e.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
}

/** Trustpilot invites each customer once per booking: only until one receipt email for that booking has been accepted. */
async function trustpilotCopy(address: string, inquiryId: string): Promise<string[]> {
  if (!address) return [];
  const [sent] = await db().select({ id: schema.emailLogs.id }).from(schema.emailLogs)
    .innerJoin(schema.receipts, eq(schema.receipts.id, schema.emailLogs.relatedId))
    .where(and(eq(schema.emailLogs.template, "receipt"), eq(schema.receipts.inquiryId, inquiryId), eq(schema.emailLogs.status, "accepted"))).limit(1);
  return sent ? [] : [address];
}

const firstName = (n: string) => n.trim().split(/\s+/)[0] || n.trim();

/** Receipt payment labels (PAYMENT_METHODS.receipt) in Arabic. */
const METHOD_AR: Record<string, string> = { Cash: "نقدًا", "Payment link": "رابط دفع", "STC Pay": "STC Pay", "Bank transfer": "تحويل بنكي", Crypto: "عملات رقمية" };

export function receiptEmail(d: { name: string; receiptRef: string; bookingRef: string; pickup: string; dropoff: string; amount: string; method: string; locale?: string | null; reviewUrl?: string | null }): Rendered {
  const ar = d.locale === "ar";
  const rowsEn: [string, string][] = [["Receipt", d.receiptRef], ["Booking", d.bookingRef], ["From", d.pickup], ["To", d.dropoff], ["Amount paid", d.amount], ["Payment", d.method]];
  const rowsAr: [string, string][] = [["رقم الإيصال", d.receiptRef], ["رقم الحجز", d.bookingRef], ["من", d.pickup], ["إلى", d.dropoff], ["المبلغ المدفوع", d.amount], ["طريقة الدفع", METHOD_AR[d.method] ?? d.method]];
  const trip = (rows: [string, string][]) => rows.filter(([k]) => k !== "Amount paid" && k !== "المبلغ المدفوع");
  const en = `${statusBadge("Paid")}<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">Hello ${esc(d.name)}, here is your receipt</h2>
<p style="margin:0">Thank you for travelling with RideSaudi. We have received your payment.</p>
${details(trip(rowsEn))}
${priceBox("Amount paid", d.amount)}
<p>Your PAID receipt is attached as a PDF.</p>${d.reviewUrl ? `<p>How was your ride? A short review helps other travellers.</p>${button(d.reviewUrl, "Write a review")}` : ""}`;
  const arb = `<div dir="rtl" style="text-align:right">${statusBadge("مدفوع")}<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">مرحبًا ${esc(d.name)}، هذا إيصال الدفع الخاص بك</h2>
<p style="margin:0">شكرًا لسفرك مع RideSaudi. استلمنا دفعتك.</p>
${details(trip(rowsAr))}
${priceBox("المبلغ المدفوع", d.amount)}
<p>إيصال الدفع (مدفوع) مرفق بصيغة PDF.</p>${d.reviewUrl ? `<p>كيف كانت رحلتك؟ تقييم قصير يساعد مسافرين آخرين.</p>${button(d.reviewUrl, "اكتب تقييمك")}` : ""}</div>`;
  const html = layout({ title: `Receipt ${d.receiptRef}`, bodyHtml: ar ? `${arb}<hr style="border:0;border-top:1px solid #dde3ec;margin:20px 0">${en}` : en });
  const text = [
    ...(ar ? [`مرحبًا ${d.name}، هذا إيصال الدفع الخاص بك.`, ...rowsAr.map(([k, v]) => `${k}: ${v}`), "إيصال الدفع (مدفوع) مرفق بصيغة PDF. شكرًا لسفرك مع RideSaudi.", "", "----------", ""] : []),
    `Hello ${d.name}, here is your receipt.`, ...rowsEn.map(([k, v]) => `${k}: ${v}`), "Your PAID receipt is attached as a PDF. Thank you for travelling with RideSaudi.", ...(d.reviewUrl ? ["", `How was your ride? Write a review: ${d.reviewUrl}`] : []), "", "RideSaudi", `WhatsApp ${CONTACT.whatsappDisplay} (WhatsApp only)`,
  ].join("\n");
  return { subject: `RideSaudi receipt ${d.receiptRef}${ar ? " | إيصال" : ""} – ${d.pickup} to ${d.dropoff}`, html, text };
}

export function thankYouEmail(d: { name: string; bookingRef: string; locale?: string | null; link?: { url: string; label: string } | null; note?: string; reviewUrl?: string | null }): Rendered {
  const ar = d.locale === "ar";
  const n = esc(firstName(d.name));
  const en = `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">Thank you, ${n}</h2>
<p>It was a pleasure to take you on your trip (booking ${esc(d.bookingRef)}). We hope it went well.</p>
${d.note ? `<p>${esc(d.note).replace(/\n/g, "<br>")}</p>` : ""}${d.link ? button(d.link.url, d.link.label) : ""}
${d.reviewUrl ? `<p>If you have a minute, a short review helps other travellers find us.</p>${button(d.reviewUrl, "Write a review")}` : "<p>If anything was not right, just reply to this email and we will fix it.</p>"}
<p>Need another ride? Message us on WhatsApp <span dir="ltr">${esc(CONTACT.whatsappDisplay)}</span> or visit <a href="${esc(SITE_URL)}">${esc(SITE_URL.replace(/^https?:\/\//, ""))}</a>.</p>
<p>Kind regards,<br>RideSaudi</p>`;
  const arb = `<div dir="rtl" style="text-align:right"><h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">شكرًا لك ${n}</h2>
<p>سعدنا بخدمتك في رحلتك (رقم الحجز ${esc(d.bookingRef)}). نتمنى أنها كانت رحلة ممتازة.</p>
${d.note ? `<p>${esc(d.note).replace(/\n/g, "<br>")}</p>` : ""}${d.link ? button(d.link.url, d.link.label) : ""}
${d.reviewUrl ? `<p>إن كان لديك دقيقة، تقييم قصير يساعد مسافرين آخرين على إيجادنا.</p>${button(d.reviewUrl, "اكتب تقييمك")}` : "<p>إن لم يكن شيء على ما يرام، رد على هذه الرسالة وسنصلحه.</p>"}
<p>تحتاج رحلة أخرى؟ راسلنا على واتساب <span dir="ltr">${esc(CONTACT.whatsappDisplay)}</span>.</p>
<p>مع تحيات RideSaudi</p></div>`;
  const html = layout({ title: "Thank you from RideSaudi", bodyHtml: ar ? `${arb}<hr style="border:0;border-top:1px solid #dde3ec;margin:20px 0">${en}` : en });
  const text = [
    ...(ar ? [`شكرًا لك ${firstName(d.name)}، سعدنا بخدمتك (الحجز ${d.bookingRef}).`, ...(d.link ? [`${d.link.label}: ${d.link.url}`] : []), "", "----------", ""] : []),
    `Thank you, ${firstName(d.name)}. It was a pleasure to take you on your trip (booking ${d.bookingRef}).`,
    ...(d.note ? ["", d.note] : []), ...(d.link ? ["", `${d.link.label}: ${d.link.url}`] : []),
    ...(d.reviewUrl ? ["", `A short review helps other travellers: ${d.reviewUrl}`] : ["", "If anything was not right, reply to this email and we will fix it."]),
    "", `Need another ride? WhatsApp ${CONTACT.whatsappDisplay}`, "", "Kind regards,", "RideSaudi",
  ].join("\n");
  return { subject: `Thank you from RideSaudi${ar ? " | شكرًا لك" : ""}`, html, text };
}

/** "Sorry, we saw your message late": the same words as the WhatsApp text, with a button that opens a chat with us. */
export function lateReplyEmail(b: MsgBooking, name: string): Rendered {
  const ar = b.locale === "ar";
  const text = leadMessage("past_silent", b, { name });
  const [hello, ...lines] = text.split("\n");
  const chat = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(ar ? `مرحبًا، أحتاج إلى سيارة. رقم طلبي السابق ${b.reference}.` : `Hello, I need a ride. My earlier request was ${b.reference}.`)}`;
  const html = layout({
    rtl: ar, title: ar ? "نعتذر عن التأخر في الرد" : "Sorry for our late reply",
    bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">${esc(hello)}</h2>
${lines.map((l) => `<p>${esc(l)}</p>`).join("\n")}
${button(chat, ar ? "راسلنا على واتساب" : "Message us on WhatsApp", BRAND.green)}`,
  });
  return { subject: ar ? `نعتذر عن التأخر في الرد - ${b.reference} - RideSaudi` : `Sorry for our late reply - ${b.reference} - RideSaudi`, html, text: `${text}\n\n${ar ? "واتساب" : "WhatsApp"}: ${chat}` };
}

/** Callers check first that this customer may get it (sorryFor). `attempt` changes only after a failed send, so a double click sends once. */
export async function sendLateReplyEmail(b: MsgBooking & { id: string }, c: { name: string; email: string }, attempt: number): Promise<SendOutcome> {
  const m = lateReplyEmail(b, c.name);
  return sendEmail({
    template: "late_reply", to: c.email, bcc: await copyRecipients(c.email), subject: m.subject, html: m.html, text: m.text,
    relatedType: "inquiry", relatedId: b.id, idempotencyKey: `late-reply:${b.id}:${attempt}`,
  });
}

/** Receipt email with the PAID PDF attached. */
export async function sendReceiptEmail(b: ReceiptBundle, opts: { attemptKey: string }): Promise<SendOutcome> {
  const to = b.customer.email;
  if (!to) return { status: "skipped", reason: "customer has no email address" };
  const cfg = emailConfig();
  if (cfg.provider === "none") return { status: "skipped", reason: "EMAIL_PROVIDER is not configured" };
  const s = await getSettings();
  const pdf = await renderReceiptPdf(receiptPdfData(b));
  const m = receiptEmail({
    name: b.customer.name, receiptRef: b.receipt.reference, bookingRef: bookingRef(b.quotationRef, b.inquiry.reference), reviewUrl: s.reviewUrl || null, pickup: b.inquiry.pickup, dropoff: b.inquiry.dropoff,
    amount: money(b.receipt.amount, b.receipt.currency), method: paymentReceiptLabel(b.receipt.method), locale: b.inquiry.locale,
  });
  return sendEmail({
    template: "receipt", to, bcc: [...await copyRecipients(to), ...await trustpilotCopy(s.trustpilotInvite, b.inquiry.id)], subject: m.subject, html: m.html, text: m.text,
    relatedType: "receipt", relatedId: b.receipt.id, idempotencyKey: `receipt:${b.receipt.id}:${opts.attemptKey}`,
    attachments: [{ filename: receiptFilename(b.receipt.reference), content: pdf, contentType: "application/pdf" }],
  }, cfg);
}

/** Whether the separate thank-you email adds anything the receipt email does not already say (link button or note set). */
export const hasThankYouExtras = (s: { thankYouLinkUrl: string; thankYouNote: string }) => !!(s.thankYouLinkUrl || s.thankYouNote);

/** Thank-you email with the configured link button (e.g. Trust Wallet) and review link. */
export async function sendThankYouEmail(b: { inquiry: { id: string; reference: string; locale: string | null }; customer: { name: string; email: string | null } }, opts: { attemptKey: string }): Promise<SendOutcome> {
  const to = b.customer.email;
  if (!to) return { status: "skipped", reason: "customer has no email address" };
  const cfg = emailConfig();
  if (cfg.provider === "none") return { status: "skipped", reason: "EMAIL_PROVIDER is not configured" };
  const s = await getSettings();
  const m = thankYouEmail({
    name: b.customer.name, bookingRef: b.inquiry.reference, locale: b.inquiry.locale, note: s.thankYouNote || undefined,
    link: s.thankYouLinkUrl ? { url: s.thankYouLinkUrl, label: s.thankYouLinkLabel || "Open link" } : null, reviewUrl: s.reviewUrl || null,
  });
  return sendEmail({
    template: "thank_you", to, bcc: await copyRecipients(to), subject: m.subject, html: m.html, text: m.text,
    relatedType: "inquiry", relatedId: b.inquiry.id, idempotencyKey: `thankyou:${b.inquiry.id}:${opts.attemptKey}`,
  }, cfg);
}
