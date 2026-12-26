import { z } from "zod";

/**
 * Quotation input entered by staff in the CRM. Prices are NEVER computed or shown publicly: the amount is typed by
 * an admin after checking availability and supplier cost.
 */
export const CURRENCIES = ["SAR"] as const;

/** How the customer pays. `term` is the line printed in the quotation terms, `receipt` the label on the receipt. */
export const PAYMENT_METHODS = {
  cash: { label: "Cash on pickup", term: "Payment: cash on pickup.", receipt: "Cash" },
  link: { label: "Payment link", term: "Payment: by payment link sent by RideSaudi.", receipt: "Payment link" },
  stc_pay: { label: "STC Pay", term: "Payment: by STC Pay.", receipt: "STC Pay" },
  bank: { label: "Bank transfer", term: "Payment: by bank transfer.", receipt: "Bank transfer" },
  crypto: { label: "Crypto (Trust Wallet)", term: "Payment: by crypto transfer (details sent on request).", receipt: "Crypto" },
} as const;
export type PaymentMethod = keyof typeof PAYMENT_METHODS;
export const PAYMENT_KEYS = Object.keys(PAYMENT_METHODS) as [PaymentMethod, ...PaymentMethod[]];
const method = (m?: string | null): PaymentMethod => (m && m in PAYMENT_METHODS ? (m as PaymentMethod) : "cash");
export const paymentLabel = (m?: string | null) => PAYMENT_METHODS[method(m)].label;
export const paymentReceiptLabel = (m?: string | null) => PAYMENT_METHODS[method(m)].receipt;

export const quotationInput = z.object({
  vehicle: z.string().trim().min(2, "Enter the vehicle").max(120),
  amount: z.string().trim()
    .regex(/^\d{1,9}(\.\d{1,2})?$/, "Enter an amount like 450 or 450.50")
    .refine((v) => Number(v) > 0, "Amount must be more than 0"),
  currency: z.enum(CURRENCIES).default("SAR"),
  validUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a validity date"),
  paymentMethod: z.enum(PAYMENT_KEYS).default("cash"),
  inclusions: z.string().trim().max(2000).optional().default(""),
  exclusions: z.string().trim().max(2000).optional().default(""),
  notes: z.string().trim().max(2000).optional().default(""),
});
export type QuotationInput = z.infer<typeof quotationInput>;

/** Today's date in Saudi Arabia (UTC+3, no DST) as YYYY-MM-DD. */
export const ksaToday = (now = new Date()) => new Date(now.getTime() + 3 * 3600_000).toISOString().slice(0, 10);
export const addDays = (ymd: string, n: number) => {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Pickup time from a CRM form: empty means not agreed yet and is stored as "TBC", like website requests without a time. */
export const crmPickupTime = z.preprocess((v) => v || "TBC", z.string().regex(/^(([01]\d|2[0-3]):[0-5]\d|TBC)$/, "Enter a time like 09:00, or leave it empty"));

/** Validity must be today or later (Saudi date). */
export function checkValidity(validUntil: string, now = new Date()): string | null {
  return validUntil < ksaToday(now) ? "Validity cannot be in the past" : null;
}

/**
 * Starting text for a new quotation. Empty on purpose: the PDF prints "Included" / "Not included" only when staff
 * type something. Owner-confirmed terms only (src/content/legal.ts: 24h free cancellation, payment by link / STC Pay / cash).
 */
export const DEFAULT_INCLUSIONS = "";
export const DEFAULT_EXCLUSIONS = "";
/** Terms printed on every quotation; the payment line is added per quotation from its payment method. */
export const QUOTE_TERMS = [
  "This quotation is subject to vehicle availability at the time of confirmation.",
  "Free cancellation up to 24 hours before pickup.",
];
export const quoteTerms = (paymentMethod?: string | null) => [...QUOTE_TERMS, PAYMENT_METHODS[method(paymentMethod)].term];

export const money = (amount: string | number, currency = "SAR") =>
  `${currency} ${Number(amount).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

/** CRM status groups for the list tabs. Values are inquiry_status enum members. */
export const STATUS_GROUPS = {
  new: ["new"],
  pending: ["contacted", "waiting_for_details", "checking_availability", "preparing_quotation"],
  quoted: ["quotation_sent", "follow_up_required"],
  confirmed: ["accepted", "booked", "driver_assigned"],
  completed: ["completed"],
  cancelled: ["lost", "cancelled"],
} as const;
export type StatusGroup = keyof typeof STATUS_GROUPS;
export const GROUP_LABEL: Record<StatusGroup, string> = {
  new: "New", pending: "Pending quotation", quoted: "Quotation sent", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled / lost",
};
export const INQUIRY_STATUSES = [
  "new", "contacted", "waiting_for_details", "checking_availability", "preparing_quotation",
  "quotation_sent", "follow_up_required", "accepted", "booked", "driver_assigned", "completed", "lost", "cancelled",
] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];
export const statusLabel = (s: string) => s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

/** Pipeline stages for the board and the stepper on a booking. */
export const STAGES: { key: StatusGroup; label: string; hint: string }[] = [
  { key: "new", label: "New", hint: "Just received" },
  { key: "pending", label: "Quoting", hint: "Checking availability and price" },
  { key: "quoted", label: "Quoted", hint: "Waiting for the customer" },
  { key: "confirmed", label: "Confirmed", hint: "Customer said yes" },
  { key: "completed", label: "Completed", hint: "Trip done and paid" },
];
/** Status a booking gets when it is dropped on a board column. */
export const STAGE_STATUS: Record<StatusGroup, InquiryStatus> = {
  new: "new", pending: "preparing_quotation", quoted: "quotation_sent", confirmed: "booked", completed: "completed", cancelled: "cancelled",
};
export const stageOf = (status: string): StatusGroup =>
  (Object.keys(STATUS_GROUPS) as StatusGroup[]).find((g) => (STATUS_GROUPS[g] as readonly string[]).includes(status)) ?? "new";
