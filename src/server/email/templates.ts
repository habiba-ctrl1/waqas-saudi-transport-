import { CONTACT } from "@/config/contact";
import { SITE_URL } from "@/lib/site";

export const esc = (s: string | number | null | undefined) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type AckEmailData = {
  reference: string; name: string; pickup: string; dropoff: string; date: string; time: string;
  passengers: number; locale?: string | null;
  /** Heavy transport / satha requests: the load replaces the time and passenger rows. */
  load?: string;
  vehicle?: string; bags?: string; returnTrip?: string;
};

export type Rendered = { subject: string; html: string; text: string };

// Brand palette, taken from the logo and SEO-RULES.md: midnight navy, sky blue, logo blue, ice blue.
export const BRAND = { navy: "#0B1F3A", sky: "#38BDF8", blue: "#1D6BC4", ice: "#EAF6FF", line: "#DCE7F2", muted: "#4A5B70", green: "#15803D" } as const;
const FONT = "font-family:'Segoe UI',Tahoma,Arial,sans-serif";

/**
 * The one frame every RideSaudi email uses: logo on white, brand line, content, contact footer. Tables and inline styles
 * only (Outlook and Gmail drop the rest); the logo has styled alt text for readers that block images.
 * `preheader` is the grey text inboxes show after the subject.
 */
export function layout(opts: { title: string; bodyHtml: string; rtl?: boolean; preheader?: string; internal?: boolean }) {
  const dir = opts.rtl ? "rtl" : "ltr";
  const site = SITE_URL.replace(/\/$/, "");
  const a = `style="color:${BRAND.blue};text-decoration:none;font-weight:600"`;
  const footer = opts.internal
    ? "Internal RideSaudi email. Do not forward it to the customer."
    : `<b style="color:${BRAND.navy}">RideSaudi</b><br>${opts.rtl ? "واتساب" : "WhatsApp"} <a href="https://wa.me/${CONTACT.whatsapp}" ${a}><span dir="ltr">${esc(CONTACT.whatsappDisplay)}</span></a> &nbsp;|&nbsp; <a href="${esc(site)}/${opts.rtl ? "ar" : "en"}/" ${a}>${esc(site.replace(/^https?:\/\//, ""))}</a>`;
  return `<!doctype html><html lang="${opts.rtl ? "ar" : "en"}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(opts.title)}</title></head>
<body style="margin:0;padding:0;background:${BRAND.ice};${FONT};color:${BRAND.navy};direction:${dir}">
${opts.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(opts.preheader)}</div>\n` : ""}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.ice}"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" dir="${dir}" style="max-width:600px;width:100%;background:#ffffff;border:1px solid ${BRAND.line};border-radius:10px">
<tr><td align="center" style="padding:20px 24px 14px;border-bottom:4px solid ${BRAND.sky}"><a href="${esc(site)}/" style="text-decoration:none;color:${BRAND.blue};font-size:24px;font-weight:700"><img src="${esc(site)}/logo.png" width="150" height="76" alt="RideSaudi" style="display:block;border:0;color:${BRAND.blue};font-size:24px;font-weight:700"></a></td></tr>
<tr><td style="padding:26px 24px 22px;${FONT};font-size:15px;line-height:1.65;color:${BRAND.navy}">${opts.bodyHtml}</td></tr>
<tr><td align="center" style="padding:16px 24px;background:${BRAND.ice};border-radius:0 0 10px 10px;${FONT};color:${BRAND.muted};font-size:13px;line-height:1.7">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

const row = (k: string, v: string | number, last: boolean) => {
  const b = last ? "" : `border-bottom:1px solid ${BRAND.line};`;
  return `<tr><td width="36%" style="${b}padding:9px 14px;color:${BRAND.muted};vertical-align:top">${esc(k)}</td><td style="${b}padding:9px 14px;font-weight:600;vertical-align:top;word-break:break-word"><span dir="auto">${esc(v).replace(/\n/g, "<br>")}</span></td></tr>`;
};

/** Label / value box. Empty values are left out. */
export const details = (rows: [string, string | number][]) => {
  const r = rows.filter(([, v]) => v !== "");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 18px;border:1px solid ${BRAND.line};border-radius:8px;${FONT};font-size:14px;line-height:1.5">${r.map(([k, v], i) => row(k, v, i === r.length - 1)).join("")}</table>`;
};

