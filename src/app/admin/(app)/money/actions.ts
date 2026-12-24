"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { setDriverCost } from "@/server/services/money";
import { driverCostInput } from "@/lib/profit";

export type MoneyState = { ok?: string; error?: string; at?: number };

/** Saves the driver price only. Profit is worked out from it, so it is never sent or stored. Empty clears it. */
export async function saveDriverCost(_: MoneyState, form: FormData): Promise<MoneyState> {
  const me = await requireAdmin();
  const id = z.string().uuid().safeParse(form.get("id"));
  const cost = driverCostInput.safeParse(form.get("driverCost") ?? "");
  if (!id.success) return { error: "Unknown booking.", at: Date.now() };
  if (!cost.success) return { error: cost.error.issues[0].message, at: Date.now() };
  try { await setDriverCost(id.data, cost.data || null, me); } catch { return { error: "Could not save the driver price.", at: Date.now() }; }
  revalidatePath("/admin", "layout");
  return { ok: cost.data ? "Driver price saved." : "Driver price removed.", at: Date.now() };
}
