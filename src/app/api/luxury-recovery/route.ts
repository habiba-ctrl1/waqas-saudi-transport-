import { createHash } from "node:crypto";
import { after, NextResponse } from "next/server";
import { LUXURY_SERVICE_KEY, luxurySummary, placeLine, sanitizeLuxury, validateLuxury, vehicleLine } from "@/lib/luxury-recovery";
import { emptyEnquiry } from "@/lib/enquiry";
import { sendInquiryAck } from "@/server/email/inquiry-emails";
import { deliverLead, logUndelivered } from "@/lib/deliver";
import { rateLimit } from "@/lib/rate-limit";
import { SITE_URL } from "@/lib/site";
import { createInquiry } from "@/server/services/inquiry";
import { allow } from "@/server/services/ratelimit";
import { errorDetail } from "@/lib/error-detail";

export const runtime = "nodejs";

const MIN_FILL_MS = 3000;
const MAX_BODY = 10_000;

/**
 * Luxury & exotic car recovery enquiry. Same guarantees as /api/heavy-quote: the inquiries table is the system of
 * record (serviceKey `luxury_car_recovery`, status "new"), the RS-YYMM-NNNN reference is issued, the alert email
 * goes through the shared lead channel, and success is never faked.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(SITE_URL).origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const text = await request.text();
  if (text.length > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
  let d;
  try {
    d = sanitizeLuxury(JSON.parse(text));
  } catch {
    d = null;
  }
  if (!d) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (d.website || !d.startedAt || Date.now() - d.startedAt < MIN_FILL_MS) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const errors = validateLuxury(d);
  if (Object.keys(errors).length) return NextResponse.json({ error: "validation", fields: errors }, { status: 422 });

  const summary = luxurySummary(d);
  const pickup = placeLine(d.pickupCity, d.pickupLocation);
  const dropoff = placeLine(d.dropoffCity, d.dropoffLocation);
  const vehicle = vehicleLine(d);
  let reference: string | undefined;
  let duplicate = false;
  let stored = false;
  let inquiryId: string | undefined;
  let returning = false;

  if (process.env.DATABASE_URL) {
    try {
      const subject = (d.email || d.phone).toLowerCase();
      if (!(await allow("enq-ip", ip, 8, 600)) || !(await allow("enq-contact", subject, 5, 3600))) {
        return NextResponse.json({ error: "rate_limited" }, { status: 429 });
      }
      const result = await createInquiry({
        name: d.name, phone: d.phone, email: d.email || undefined, serviceKey: LUXURY_SERVICE_KEY,
        pickup, dropoff, pickupDate: d.date, pickupTime: "", vehiclePref: vehicle,
        customerNotes: d.notes || undefined, locale: d.locale, sourcePage: d.source,
        specialRequirements: summary, dedupeExtra: [LUXURY_SERVICE_KEY, vehicle, d.method].join("|").toLowerCase(),
        attribution: d.attribution, source: "website",
      }, { ipHash: createHash("sha256").update(ip + (process.env.IP_HASH_SALT || "")).digest("hex").slice(0, 32) });
      reference = result.reference;
      duplicate = result.duplicate;
      inquiryId = result.id;
      returning = !!result.returning;
      stored = true;
      if (!duplicate && d.email) {
        const job = () => sendInquiryAck(result.id, d.email, {
          reference: result.reference, name: d.name, pickup, dropoff, date: d.date, time: "", passengers: 0, locale: d.locale, load: vehicle,
        }).catch(() => undefined);
        try { after(job); } catch { await job(); }
      }
    } catch (err) {
      console.error("[luxury-recovery] database write failed:", errorDetail(err));
    }
  }

  let other = { configured: false, delivered: false };
  if (!duplicate) {
    const lead = {
      ...emptyEnquiry(),
      service: LUXURY_SERVICE_KEY, pickup, dropoff, date: d.date, time: "", passengers: "", luggage: "", childSeats: "",
      vehicle, name: d.name, phone: d.phone, email: d.email, notes: [summary, d.notes].filter(Boolean).join("\n\n"),
      consent: true, locale: d.locale, source: d.source, attribution: d.attribution, receivedAt: new Date().toISOString(),
    };
    const line = "complete details. Ask for: photos on WhatsApp.";
    const send = () => deliverLead(lead, { complete: true, line, tag: "LUXURY" }, { reference, inquiryId, returning });
    if (stored) {
      const job = () => send().then((r) => { if (r.configured && !r.delivered) console.error("[luxury-recovery] alert email failed for", reference); }).catch((e) => console.error("[luxury-recovery] alert email failed for", reference, errorDetail(e)));
      try { after(job); } catch { await job(); }
    } else {
      other = await send();
    }
  }

  if (stored || other.delivered) {
    return NextResponse.json({ ok: true, ...(reference ? { reference } : {}), ...(duplicate ? { duplicate: true } : {}) });
  }
  logUndelivered({ ...d, receivedAt: new Date().toISOString() });
  if (!process.env.DATABASE_URL && !other.configured) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
}