/** The price, set apart from the trip details. */
export const priceBox = (label: string, price: string, note = "") =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;background:${BRAND.navy};border-radius:8px"><tr><td align="center" style="padding:16px;${FONT};color:#ffffff"><div style="font-size:13px;color:#BFE6FB">${esc(label)}</div><div style="font-size:28px;font-weight:700;line-height:1.4"><span dir="ltr">${esc(price)}</span></div>${note ? `<div style="font-size:13px;color:#BFE6FB">${esc(note)}</div>` : ""}</td></tr></table>`;

export const linkButton = (href: string, label: string, color: string = BRAND.blue) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:18px 0"><tr><td style="background:${color};border-radius:6px"><a href="${esc(href)}" style="display:inline-block;padding:12px 22px;${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none">${esc(label)}</a></td></tr></table>`;

/** WhatsApp chat with RideSaudi, message already written. */
const chat = (message: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

/**
 * Acknowledgement to the customer. States plainly that this is an enquiry, not a confirmed booking,
 * and promises nothing about price, availability or reply time (none are confirmed business facts).
 */
export function inquiryAck(d: AckEmailData): Rendered {
  if (d.locale === "ar") {
    const rows: [string, string | number][] = d.load
      ? [["الرقم المرجعي", d.reference], ["الحمولة", d.load], ["من", d.pickup], ["إلى", d.dropoff], ["التاريخ المطلوب", d.date]]
      : [["الرقم المرجعي", d.reference], ["من", d.pickup], ["إلى", d.dropoff], ["التاريخ", d.date], ["الوقت", d.time], ...(d.returnTrip ? [["العودة", d.returnTrip] as [string, string]] : []), ["عدد الركاب", d.passengers], ...(d.bags ? [["الحقائب", d.bags] as [string, string]] : []), ["المركبة", d.vehicle || "نقترح لك المركبة المناسبة"]];
    const html = layout({
      rtl: true, title: "استلمنا طلبك",
      bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">شكرًا ${esc(d.name)}، استلمنا طلبك</h2>
<p>هذا طلب استفسار وليس حجزًا مؤكدًا. سنراجع التفاصيل ونرسل لك عرض السعر وتأكيد التوفر قبل ترتيب أي شيء.</p>
${details(rows)}
<p style="color:#4a5b70">يمكنك الرد على هذه الرسالة لإضافة أي تفاصيل، مع ذكر الرقم المرجعي.</p>`,
    });
    const text = [`شكرًا ${d.name}، استلمنا طلبك.`, "هذا طلب استفسار وليس حجزًا مؤكدًا. سنرسل لك عرض السعر وتأكيد التوفر قبل ترتيب أي شيء.", "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "يمكنك الرد على هذه الرسالة لإضافة أي تفاصيل، مع ذكر الرقم المرجعي."].join("\n");
    return { subject: `استلمنا طلبك ${d.reference} - RideSaudi`, html, text };
  }
  const rows: [string, string | number][] = d.load
    ? [["Reference", d.reference], ["Load", d.load], ["From", d.pickup], ["To", d.dropoff], ["Required date", d.date]]
    : [["Reference", d.reference], ["From", d.pickup], ["To", d.dropoff], ["Date", d.date], ["Time", d.time], ...(d.returnTrip ? [["Return", d.returnTrip] as [string, string]] : []), ["Passengers", d.passengers], ...(d.bags ? [["Bags", d.bags] as [string, string]] : []), ["Vehicle", d.vehicle || "We will recommend one"]];
  const html = layout({
    title: "We received your enquiry",
    bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">Thank you ${esc(d.name)}, we received your enquiry</h2>
<p>This is an enquiry, <b>not a confirmed booking</b>. We will review the details and send you a quotation and availability before anything is arranged.</p>
${details(rows)}
<p style="color:#4a5b70">Reply to this email to add or change any detail. Please quote your reference.</p>`,
  });
  const text = [`Thank you ${d.name}, we received your enquiry.`, "This is an enquiry, not a confirmed booking. We will send you a quotation and availability before anything is arranged.", "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "Reply to this email to add or change any detail. Please quote your reference."].join("\n");
  return { subject: `We received your enquiry ${d.reference} - RideSaudi`, html, text };
}

export type QuoteEmailData = {
  quoteRef: string; inquiryRef: string; name: string; pickup: string; dropoff: string; date: string; time: string;
  vehicle: string; price: string; validUntil: string; locale?: string | null; whatsapp: string;
  /** Booking confirmation only; already in the customer's language. Empty ones are left out. */
  passengers?: string; bags?: string; payment?: string; returnTrip?: string;
};

/** Quotation email; the PDF is attached. The price is the one staff entered, nothing else is promised. */
export function quotationEmail(d: QuoteEmailData): Rendered {
  if (d.locale === "ar") {
    const rows: [string, string][] = [["رقم العرض", d.quoteRef], ["من", d.pickup], ["إلى", d.dropoff], ["التاريخ", `${d.date} ${d.time}`.trim()], ["المركبة", d.vehicle], ["السعر", d.price], ["صالح حتى", d.validUntil]];
    const trip = rows.filter(([k]) => k !== "السعر" && k !== "صالح حتى");
    const html = layout({
      rtl: true, title: `عرض السعر ${d.quoteRef}`,
      bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">مرحبًا ${esc(d.name)}، هذا عرض السعر لرحلتك</h2>
${details(trip)}
${priceBox("السعر", d.price, `صالح حتى ${d.validUntil}`)}
${linkButton(chat(`مرحبًا، أرغب في تأكيد عرض السعر ${d.quoteRef}: ${d.pickup} إلى ${d.dropoff}.`), "تأكيد الحجز عبر واتساب", BRAND.green)}
<p>تجد التفاصيل الكاملة في ملف PDF المرفق (باللغة الإنجليزية). العرض مرهون بتوفر المركبة وقت التأكيد.</p>
<p>للتأكيد، رد على هذه الرسالة أو راسلنا على واتساب <span dir="ltr">${esc(d.whatsapp)}</span> مع ذكر الرقم ${esc(d.quoteRef)}.</p>`,
    });
    const text = [`مرحبًا ${d.name}، هذا عرض السعر لرحلتك.`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "التفاصيل في ملف PDF المرفق.", `للتأكيد رد على هذه الرسالة أو واتساب ${d.whatsapp} مع ذكر ${d.quoteRef}.`].join("\n");
    return { subject: `عرض السعر ${d.quoteRef} - ${d.pickup} إلى ${d.dropoff} - RideSaudi`, html, text };
  }
  const rows: [string, string][] = [["Quotation", d.quoteRef], ["From", d.pickup], ["To", d.dropoff], ["Date", `${d.date} ${d.time}`.trim()], ["Vehicle", d.vehicle], ["Price", d.price], ["Valid until", d.validUntil]];
  const trip = rows.filter(([k]) => k !== "Price" && k !== "Valid until");
  const html = layout({
    title: `Quotation ${d.quoteRef}`,
    bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">Hello ${esc(d.name)}, here is your quotation</h2>
${details(trip)}
${priceBox("Price", d.price, `Valid until ${d.validUntil}`)}
${linkButton(chat(`Hello, I would like to confirm quotation ${d.quoteRef}: ${d.pickup} to ${d.dropoff}.`), "Confirm on WhatsApp", BRAND.green)}
<p>Your quotation is attached as a PDF. It is subject to vehicle availability at the time you confirm.</p>
<p>To book, reply to this email or message us on WhatsApp ${esc(d.whatsapp)} and quote <b>${esc(d.quoteRef)}</b>.</p>`,
  });
  const text = [`Hello ${d.name}, here is your quotation.`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "The full quotation is in the attached PDF.", `To confirm, reply to this email or WhatsApp ${d.whatsapp} quoting ${d.quoteRef}.`].join("\n");
  return { subject: `Your RideSaudi quotation ${d.quoteRef} – ${d.pickup} to ${d.dropoff}`, html, text };
}

/**
 * Booking confirmation: an accepted quotation, sent with the same PDF headed "Booking confirmation". It confirms what the
 * team agreed with the customer (route, date, vehicle, price); it promises nothing beyond that.
 */
export function bookingConfirmationEmail(d: QuoteEmailData): Rendered {
  if (d.locale === "ar") {
    const rows: [string, string][] = [["رقم الحجز", d.quoteRef], ["من", d.pickup], ["إلى", d.dropoff], ["التاريخ", `${d.date} ${d.time}`.trim()], ["العودة", d.returnTrip ?? ""], ["المركبة", d.vehicle], ["الركاب", d.passengers ?? ""], ["الحقائب", d.bags ?? ""], ["الدفع", d.payment ?? ""]];
    const all = [...rows, ["السعر الإجمالي", d.price]].filter(([, v]) => v);
    const html = layout({
      rtl: true, title: `تأكيد الحجز ${d.quoteRef}`, preheader: `${d.date} ${d.time}، ${d.vehicle}. تأكيد الحجز مرفق بصيغة PDF.`,
      bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">مرحبًا ${esc(d.name)}، تم تأكيد حجزك</h2>
<p style="margin:0">شكرًا لاختيارك RideSaudi. هذه تفاصيل رحلتك، ونرجو مراجعتها.</p>
${details(rows)}
${priceBox("السعر الإجمالي", d.price)}
<p>تجد تأكيد الحجز بصيغة PDF مرفقًا (باللغة الإنجليزية). سنرسل لك بيانات السائق والمركبة قبل موعد الرحلة.</p>
<p>لأي تعديل راسلنا على واتساب <span dir="ltr">${esc(d.whatsapp)}</span> مع ذكر الرقم ${esc(d.quoteRef)}.</p>
${linkButton(chat(`مرحبًا، بخصوص حجزي ${d.quoteRef}: `), "راسلنا على واتساب", BRAND.green)}`,
    });
    const text = [`مرحبًا ${d.name}، تم تأكيد حجزك.`, "", ...all.map(([k, v]) => `${k}: ${v}`), "", "تأكيد الحجز مرفق بصيغة PDF.", `لأي تعديل واتساب ${d.whatsapp} مع ذكر ${d.quoteRef}.`].join("\n");
    return { subject: `تأكيد الحجز ${d.quoteRef} - ${d.pickup} إلى ${d.dropoff} - RideSaudi`, html, text };
  }
  const rows: [string, string][] = [["Booking", d.quoteRef], ["From", d.pickup], ["To", d.dropoff], ["Date", `${d.date} ${d.time}`.trim()], ["Return", d.returnTrip ?? ""], ["Vehicle", d.vehicle], ["Passengers", d.passengers ?? ""], ["Luggage", d.bags ?? ""], ["Payment", d.payment ?? ""]];
  const all = [...rows, ["Total price", d.price]].filter(([, v]) => v);
  const html = layout({
    title: `Booking confirmation ${d.quoteRef}`, preheader: `${d.date}, ${d.time}, ${d.vehicle}. Your PDF confirmation is attached.`,
    bodyHtml: `<h2 style="margin:0 0 12px;font-size:21px;line-height:1.35;color:#0B1F3A">Hello ${esc(d.name)}, your booking is confirmed</h2>
<p style="margin:0">Thank you for choosing RideSaudi. Here are your trip details. Please check that everything is correct.</p>
${details(rows)}
${priceBox("Total price", d.price)}
<p>Your booking confirmation is attached as a PDF. We will send you the driver and vehicle details before your trip.</p>
<p>To change anything, message us on WhatsApp ${esc(d.whatsapp)} and quote <b>${esc(d.quoteRef)}</b>.</p>
${linkButton(chat(`Hello, about my booking ${d.quoteRef}: `), "Message us on WhatsApp", BRAND.green)}`,
  });
  const text = [`Hello ${d.name}, your booking is confirmed.`, "", ...all.map(([k, v]) => `${k}: ${v}`), "", "Your booking confirmation is attached as a PDF.", `To change anything, WhatsApp ${d.whatsapp} quoting ${d.quoteRef}.`].join("\n");
  return { subject: `Booking confirmed ${d.quoteRef} – ${d.pickup} to ${d.dropoff} – RideSaudi`, html, text };
}
