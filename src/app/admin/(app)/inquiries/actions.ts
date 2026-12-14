"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { setInquiryStatus } from "@/server/services/crm";
import { STAGE_STATUS, type StatusGroup } from "@/lib/quotation";

/** Board drag-and-drop: move a booking to the status that belongs to the column it was dropped on. */
export async function moveCard(id: string, stage: StatusGroup): Promise<{ ok: boolean; error?: string }> {
  const me = await requireAdmin();
  const uid = z.string().uuid().safeParse(id);
  const status = STAGE_STATUS[stage];
  if (!uid.success || !status) return { ok: false, error: "Invalid move." };
  if (stage === "completed") return { ok: false, error: "Open the booking and record the payment to complete a trip (that issues the receipt)." };
  try {
    await setInquiryStatus(uid.data, status, me);
  } catch {
    return { ok: false, error: "Could not move the booking." };
  }
  revalidatePath("/admin/inquiries/");
  revalidatePath("/admin/dashboard/");
  return { ok: true };
}

const QUICK = { progress: "contacted", proceed: "booked", drop: "lost" } as const;

/** One-click mark from the bookings list: in progress, proceeding (booked) or not proceeding (lost). */
export async function quickMark(id: string, mark: keyof typeof QUICK): Promise<{ ok: boolean; error?: string }> {
  const me = await requireAdmin();
  const uid = z.string().uuid().safeParse(id);
  const status = QUICK[mark];
  if (!uid.success || !status) return { ok: false, error: "Invalid request." };
  try {
    await setInquiryStatus(uid.data, status, me);
  } catch {
    return { ok: false, error: "Could not update the status." };
  }
  revalidatePath("/admin/inquiries/");
  revalidatePath("/admin/dashboard/");
  return { ok: true };
}
