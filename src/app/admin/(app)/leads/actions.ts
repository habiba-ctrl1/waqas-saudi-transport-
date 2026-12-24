"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { closeLeads, logContact, sendSorryEmail, undoPriceSent } from "@/server/services/leads";
import { setFollowUp } from "@/server/services/bookings";
import { addDays, ksaToday } from "@/lib/quotation";

export type LeadResult = { ok: boolean; text: string };
const uuid = z.string().uuid();
const amountInput = z.string().trim().regex(/^\d{1,9}(\.\d{1,2})?$/).refine((v) => Number(v) > 0);
const refresh = () => revalidatePath("/admin", "layout");

/** Called right after staff open WhatsApp or email, or press "Already sent". */
export async function contacted(id: string, kind: string, amount?: string): Promise<LeadResult> {
  const me = await requireAdmin();
  const uid = uuid.safeParse(id), k = z.enum(["price", "follow", "past_price", "past_silent", "hello"]).safeParse(kind);
  const a = amount ? amountInput.safeParse(amount) : null;
  if (!uid.success || !k.success) return { ok: false, text: "Unknown enquiry." };
  if (a && !a.success) return { ok: false, text: "Enter an amount like 900." };
  try { await logContact(uid.data, k.data, a?.data ?? null, me); } catch { return { ok: false, text: "Could not save this. Try again." }; }
  refresh();
  return { ok: true, text: k.data === "price" ? "Saved: price sent." : "Saved: message sent." };
}

/** Sends the email straight away (no mail app opens). */
export async function sorryEmail(id: string, checked: boolean): Promise<LeadResult> {
  const me = await requireAdmin();
  const uid = uuid.safeParse(id);
  if (!uid.success) return { ok: false, text: "Unknown enquiry." };
  try {
    const r = await sendSorryEmail(uid.data, checked === true, me);
    refresh();
    if (r.status === "accepted") return { ok: true, text: "Sorry email sent." };
    return { ok: false, text: r.status === "skipped" ? `Not sent: ${r.reason}.` : r.status === "duplicate" ? "This email was already sent." : "The email could not be sent. Use WhatsApp, or try again." };
  } catch { return { ok: false, text: "Could not finish this. Check the booking history before trying again." }; }
}

export async function notSent(id: string): Promise<LeadResult> {
  const me = await requireAdmin();
  const uid = uuid.safeParse(id);
  if (!uid.success) return { ok: false, text: "Unknown enquiry." };
  try { await undoPriceSent(uid.data, me); } catch { return { ok: false, text: "Could not save this. Try again." }; }
  refresh();
  return { ok: true, text: "Moved back to Send price." };
}

export async function remindIn(id: string, days: number): Promise<LeadResult> {
  const me = await requireAdmin();
  const uid = uuid.safeParse(id), n = z.number().int().min(1).max(60).safeParse(days);
  if (!uid.success || !n.success) return { ok: false, text: "Unknown enquiry." };
  const date = addDays(ksaToday(), n.data);
  try { await setFollowUp(uid.data, date, me); } catch { return { ok: false, text: "Could not save this. Try again." }; }
  refresh();
  return { ok: true, text: `You will be reminded on ${date}.` };
}

export async function closeMany(ids: string[]): Promise<LeadResult> {
  const me = await requireAdmin();
  const list = z.array(uuid).min(1).max(500).safeParse(ids);
  if (!list.success) return { ok: false, text: "Select at least one enquiry." };
  try {
    const n = await closeLeads(list.data, me);
    refresh();
    return { ok: true, text: `${n} closed. They stay in Bookings under Cancelled / lost.` };
  } catch { return { ok: false, text: "Could not close them. Try again." }; }
}
