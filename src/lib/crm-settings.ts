import { z } from "zod";
import { PAYMENT_KEYS } from "./quotation";

/**
 * CRM settings, stored as one JSON row in system_settings (key "crm"). Everything has a safe default so the CRM works
 * before anything is configured. Links are only ever https URLs that staff typed in.
 */
const httpsUrl = z.string().trim().max(500).refine((v) => v === "" || /^https:\/\/[^\s]+$/i.test(v), "Use a full https:// link");
const emailList = z.string().trim().max(500).refine(
  (v) => v === "" || v.split(/[,;\s]+/).filter(Boolean).every((e) => /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(e)),
  "Use valid email addresses separated by commas",
);

export const crmSettingsInput = z.object({
  /** Link button in the thank-you email (e.g. the Trust Wallet link). Empty = no button. */
  thankYouLinkUrl: httpsUrl,
  thankYouLinkLabel: z.string().trim().max(60),
  thankYouNote: z.string().trim().max(600),
  /** Public review link. Empty = the thank-you email asks for a reply instead. */
  reviewUrl: httpsUrl,
  /** Blind copy of every customer email (quotation, receipt, thank-you). Empty = the ADMIN_NOTIFY_EMAIL address. */
  bccEmails: emailList,
  defaultValidDays: z.coerce.number().int().min(1).max(30),
  defaultPayment: z.enum(PAYMENT_KEYS),
  /** Ride reminders to the team: on/off, who gets them (empty = ADMIN_NOTIFY_EMAIL) and how many hours before the last one goes. */
  remindersOn: z.boolean(),
  reminderEmails: emailList,
  reminderHours: z.coerce.number().int().min(1).max(12),
  /** Send the receipt and the thank-you email by themselves when a trip is completed. */
  autoSendOnComplete: z.boolean(),
});
export type CrmSettings = z.infer<typeof crmSettingsInput>;

export const DEFAULT_SETTINGS: CrmSettings = {
  thankYouLinkUrl: "",
  thankYouLinkLabel: "Our link",
  thankYouNote: "",
  reviewUrl: "",
  bccEmails: "",
  defaultValidDays: 2,
  defaultPayment: "cash",
  remindersOn: true,
  reminderEmails: "",
  reminderHours: 3,
  autoSendOnComplete: true,
};

export const splitEmails = (v: string) => v.split(/[,;\s]+/).map((x) => x.trim()).filter(Boolean);
