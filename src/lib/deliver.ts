import { extrasSummary, HIDDEN_ATTRIBUTION_KEYS, type EnquiryInput } from "./enquiry";
import { checkLead, gradeLead, leadCheckLine, type LeadCheck, type LeadGradeResult } from "./lead-quality";
import { smtpTransport } from "@/server/email/send";
import { prettyDate, prettyTime, waLink } from "./messages";
import { BRAND, details, esc, layout, linkButton } from "@/server/email/templates";
import { SITE_URL } from "./site";

type Lead = Omit<EnquiryInput, "website" | "startedAt"> & { receivedAt: string };

/** Heavy transport leads bring their own check (a lowbed job has no passengers or luggage) and an urgency tag. */
export type LeadLabel = { complete: boolean; line: string; tag?: string };

export type DeliveryResult = { configured: boolean; delivered: boolean };

/**
 * Lead delivery. Any combination of channels may be configured; the enquiry counts as
 * delivered if at least one configured channel accepted it. Nothing configured => the API
 * reports "not_configured" and never pretends success.
 *
 *  (The database is the system of record and is written by the API route, not here.)
 *  1. Email alert via Resend       (RESEND_API_KEY + LEAD_NOTIFY_EMAIL [+ LEAD_FROM_EMAIL])
 *  2. Email alert via Gmail / SMTP (EMAIL_PROVIDER=gmail|smtp + SMTP_* + ADMIN_NOTIFY_EMAIL or LEAD_NOTIFY_EMAIL).
 *     This reuses the SMTP transport of the customer-acknowledgement mailer, but sends directly (no email_logs row),
 *     so the business alert still goes out when the database is unreachable.
 *  3. Generic JSON webhook         (ENQUIRY_WEBHOOK_URL [+ ENQUIRY_WEBHOOK_SECRET])
 *
 * If every configured channel fails, the full lead is written to the server log under "[enquiry] UNDELIVERED LEAD"
 * so it can be recovered from the Vercel logs; the visitor is shown the WhatsApp fallback with their details.
 */
export async function deliverLead(lead: Lead, label?: LeadLabel, meta: AlertMeta = {}): Promise<DeliveryResult> {
  const jobs: Promise<boolean>[] = [];

  const resendKey = process.env.RESEND_API_KEY;
  const notify = process.env.LEAD_NOTIFY_EMAIL;
  if (resendKey && notify) jobs.push(toEmail(lead, resendKey, notify, label, meta));

  const provider = (process.env.EMAIL_PROVIDER || "").toLowerCase();
  const smtpTo = process.env.LEAD_NOTIFY_EMAIL || process.env.ADMIN_NOTIFY_EMAIL;
  if ((provider === "gmail" || provider === "smtp") && process.env.SMTP_USERNAME && smtpTo && !(resendKey && notify)) {
    jobs.push(toSmtp(lead, smtpTo, label, meta));
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) jobs.push(toWebhook(lead, webhook));

  if (!jobs.length) return { configured: false, delivered: false };
  const results = await Promise.all(jobs);
  return { configured: true, delivered: results.some(Boolean) };
}

/** Last resort when the database AND every alert channel failed: keep the lead recoverable from the server log. */
export function logUndelivered(lead: Lead | Record<string, unknown>) {
  console.error("[enquiry] UNDELIVERED LEAD", JSON.stringify(lead));
}

/** Form keys as staff read them; an unknown key is only tidied up. */
const SERVICE_NAMES: Record<string, string> = {
  airport: "Airport transfer", intercity: "City to city", crossborder: "Cross-border", chauffeur: "Car with driver", hourly: "Car with driver, by the hour",
  umrah: "Umrah / Ziyarah", corporate: "Corporate", event: "Event", luxury_car_recovery: "Luxury car recovery",
};
const serviceName = (k: string) => SERVICE_NAMES[k] ?? k.replace(/^heavy_/, "Heavy transport: ").replace(/_/g, " ");

/** Known after the database write: the reference, and whether this customer has enquired before. */
export type AlertMeta = {
  reference?: string; returning?: boolean; inquiryId?: string;
  /** The completeness check and intent grade the API stored with the inquiry, so the email says the same as the CRM row. */
  check?: LeadCheck; grade?: LeadGradeResult;
};

const KSA = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : `${d.toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" })} (KSA)`;
};

