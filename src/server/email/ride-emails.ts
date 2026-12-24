import "server-only";
import { CONTACT } from "@/config/contact";
import { prettyDate, prettyTime, waLink, driverMessage } from "@/lib/messages";
import { timeLeft, type ReminderKind, type RideLeg } from "@/lib/reminders";
import { SITE_URL } from "@/lib/site";
import type { schema } from "../db/client";
import { copyRecipients } from "./crm-emails";
import { emailConfig, sendEmail, type SendOutcome } from "./send";
import { esc, layout, linkButton, row, type Rendered } from "./templates";

type Inquiry = typeof schema.inquiries.$inferSelect;
type Customer = typeof schema.customers.$inferSelect;
type Ride = { inquiry: Inquiry; customer: Customer; leg: RideLeg };

/** Reminder to the team (never to the customer): what is coming, whether a driver is set, and one-tap links. */
export function rideReminderEmail({ inquiry: i, customer: c, leg, kind, now }: Ride & { kind: ReminderKind; now: Date }): Rendered {
  const back = leg.leg === "return";
  const [from, to] = back ? [i.dropoff, i.pickup] : [i.pickup, i.dropoff];
  const date = prettyDate(back ? i.returnDate! : i.pickupDate);
  const time = leg.timeKnown ? prettyTime(back ? i.returnTime! : i.pickupTime) : "NOT SET: ask the customer";
  const left = timeLeft(leg.at, now);
  const rows: [string, string][] = [
    ["Booking", i.reference], ["Ride", `${from} to ${to}${back ? " (return)" : ""}`], ["Date", date], ["Pickup time", time],
    ["Customer", c.name], ["Phone", c.phone || "-"], ["Vehicle", i.vehicleModel || i.vehiclePref || "-"],
    ...(i.flightNo ? [["Flight", i.flightNo] as [string, string]] : []),
    ["Driver", i.driverName ? `${i.driverName}${i.driverPhone ? `, ${i.driverPhone}` : ""}` : "NOT ASSIGNED YET"],
  ];
  const crm = `${SITE_URL.replace(/\/$/, "")}/admin/inquiries/${i.id}/`;
  const wa = waLink(c.phone, `Hello ${c.name}, this is RideSaudi about your ride from ${from} to ${to} on ${date}.`);
  const drv = i.driverName ? waLink(i.driverPhone, driverMessage(i, c, null)) : null;
  const warn = i.driverName ? "" : `<p style="background:#fef3c7;color:#78350f;padding:10px 14px;border-radius:6px"><b>No driver is assigned.</b> Open the booking and choose one.</p>`;
  const html = layout({
    title: "Ride reminder",
    bodyHtml: `<h2 style="margin:0 0 12px;font-size:18px">${kind === "hours" ? "Ride starting soon" : "Upcoming ride"}: ${leg.timeKnown ? esc(left) : esc(date)}</h2>${warn}
<table role="presentation" cellpadding="0" cellspacing="0">${rows.map(([k, v]) => row(k, v)).join("")}</table>
${linkButton(crm, "Open the booking")}
<p>${[wa ? `<a href="${esc(wa)}">WhatsApp the customer</a>` : "", drv ? `<a href="${esc(drv)}">WhatsApp the driver</a>` : ""].filter(Boolean).join(" &nbsp;·&nbsp; ")}</p>`,
  });
  const text = [`Ride reminder (${left})`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Open the booking: ${crm}`].join("\n");
  return { subject: `${i.driverName ? "" : "[NO DRIVER] "}Ride ${leg.timeKnown ? left : `on ${date}`}: ${from} to ${to}, ${c.name}`, html, text };
}

export async function sendRideReminderEmail(p: Ride & { to: string[]; kind: ReminderKind; now: Date; key: string }): Promise<SendOutcome> {
  const m = rideReminderEmail(p);
  return sendEmail({ template: "ride_reminder", to: p.to[0], bcc: p.to.slice(1), subject: m.subject, html: m.html, text: m.text, relatedType: "inquiry", relatedId: p.inquiry.id, idempotencyKey: p.key });
}

/** Driver and vehicle details to the customer, sent when staff press the button. */
export function driverDetailsEmail(i: Inquiry, c: Pick<Customer, "name">, bookingRef: string): Rendered {
  const when = `${prettyDate(i.pickupDate)}, ${prettyTime(i.pickupTime)}`;
  const rows: [string, string][] = [["Booking", bookingRef], ["Ride", `${i.pickup} to ${i.dropoff}`], ["Pickup", when], ["Driver", i.driverName || "-"],
    ...(i.driverPhone ? [["Driver's phone", i.driverPhone] as [string, string]] : []), ...(i.vehicleModel ? [["Vehicle", i.vehicleModel] as [string, string]] : []), ...(i.vehiclePlate ? [["Plate", i.vehiclePlate] as [string, string]] : [])];
  const en = `<h2 style="margin:0 0 12px;font-size:18px">Hello ${esc(c.name)}, your driver is assigned</h2>
<table role="presentation" cellpadding="0" cellspacing="0">${rows.map(([k, v]) => row(k, v)).join("")}</table>
<p>For any change, message us on WhatsApp <span dir="ltr">+${CONTACT.whatsapp}</span> and quote <b>${esc(bookingRef)}</b>.</p>`;
  const ar = i.locale === "ar";
  const rowsAr: [string, string][] = [["رقم الحجز", bookingRef], ["الرحلة", `${i.pickup} إلى ${i.dropoff}`], ["الموعد", `${i.pickupDate} ${i.pickupTime}`], ["السائق", i.driverName || "-"],
    ...(i.driverPhone ? [["جوال السائق", i.driverPhone] as [string, string]] : []), ...(i.vehicleModel ? [["المركبة", i.vehicleModel] as [string, string]] : []), ...(i.vehiclePlate ? [["اللوحة", i.vehiclePlate] as [string, string]] : [])];
  const arb = `<div dir="rtl" style="text-align:right"><h2 style="margin:0 0 12px;font-size:18px">مرحبًا ${esc(c.name)}، تم تعيين السائق لرحلتك</h2>
<table role="presentation" cellpadding="0" cellspacing="0">${rowsAr.map(([k, v]) => row(k, v)).join("")}</table>
<p>لأي تعديل راسلنا على واتساب <span dir="ltr">+${CONTACT.whatsapp}</span> مع ذكر الرقم ${esc(bookingRef)}.</p></div>`;
  const text = [...(ar ? [`مرحبًا ${c.name}، تم تعيين السائق لرحلتك.`, ...rowsAr.map(([k, v]) => `${k}: ${v}`), "", "----------", ""] : []),
    `Hello ${c.name}, your driver is assigned.`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `For any change, WhatsApp +${CONTACT.whatsapp} quoting ${bookingRef}.`].join("\n");
  return { subject: `Your driver for ${i.pickup} to ${i.dropoff} – ${bookingRef}`, html: layout({ title: "Your driver", bodyHtml: ar ? `${arb}<hr style="border:0;border-top:1px solid #dde3ec;margin:20px 0">${en}` : en }), text };
}

export async function sendDriverDetailsEmail(i: Inquiry, c: Customer, bookingRef: string, attemptKey: string): Promise<SendOutcome> {
  if (!c.email) return { status: "skipped", reason: "customer has no email address" };
  if (emailConfig().provider === "none") return { status: "skipped", reason: "EMAIL_PROVIDER is not configured" };
  const m = driverDetailsEmail(i, c, bookingRef);
  return sendEmail({ template: "driver_details", to: c.email, bcc: await copyRecipients(c.email), subject: m.subject, html: m.html, text: m.text, relatedType: "inquiry", relatedId: i.id, idempotencyKey: `driver:${i.id}:${attemptKey}` });
}
