import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { getInquiry } from "@/server/services/crm";
import { ksaToday, stageOf } from "@/lib/quotation";
import { driverMessage, prettyDate, prettyTime, type MsgBooking } from "@/lib/messages";
import { Icon } from "../../_ui/icons";
import { Toaster } from "../../_ui/ui";
import { SendForm } from "./form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Send WhatsApp" };

/** One-screen page for the phone, opened from the alert email or a CRM button: price, ready message, WhatsApp Business. */
export default async function SendPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ to?: string; leg?: string }> }) {
  await requireAdmin();
  const { id } = await params, sp = await searchParams;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const d = await getInquiry(id);
  if (!d) notFound();
  const { inquiry: i, customer: c } = d;
  const toDriver = sp.to === "driver" && !!i.driverPhone;
  const b: MsgBooking = sp.leg === "return" && i.returnDate
    ? { ...i, pickup: i.dropoff, dropoff: i.pickup, pickupDate: i.returnDate, pickupTime: i.returnTime ?? "TBC" } : i;
  const past = b.pickupDate < ksaToday();
  const open = ["new", "pending", "quoted"].includes(stageOf(i.status));
  // The "sorry, we were late" text is sent only from the Smart inbox, which first checks that nobody answered this customer.
  const kind = !open ? "hello" as const : past ? (i.priceSentAt ? "past_price" as const : "hello" as const) : i.priceSentAt ? "follow" as const : "price" as const;
  // Only the fields the message needs go to the browser; the driver price stays on the server.
  const booking: MsgBooking = {
    reference: b.reference, pickup: b.pickup, dropoff: b.dropoff, pickupDate: b.pickupDate, pickupTime: b.pickupTime, tripType: b.tripType, returnDate: b.returnDate, returnTime: b.returnTime,
    adults: b.adults, children: b.children, largeBags: b.largeBags, smallBags: b.smallBags, vehiclePref: b.vehiclePref, locale: b.locale,
  };
  const people = b.adults + b.children;
  return (
    <main className="send-page">
      <Link href={`/admin/inquiries/${i.id}/`} className="btn soft sm">← Open the booking</Link>
      <section className="card rise send-head">
        <small>{i.reference}{toDriver ? " · message to the driver" : ""}</small>
        <h1 dir="auto">{toDriver ? i.driverName : c.name}</h1>
        <p className="send-route"><bdi>{b.pickup}</bdi> → <bdi>{b.dropoff}</bdi></p>
        <p className="muted">{prettyDate(b.pickupDate)}, {prettyTime(b.pickupTime)} · {people} passenger{people === 1 ? "" : "s"}{b.vehiclePref ? ` · ${b.vehiclePref}` : ""}</p>
        {past && open && <span className="badge lost">Date passed</span>}
        {i.priceSentAt && <span className="badge accepted"><Icon.check />Price already given{i.priceSentAmount ? `: SAR ${Number(i.priceSentAmount).toLocaleString("en-US")}` : ""}</span>}
      </section>
      {past && open && !i.priceSentAt && !toDriver && <p className="hint">Never answered this customer? Send the sorry message from the <Link href="/admin/leads/?tab=past_silent">Smart inbox</Link>.</p>}
      <SendForm id={i.id} phone={toDriver ? i.driverPhone : c.phone} name={c.name} booking={booking} start={kind} open={open} past={past}
        amount={i.priceSentAmount ? String(Number(i.priceSentAmount)) : ""} fixed={toDriver ? driverMessage(i, c, null) : null} />
      <Toaster />
    </main>
  );
}
