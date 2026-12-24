import "server-only";
import {
  AVAILABILITY_LABEL, CATEGORY_LABEL, CITY_LABEL, PARTNER_TYPE_LABEL, RATE_LABEL, VAT_LABEL, vehicleLine,
  type PartnerInput,
} from "@/lib/partner";
import { SITE_URL } from "@/lib/site";
import { allow } from "../services/ratelimit";
import { emailConfig, sendEmail, smtpTransport, type SendOutcome } from "./send";
import { details, esc, layout } from "./templates";

const L = <T extends string>(map: Record<T, { en: string }>, v: string) => (map as Record<string, { en: string }>)[v]?.en ?? v;

/**
 * New partner application alert to the business. Same channels as customer lead alerts (src/lib/deliver.ts):
 * Resend when RESEND_API_KEY + LEAD_NOTIFY_EMAIL are set, else Gmail/SMTP to LEAD_NOTIFY_EMAIL or ADMIN_NOTIFY_EMAIL.
 * The subject says PARTNER so these never get mixed up with customer bookings. No documents are attached.
 */
export async function sendPartnerAlert(d: PartnerInput, meta: { reference: string; id: string; whatsapp: string }): Promise<boolean> {
  const heavy = d.track === "heavy";
  const cats = [...new Set(d.vehicles.map((v) => L(CATEGORY_LABEL, v.category)))].slice(0, 2).join(", ");
  const subject = `NEW PARTNER APPLICATION – ${heavy ? "Heavy" : "Passenger"} – ${cats} – ${meta.reference}`;
  const areas = d.nationwide ? "Nationwide" : [...d.areas.map((a) => L(CITY_LABEL, a)), d.otherAreas].filter(Boolean).join(", ");
  const lines: [string, string][] = [
    ["Reference", meta.reference],
    ["Type", L(PARTNER_TYPE_LABEL, d.partnerType)],
    ["Name", d.fullName],
    ...(d.companyName ? [["Company", d.companyName] as [string, string]] : []),
    ["WhatsApp", meta.whatsapp],
    ["City", d.city],
    ["Vehicles", d.vehicles.map(vehicleLine).join("\n")],
    ["Operating areas", areas || "—"],
    ["Availability", `${L(AVAILABILITY_LABEL, d.availability)}${d.urgent === "yes" ? ", takes urgent jobs" : ""}`],
    ["Rates", `${L(RATE_LABEL, d.rateModel)}${d.pricePerKm ? `, ${d.pricePerKm} SAR/km` : ""}${d.minCharge ? `, min ${d.minCharge} SAR` : ""}; ${L(VAT_LABEL, d.vat)}`],
  ];
  const admin = `${SITE_URL}/admin/partners/${meta.id}/`;
  const text = `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nPhotos and documents (if any) upload right after submission. Nothing is verified yet.\nOpen in the CRM: ${admin}`;
  const html = layout({
    internal: true, title: subject,
    bodyHtml: `<p style="margin:0 0 12px"><b>New transport partner application.</b> Nothing is verified yet: check the vehicle, documents and rates before offering any job.</p>
${details(lines)}
<p style="margin:16px 0 0"><a href="${esc(admin)}" style="color:#0369a1">Open the application in the CRM</a> · <a href="https://wa.me/${esc(meta.whatsapp.replace(/\D/g, ""))}" style="color:#0369a1">WhatsApp the applicant</a></p>`,
  });

  try {
    const resendKey = process.env.RESEND_API_KEY;
    const notify = process.env.LEAD_NOTIFY_EMAIL;
    if (resendKey && notify) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${resendKey}`, "idempotency-key": `partner-alert-${meta.id}` },
        body: JSON.stringify({ from: process.env.LEAD_FROM_EMAIL || "RideSaudi <onboarding@resend.dev>", to: notify.split(",").map((s) => s.trim()).filter(Boolean), subject, html, text }),
        signal: AbortSignal.timeout(15_000),
      });
      return res.ok;
    }
    const provider = (process.env.EMAIL_PROVIDER || "").toLowerCase();
    const to = process.env.LEAD_NOTIFY_EMAIL || process.env.ADMIN_NOTIFY_EMAIL;
    if ((provider === "gmail" || provider === "smtp") && process.env.SMTP_USERNAME && to) {
      const cfg = emailConfig();
      const info = await smtpTransport().sendMail({ from: cfg.from, to, subject, html, text });
      return !!info.accepted?.length;
    }
  } catch (err) {
    console.error("[partner] alert email failed for", meta.reference, err instanceof Error ? err.message : err);
  }
  return false;
}

/** Acknowledgement to the applicant, only when they gave an email. Promises no work, income or reply time. */
export async function sendPartnerAck(d: PartnerInput, meta: { reference: string; id: string }): Promise<SendOutcome> {
  const to = d.email.trim().toLowerCase();
  try {
    const cfg = emailConfig();
    if (cfg.provider === "none") return { status: "skipped", reason: "EMAIL_PROVIDER is not configured" };
    if (!(await allow("ack-email", to, 3, 3600))) return { status: "skipped", reason: "rate limited" };
    const ar = d.locale === "ar";
    const subject = ar ? `استلمنا طلب الشراكة ${meta.reference} – RideSaudi` : `We received your partner application ${meta.reference} – RideSaudi`;
    const paras = ar
      ? [
        `مرحباً ${d.fullName}،`,
        `شكراً لتقديم طلب الانضمام إلى شبكة شركاء النقل في RideSaudi. رقم طلبك: ${meta.reference}.`,
        "سيراجع فريقنا بيانات المركبة والمستندات، وقد نتواصل معك عبر واتساب للتحقق. تقديم الطلب لا يعني القبول، ولا يضمن أي أعمال أو دخل؛ تُعرض الطلبات على الشركاء المعتمدين حسب حاجة العملاء ومناسبة المركبة، ويُتفق على الشروط التجارية قبل أي عمل.",
        "إذا لم تتمكن من رفع صور المركبة، أرسلها لنا على واتساب مع رقم الطلب.",
      ]
      : [
        `Hello ${d.fullName},`,
        `Thank you for applying to join the RideSaudi transport partner network. Your application reference is ${meta.reference}.`,
        "Our team will review your vehicle details and documents and may contact you on WhatsApp to verify them. Applying does not mean approval and does not guarantee any jobs or income: work is offered to approved partners when customer demand and vehicle suitability match, and commercial terms are agreed before any job.",
        "If you could not upload your vehicle photos, send them to us on WhatsApp with your reference.",
      ];
    const html = layout({ title: subject, rtl: ar, bodyHtml: paras.map((p) => `<p style="margin:0 0 12px">${esc(p)}</p>`).join("") });
    return await sendEmail({
      template: "partner_ack", to, subject, html, text: paras.join("\n\n"),
      relatedType: "transport_partner", relatedId: meta.id, idempotencyKey: `partner_ack:${meta.id}`,
    }, cfg);
  } catch (err) {
    console.error("[email] partner acknowledgement crashed", err instanceof Error ? err.message : err);
    return { status: "skipped", reason: "error" };
  }
}
