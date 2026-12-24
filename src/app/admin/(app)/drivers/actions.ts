"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { AREA_KEYS } from "@/lib/places";
import { saveDriverRecord, setDriverActive } from "@/server/services/drivers";

export type DriverState = { ok?: string; error?: string; at?: number };
const input = z.object({
  name: z.string().trim().min(2, "Enter the driver's name").max(120),
  phone: z.string().trim().max(40), vehicleModel: z.string().trim().max(120), vehiclePlate: z.string().trim().max(30), notes: z.string().trim().max(500),
});

export async function saveDriverAction(_: DriverState, form: FormData): Promise<DriverState> {
  const me = await requireAdmin();
  const id = z.string().uuid().or(z.literal("")).safeParse(form.get("id") ?? "");
  const p = input.safeParse(Object.fromEntries(["name", "phone", "vehicleModel", "vehiclePlate", "notes"].map((k) => [k, form.get(k) ?? ""])));
  if (!id.success) return { error: "Unknown driver.", at: Date.now() };
  if (!p.success) return { error: p.error.issues[0].message, at: Date.now() };
  const d = p.data;
  const areas = form.getAll("areas").map(String).filter((a) => AREA_KEYS.includes(a));
  try {
    await saveDriverRecord(id.data || null, { name: d.name, phone: d.phone || null, vehicleModel: d.vehicleModel || null, vehiclePlate: d.vehiclePlate || null, notes: d.notes || null, areas }, me);
  } catch {
    return { error: "Could not save the driver.", at: Date.now() };
  }
  revalidatePath("/admin", "layout");
  return { ok: id.data ? "Driver updated." : `${d.name} added.`, at: Date.now() };
}

export async function toggleDriverAction(_: DriverState, form: FormData): Promise<DriverState> {
  const me = await requireAdmin();
  const id = z.string().uuid().safeParse(form.get("id"));
  if (!id.success) return { error: "Unknown driver.", at: Date.now() };
  const active = form.get("active") === "1";
  await setDriverActive(id.data, active, me);
  revalidatePath("/admin/drivers/");
  return { ok: active ? "Driver is active again." : "Driver hidden from new bookings.", at: Date.now() };
}
