"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { createManualBooking, findOpenBooking, updateBooking } from "@/server/services/bookings";
import { crmPickupTime } from "@/lib/quotation";
import { addNote, getInquiry } from "@/server/services/crm";

export type NewBookingState = { error?: string; fields?: Record<string, string>; duplicate?: { id: string; reference: string; canUpdate?: boolean } };

const ymd = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");
const hm = z.string().regex(/^\d{2}:\d{2}$/, "Enter a time like 09:00");
const count = (max: number) => z.coerce.number().int().min(0).max(max);

const schema = z.object({
  name: z.string().trim().min(2, "Enter the customer's name").max(120),
  phone: z.string().trim().max(40),
  email: z.string().trim().email("Enter a valid email").max(200).or(z.literal("")),
  pickup: z.string().trim().min(2, "Enter the pickup").max(200),
  dropoff: z.string().trim().min(2, "Enter the destination").max(200),
  pickupDate: ymd,
  pickupTime: crmPickupTime,
  tripType: z.enum(["one_way", "round_trip"]),
  returnDate: ymd.or(z.literal("")),
  returnTime: hm.or(z.literal("")),
  adults: count(60).refine((n) => n >= 1, "At least 1 passenger"),
  children: count(60),
  largeBags: count(60),
  smallBags: count(60),
  vehiclePref: z.string().trim().max(120),
  flightNo: z.string().trim().max(30),
  customerNotes: z.string().trim().max(2000),
  price: z.string().trim().regex(/^(\d{1,9}(\.\d{1,2})?)?$/, "Enter an amount like 3000").or(z.literal("")),
  payment: z.string().trim().max(20),
  locale: z.enum(["en", "ar"]),
  pastedText: z.string().max(12000),
});

export async function addBooking(_: NewBookingState, form: FormData): Promise<NewBookingState> {
  const me = await requireAdmin();
  const p = schema.safeParse(Object.fromEntries([...schema.keyof().options].map((k) => [k, form.get(k) ?? ""])));
  if (!p.success) {
    const fields: Record<string, string> = {};
    for (const i of p.error.issues) fields[String(i.path[0])] ??= i.message;
    return { error: "Please fix the highlighted fields.", fields };
  }
  const d = p.data;
  if (!d.phone && !d.email) return { error: "Add a phone number or an email so you can reach the customer.", fields: { phone: "Phone or email needed" } };
  if (d.tripType === "round_trip" && (!d.returnDate || d.returnDate < d.pickupDate)) return { error: "Choose a return date on or after the pickup date.", fields: { returnDate: "Return date needed" } };
  let id: string;
  const mode = form.get("mode");
  try {
    if (mode === "update") {
      const existing = z.string().uuid().safeParse(form.get("existingId"));
      const cur = existing.success ? await getInquiry(existing.data) : null;
      // Only the booking that really matches this customer and day may be changed from here.
      const match = await findOpenBooking(d);
      if (!cur || match?.id !== cur.inquiry.id) return { error: "That booking has changed. Open it and edit it there." };
      const i = cur.inquiry;
      await updateBooking(i.id, {
        name: d.name, email: d.email || cur.customer.email, phone: d.phone || cur.customer.phone, pickup: d.pickup, dropoff: d.dropoff, pickupDate: d.pickupDate, pickupTime: d.pickupTime,
        tripType: d.tripType, returnDate: d.returnDate || null, returnTime: d.returnTime || null, adults: d.adults, children: d.children, largeBags: d.largeBags, smallBags: d.smallBags,
        vehiclePref: d.vehiclePref || i.vehiclePref, flightNo: d.flightNo || i.flightNo, customerNotes: d.customerNotes || i.customerNotes,
      }, me);
      if (d.pastedText.trim()) await addNote(i.id, `Pasted details:\n${d.pastedText.trim()}`.slice(0, 8000), me);
      id = i.id;
    } else {
    if (mode !== "new") {
      const open = await findOpenBooking(d);
      if (open) return { error: `This customer already has ${open.reference} for that day.`, duplicate: { ...open, canUpdate: true } };
    }
    const r = await createManualBooking({
      name: d.name, phone: d.phone, email: d.email || undefined, pickup: d.pickup, dropoff: d.dropoff, pickupDate: d.pickupDate, pickupTime: d.pickupTime,
      tripType: d.tripType, returnDate: d.returnDate || undefined, returnTime: d.returnTime || undefined, adults: d.adults, children: d.children,
      largeBags: d.largeBags, smallBags: d.smallBags, vehiclePref: d.vehiclePref || undefined, flightNo: d.flightNo || undefined,
      customerNotes: d.customerNotes || undefined, locale: d.locale, pastedText: d.pastedText.trim() || undefined,
    }, me);
    if (r.duplicate) return { error: `This looks like a booking you already added (${r.reference}).`, duplicate: { id: r.id, reference: r.reference } };
    id = r.id;
    }
  } catch {
    return { error: "Could not save the booking. Please try again." };
  }
  const qs = new URLSearchParams({ added: "1", ...(d.price ? { price: d.price } : {}), ...(d.payment ? { pay: d.payment } : {}), ...(d.vehiclePref ? { vehicle: d.vehiclePref } : {}) });
  redirect(`/admin/inquiries/${id}/?${qs}`);
}