export function alertContent(lead: Lead, label?: LeadLabel, meta: AlertMeta = {}) {
  const check = label ?? meta.check ?? checkLead(lead);
  // Passenger leads only: heavy-transport leads bring their own label and are not graded here.
  const grade: LeadGradeResult | undefined = label ? undefined : meta.grade ?? gradeLead(lead, meta.check ?? checkLead(lead));
  const ref = meta.reference || "NOT STORED (database unavailable)";
  const bags = [lead.luggage ? `${lead.luggage} large` : "", lead.smallBags ? `${lead.smallBags} small` : ""].filter(Boolean).join(", ");
  const sections: [string, [string, string][]][] = [
    ["Journey", [
      ["Trip type", lead.tripType === "round_trip" ? "ROUND TRIP" : "One way"],
      ["Pickup", lead.pickup],
      ["Drop-off", lead.dropoff],
      ["Pickup date", lead.date],
      ["Pickup time", lead.time],
      ["Return date", lead.tripType === "round_trip" ? lead.returnDate : ""],
      ["Return time", lead.tripType === "round_trip" ? lead.returnTime : ""],
      ["Flight", lead.flight],
    ]],
    ["Passengers & vehicle", [
      ["Service", lead.service],
      ["Vehicle", lead.vehicle || "Not sure - recommend one"],
      ["Passengers", lead.passengers],
      ["Bags", bags],
      ["Child seats", lead.childSeats && lead.childSeats !== "0" ? lead.childSeats : ""],
      ["Details", extrasSummary(lead)],
      ["Special requirements / notes", lead.notes],
    ]],
    ["Customer", [
      ["Name", lead.name],
      ["WhatsApp / phone", lead.phone],
      ["Email", lead.email],
      ["Language", lead.locale === "ar" ? "Arabic" : lead.locale === "en" ? "English" : lead.locale],
      ["Customer", meta.returning ? "RETURNING CUSTOMER (has enquired before)" : meta.reference ? "New customer" : ""],
    ]],
    ["Tracking", [
      ["Reference", ref],
      ["Submitted", KSA(lead.receivedAt)],
      ["Lead grade", grade ? `${grade.grade} - ${grade.reason}` : ""],
      ["Lead check", label ? label.line : leadCheckLine(meta.check ?? checkLead(lead)).replace("Lead check: ", "")],
      ["Sent from page", lead.source],
      ["Came from", Object.entries(lead.attribution ?? {}).filter(([k]) => !HIDDEN_ATTRIBUTION_KEYS.includes(k)).map(([k, v]) => `${k}=${v}`).join(", ")],
    ]],
  ];
  const banner = meta.returning ? "RETURNING CUSTOMER" : "NEW INQUIRY";
  const ar = lead.locale === "ar";
  const when = `${/^\d{4}-/.test(lead.date) ? prettyDate(lead.date) : lead.date || "Date not given"}${lead.time && lead.time !== "TBC" ? `, ${prettyTime(lead.time)}` : ""}`;
  const hello = ar
    ? `مرحبًا ${lead.name}، معكم RideSaudi بخصوص طلبكم${meta.reference ? ` ${meta.reference}` : ""}: ${lead.pickup} إلى ${lead.dropoff}.`
    : `Hello ${lead.name}, this is RideSaudi about your request${meta.reference ? ` ${meta.reference}` : ""}: ${lead.pickup} to ${lead.dropoff}.`;
  // Saved leads open the CRM send page: type the price, then WhatsApp Business opens with the message ready.
  const direct = waLink(lead.phone, hello);
  const wa = direct && meta.inquiryId ? `${SITE_URL}/admin/send/${meta.inquiryId}/` : direct;
  const crm = meta.reference ? `${SITE_URL}/admin/inquiries/${meta.inquiryId ? `${meta.inquiryId}/` : `?q=${encodeURIComponent(meta.reference)}`}` : null;
  const chip = (t: string, bg: string, fg: string) => `<span style="display:inline-block;margin:0 6px 6px 0;padding:3px 10px;border-radius:12px;background:${bg};color:${fg};font-size:12px;font-weight:700">${esc(t)}</span>`;
  const ask = (label ? label.line : leadCheckLine(meta.check ?? checkLead(lead)).replace("Lead check: ", "")).replace(/^(in)?complete( details)?\.\s*/i, "");
  const chips = [
    chip(banner, BRAND.navy, "#ffffff"),
    label?.tag ? chip(label.tag, "#B91C1C", "#ffffff") : "",
    grade ? chip(`GRADE ${grade.grade}`, grade.grade === "A" || grade.grade === "B" ? "#DCFCE7" : "#FEE2E2", grade.grade === "A" || grade.grade === "B" ? "#166534" : "#991B1B") : "",
    check.complete ? "" : chip("INCOMPLETE DETAILS", "#FEF3C7", "#78350F"),
  ].join("");
  const buttons = [crm ? [crm, "Open in CRM", BRAND.blue] : null, wa ? [wa, meta.inquiryId ? "Send price on WhatsApp" : "WhatsApp customer", BRAND.green] : null].reverse().filter((b): b is string[] => !!b);
  const shown = sections.map(([title, rows]) => [title, rows.map(([k, v]): [string, string] => [k, k === "Service" ? serviceName(v) : v ?? ""]).filter(([, v]) => v)] as const).filter(([, rows]) => rows.length);
  const html = layout({
    internal: true, title: `${banner} ${ref}`, preheader: `${when} · ${lead.name} · ${lead.phone}`,
    bodyHtml: `<div>${chips}</div>
<h2 style="margin:8px 0 4px;font-size:21px;line-height:1.4;color:${BRAND.navy}"><span dir="auto">${esc(lead.pickup)}</span> <span style="color:${BRAND.sky}">&rarr;</span> <span dir="auto">${esc(lead.dropoff)}</span></h2>
<p style="margin:0 0 4px;color:${BRAND.muted}">${esc(when)} &nbsp;·&nbsp; ${esc(ref)}</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr>${buttons.map(([href, text, color]) => `<td style="padding:0 10px 0 0">${linkButton(href, text, color)}</td>`).join("")}</tr></table>
${ask ? `<p style="margin:0 0 16px;padding:10px 14px;background:#FEF3C7;border-radius:6px;color:#78350F"><b>Before you quote:</b> ${esc(ask)}</p>` : ""}
${shown.map(([title, rows]) => `<h3 style="margin:18px 0 0;font-size:15px;color:${BRAND.navy}">${esc(title)}</h3>${details(rows)}`).join("")}
<p style="margin:0;font-size:13px;color:${BRAND.muted}">${lead.email ? "Reply to this email to answer the customer directly." : "No email given: answer on WhatsApp."}</p>`,
  });
  const text = [`${banner}: ${lead.pickup} to ${lead.dropoff} (${ref})`, ""].concat(
    sections.flatMap(([title, rows]) => { const r = rows.filter(([, v]) => v); return r.length ? [`-- ${title} --`, ...r.map(([k, v]) => `${k}: ${v}`), ""] : []; }),
  ).join("\n");
  const route = `${lead.pickup} to ${lead.dropoff}`.slice(0, 90);
  const subject = label
    ? `${label.tag ? `${label.tag} ` : ""}${check.complete ? "New enquiry" : "Incomplete enquiry"}: ${lead.service} · ${lead.name}${meta.reference ? ` · ${meta.reference}` : ""}`
    : `${meta.returning ? "RETURNING CUSTOMER - " : ""}NEW BOOKING REQUEST – ${route} – ${meta.reference || "NOT STORED"}${check.complete ? "" : " (incomplete)"}${grade && (grade.grade === "C" || grade.grade === "D") ? ` (grade ${grade.grade}: ${grade.reason})` : ""}`;
  return { html, text, subject: subject.replace(/[\r\n]+/g, " ").slice(0, 200) };
}

