import "server-only";
import { randomUUID } from "node:crypto";
import { and, desc, eq, ne } from "drizzle-orm";
import { db, schema } from "./db/client";
import { pendingStages } from "@/lib/lead-stages";
import { pageGroup } from "@/lib/analytics";

/**
 * Server-side GA4 events (Measurement Protocol) for things that happen in the CRM, not on the public site.
 * Needs NEXT_PUBLIC_GA_ID and GA4_API_SECRET (GA4 Admin → Data streams → Measurement Protocol API secrets).
 * Without them nothing is sent. Never includes names, phone numbers, emails or references.
 */
export async function sendPartnerApprovedEvent(category: string) {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const secret = process.env.GA4_API_SECRET;
  if (!id || !secret || !/^G-[A-Z0-9]{4,}$/.test(id)) return;
  await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${id}&api_secret=${encodeURIComponent(secret)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ client_id: `crm.${randomUUID()}`, events: [{ name: "partner_application_approved", params: { category: category.replace(/[^a-z_]/g, "").slice(0, 40) } }] }),
    signal: AbortSignal.timeout(5000),
  });
}

/**
 * Sends the CRM funnel stages (qualified_lead, quotation_sent, booking_confirmed, ride_completed) that an inquiry's
 * current status implies and that were not sent before. Each sent stage is logged as a "ga_stage" activity, so a
 * stage is sent at most once per inquiry, even if the status goes back and forth.
 *
 * Sent only for website enquiries that carried a GA4 browser id (attribution.ga_cid): the event then joins the same
 * GA4 user, so it is credited to the original source/campaign. Leads typed in by staff, test visits (?rs_test=1) and
 * visitors without the GA cookie are not sent; the CRM stays the source of truth for counts.
 * Never throws: analytics must not block a CRM action.
 */
export async function syncLeadStages(inquiryId: string) {
  try {
    const id = process.env.NEXT_PUBLIC_GA_ID;
    const secret = process.env.GA4_API_SECRET;
    if (!id || !secret || !/^G-[A-Z0-9]{4,}$/.test(id)) return;

    const [inq] = await db().select({ status: schema.inquiries.status, serviceKey: schema.inquiries.serviceKey, locale: schema.inquiries.locale })
      .from(schema.inquiries).where(eq(schema.inquiries.id, inquiryId)).limit(1);
    if (!inq) return;
    const acts = await db().select({ type: schema.inquiryActivities.type, meta: schema.inquiryActivities.meta })
      .from(schema.inquiryActivities).where(eq(schema.inquiryActivities.inquiryId, inquiryId));
    const created = acts.find((a) => a.type === "created");
    const attr = (created?.meta as { attribution?: Record<string, string> } | null)?.attribution ?? {};
    const cid = attr.ga_cid;
    if (!cid || !/^\d{4,20}\.\d{6,12}$/.test(cid)) return;

    const sent = acts.filter((a) => a.type === "ga_stage").map((a) => String((a.meta as { stage?: string } | null)?.stage ?? ""));
    const todo = pendingStages(inq.status, sent);
    if (!todo.length) return;

    // Value only on booking/completion: the accepted quotation, else the latest one that was not cancelled.
    const [quote] = await db().select({ amount: schema.quotations.amount, currency: schema.quotations.currency, status: schema.quotations.status })
      .from(schema.quotations).where(and(eq(schema.quotations.inquiryId, inquiryId), ne(schema.quotations.status, "cancelled")))
      .orderBy(desc(schema.quotations.createdAt)).limit(1);
    const clean = (v: string | undefined, n = 100) => (v ?? "").replace(/[^\w.\-/ ]/g, "").slice(0, n);
    const base = {
      service: clean(inq.serviceKey ?? "", 40),
      language: inq.locale === "ar" ? "ar" : "en",
      page_group: attr.landing ? pageGroup(attr.landing) : "other",
      landing_page: clean(attr.landing),
      lead_source: clean(attr.utm_source || attr.referrer || (attr.gclid ? "google" : "") || "direct"),
      lead_medium: clean(attr.utm_medium || (attr.gclid ? "cpc" : attr.referrer ? "referral" : "none")),
      lead_campaign: clean(attr.utm_campaign),
    };
    const events = todo.map((stage) => {
      const amount = quote ? Number(quote.amount) : NaN;
      const money = (stage === "booking_confirmed" || stage === "ride_completed") && Number.isFinite(amount) && amount > 0
        ? { value: amount, currency: (quote!.currency || "SAR").slice(0, 3) } : {};
      return { name: stage, params: { ...base, ...money } };
    });

    const res = await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${id}&api_secret=${encodeURIComponent(secret)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ client_id: cid, events }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return;
    await db().insert(schema.inquiryActivities).values(
      todo.map((stage) => ({ inquiryId, type: "ga_stage", summary: `Sent to GA4: ${stage}`, meta: { stage } })),
    );
  } catch {
    /* analytics must never break the CRM */
  }
}
