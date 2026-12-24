/**
 * Post-trip review request (Phase 5 plan, docs/seo-cro-overhaul/PHASE-5-OFFSITE-LEADS.md, channel 4).
 *
 * Rules: ask once, after the trip, only real customers, no incentive for a positive review. The message goes out from
 * the admin's own WhatsApp (wa.me link); nothing is sent automatically. When no public review profile is configured
 * (src/config/company.ts reviewsUrl is null) the message asks for feedback by reply instead of linking anywhere.
 */
export const REVIEW_ACTIVITY = "review_request";

/** Booked trips whose last travel day (return date for a round trip) is today or earlier. */
export function reviewRequestDue(i: { status: string; pickupDate: string; returnDate?: string | null }, today: string): boolean {
  if (i.status !== "booked" && i.status !== "driver_assigned") return false;
  const last = i.returnDate && i.returnDate > i.pickupDate ? i.returnDate : i.pickupDate;
  return last <= today;
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] || name.trim();

export function reviewRequestMessage({ name, locale, reviewsUrl }: { name: string; locale?: string | null; reviewsUrl: string | null }): string {
  const n = firstName(name);
  if (locale === "ar") {
    return reviewsUrl
      ? `شكرًا لسفرك مع RideSaudi يا ${n}. إن كانت الرحلة جيدة فإن تقييمًا قصيرًا يساعد عائلات أخرى على إيجادنا: ${reviewsUrl} وإن لم يكن شيء على ما يرام فرد علينا هنا وسنصلحه.`
      : `شكرًا لسفرك مع RideSaudi يا ${n}. كيف كانت الرحلة؟ رأيك يهمنا، وإن لم يكن شيء على ما يرام فرد علينا هنا وسنصلحه.`;
  }
  return reviewsUrl
    ? `Thank you for travelling with RideSaudi, ${n}. If the trip went well, a short review helps other families find us: ${reviewsUrl} If anything was not right, reply here and we will fix it.`
    : `Thank you for travelling with RideSaudi, ${n}. How was the trip? Your feedback helps us, and if anything was not right, reply here and we will fix it.`;
}

/** wa.me link for a customer phone as stored in the CRM, or null when the number is unusable. */
export function reviewRequestHref(phone: string | null | undefined, text: string): string | null {
  const digits = (phone ?? "").replace(/\D/g, "").replace(/^00/, "");
  return digits.length >= 8 ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : null;
}