async function toEmail(lead: Lead, key: string, to: string, label?: LeadLabel, meta?: AlertMeta): Promise<boolean> {
  const from = process.env.LEAD_FROM_EMAIL || "RideSaudi Leads <onboarding@resend.dev>";
  const { html, text, subject } = alertContent(lead, label, meta);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from,
        to: to.split(",").map((x) => x.trim()),
        subject,
        html,
        text,
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    // Resend explains rejections in the body (unverified domain, test-sender limits); it contains no lead data.
    if (!res.ok) console.error("[enquiry] Resend alert failed", res.status, (await res.text().catch(() => "")).slice(0, 300));
    return res.ok;
  } catch (err) {
    console.error("[enquiry] Resend alert failed", err instanceof Error ? err.message : err);
    return false;
  }
}

async function toSmtp(lead: Lead, to: string, label?: LeadLabel, meta?: AlertMeta): Promise<boolean> {
  const user = process.env.SMTP_USERNAME || "";
  const from = process.env.LEAD_FROM_EMAIL || process.env.EMAIL_FROM || `RideSaudi Leads <${user}>`;
  const { html, text, subject } = alertContent(lead, label, meta);
  try {
    const info = await smtpTransport().sendMail({
      from, to: to.split(",").map((x) => x.trim()).filter(Boolean), subject, html, text,
      ...(lead.email ? { replyTo: lead.email } : {}),
    });
    if (!info.accepted?.length) { console.error("[enquiry] SMTP alert rejected"); return false; }
    return true;
  } catch (err) {
    console.error("[enquiry] SMTP alert failed", err instanceof Error ? err.message : err);
    return false;
  }
}

async function toWebhook(lead: Lead, url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "x-ridesaudi-secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
