import type { InquiryStatus } from "./quotation";

/**
 * Lead funnel stages after the website enquiry, decided by staff in the CRM (never by a page event):
 *  - qualified_lead    : staff are working on a real request (checking availability or later)
 *  - quotation_sent    : a price was sent to the customer
 *  - booking_confirmed : the customer accepted and the trip is booked
 *  - ride_completed    : the trip happened
 * Stages are cumulative: an enquiry moved straight from "new" to "booked" also counts as qualified and quoted.
 * Lost, cancelled, "contacted", "waiting for details" and "follow up" never create a stage on their own.
 */
export const LEAD_STAGES = ["qualified_lead", "quotation_sent", "booking_confirmed", "ride_completed"] as const;
export type LeadStage = (typeof LEAD_STAGES)[number];

const RANK: Partial<Record<InquiryStatus, number>> = {
  checking_availability: 1,
  preparing_quotation: 1,
  quotation_sent: 2,
  accepted: 3,
  booked: 3,
  driver_assigned: 3,
  completed: 4,
};

export function stagesFor(status: InquiryStatus): LeadStage[] {
  return LEAD_STAGES.slice(0, RANK[status] ?? 0);
}

/** Stages this status implies that were not sent before, in funnel order. */
export function pendingStages(status: InquiryStatus, alreadySent: readonly string[]): LeadStage[] {
  return stagesFor(status).filter((s) => !alreadySent.includes(s));
}
