"use client";
/* eslint-disable react-hooks/refs -- touched is only read inside event handlers and effects */
import Link from "next/link";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { parseBooking, REQUIRED_FIELDS } from "@/lib/booking-parser";
import { ksaToday, PAYMENT_METHODS } from "@/lib/quotation";
import { Icon } from "../../../_ui/icons";
import { toast } from "../../../_ui/ui";
import { addBooking, type NewBookingState } from "./actions";

type F = {
  name: string; phone: string; email: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: "one_way" | "round_trip";
  returnDate: string; returnTime: string; adults: string; children: string; largeBags: string; smallBags: string; vehiclePref: string; flightNo: string;
  customerNotes: string; price: string; payment: string;
};
const empty = (payment: string): F => ({ name: "", phone: "", email: "", pickup: "", dropoff: "", pickupDate: "", pickupTime: "", tripType: "one_way", returnDate: "", returnTime: "", adults: "1", children: "0", largeBags: "0", smallBags: "0", vehiclePref: "", flightNo: "", customerNotes: "", price: "", payment });

const LABEL: Record<string, string> = { name: "Name", phone: "Phone", email: "Email", pickup: "Pickup", dropoff: "Destination", date: "Date", time: "Time", adults: "Passengers", bags: "Bags", vehicle: "Vehicle", tripType: "Trip type", price: "Price", reference: "Ref in text" };

export function NewBookingForm({ vehicles, defaultPayment }: { vehicles: string[]; defaultPayment: string }) {
  const [state, action, pending] = useActionState<NewBookingState, FormData>(addBooking, {});
  const [f, setF] = useState<F>(() => empty(defaultPayment));
  const [pasted, setPasted] = useState("");
  const touched = useRef(new Set<string>());
  const parsed = useMemo(() => parseBooking(pasted, ksaToday()), [pasted]);

  // Apply what the parser found to every field the user has not typed in by hand.
  useEffect(() => {
    if (!pasted.trim()) return;
    const map: Partial<Record<keyof F, string | undefined>> = {
      name: parsed.name, phone: parsed.phone, email: parsed.email, pickup: parsed.pickup, dropoff: parsed.dropoff, pickupDate: parsed.date, pickupTime: parsed.time,
      adults: parsed.adults?.toString(), largeBags: parsed.bags?.toString(), vehiclePref: parsed.vehicle, tripType: parsed.tripType, price: parsed.price,
    };
    setF((cur) => {
      const next = { ...cur };
      for (const [k, v] of Object.entries(map)) if (v && !touched.current.has(k)) (next as Record<string, string>)[k] = v;
      return next;
    });
  }, [parsed, pasted]);
  useEffect(() => { if (state.error) toast(state.error, "err"); }, [state]);

  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { touched.current.add(k); setF((x) => ({ ...x, [k]: e.target.value })); };
  const err = (k: string) => (state.fields?.[k] ? <span className="err">{state.fields[k]}</span> : null);
  const locale = /[؀-ۿ]/.test(pasted) ? "ar" : "en";
  const missing = REQUIRED_FIELDS.filter((r) => !({ name: f.name, phone: f.phone, pickup: f.pickup, dropoff: f.dropoff, date: f.pickupDate, time: f.pickupTime })[r.key]);

  return (
    <form action={action} className="grid2" style={{ alignItems: "start" }}>
      <div className="col">
        <section className="card rise">
          <h2><Icon.spark />1. Paste the customer&apos;s message</h2>
          <p className="muted">Paste a WhatsApp chat, an email or any text. The form on the right fills itself. You can fix anything before saving.</p>
          <div className="paste">
            <label className="sr" htmlFor="pasted">Pasted customer details</label>
            <textarea id="pasted" value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder={"[12/5, 5:31 PM] +966 50 000 0000: من الرياض إلى دبي بتاريخ 2026-12-08 الساعة 09:00 لعدد 1 راكب و2 حقيبة…\n\nor: Name, phone, from Riyadh to Dubai on 8 Dec at 9 am, 1 passenger, SUV"} rows={7} />
            {parsed.found.length > 0 && <div className="detected" aria-live="polite">{parsed.found.map((k) => <span key={k} className="chip found"><Icon.check />{LABEL[k] ?? k}</span>)}</div>}
          </div>
          {pasted.trim() && missing.length > 0 && <p className="hint" style={{ marginTop: 10 }}>Still needed: {missing.map((m) => m.label).join(", ")}. Ask the customer or type it in.</p>}
          {parsed.reference && <p className="hint">The text mentions {parsed.reference} (the website enquiry). If that booking is already here for the same day, you can complete it instead of adding a second one.</p>}
        </section>
        <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
          <h2>Notes</h2>
          <label>Notes for the team (saved with the booking)
            <textarea name="customerNotes" rows={3} maxLength={2000} value={f.customerNotes} onChange={set("customerNotes")} placeholder="Anything the driver or the team should know" />
          </label>
          <p className="hint">The pasted text is saved as an internal note, so nothing from the chat is lost.</p>
        </section>
      </div>

      <div className="col">
        <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
          <h2>2. Customer</h2>
          <div className="stack" style={{ marginTop: 0 }}>
            <label>Name *<input name="name" value={f.name} onChange={set("name")} required maxLength={120} aria-invalid={!!state.fields?.name} />{err("name")}</label>
            <div className="grid2" style={{ gap: 10 }}>
              <label>Phone / WhatsApp<input name="phone" value={f.phone} onChange={set("phone")} inputMode="tel" placeholder="+966 5x xxx xxxx" aria-invalid={!!state.fields?.phone} />{err("phone")}</label>
              <label>Email<input name="email" type="email" value={f.email} onChange={set("email")} placeholder="for the quotation and receipt" aria-invalid={!!state.fields?.email} />{err("email")}</label>
            </div>
          </div>
          <h2 style={{ marginTop: 18 }}>3. Journey</h2>
          <div className="stack" style={{ marginTop: 0 }}>
            <div className="grid2" style={{ gap: 10 }}>
              <label>Pickup *<input name="pickup" value={f.pickup} onChange={set("pickup")} required maxLength={200} aria-invalid={!!state.fields?.pickup} />{err("pickup")}</label>
              <label>Destination *<input name="dropoff" value={f.dropoff} onChange={set("dropoff")} required maxLength={200} aria-invalid={!!state.fields?.dropoff} />{err("dropoff")}</label>
            </div>
            <div className="grid3">
              <label>Date *<input name="pickupDate" type="date" value={f.pickupDate} onChange={set("pickupDate")} required aria-invalid={!!state.fields?.pickupDate} />{err("pickupDate")}</label>
              <label>Time (empty = to be confirmed)<input name="pickupTime" type="time" value={f.pickupTime} onChange={set("pickupTime")} aria-invalid={!!state.fields?.pickupTime} />{err("pickupTime")}</label>
              <label>Trip<select name="tripType" value={f.tripType} onChange={set("tripType")}><option value="one_way">One way</option><option value="round_trip">Round trip</option></select></label>
            </div>
            {f.tripType === "round_trip" && (
              <div className="grid2" style={{ gap: 10 }}>
                <label>Return date *<input name="returnDate" type="date" value={f.returnDate} onChange={set("returnDate")} min={f.pickupDate} aria-invalid={!!state.fields?.returnDate} />{err("returnDate")}</label>
                <label>Return time<input name="returnTime" type="time" value={f.returnTime} onChange={set("returnTime")} /></label>
              </div>
            )}
            <div className="grid4">
              <label>Adults<input name="adults" type="number" min={1} max={60} value={f.adults} onChange={set("adults")} />{err("adults")}</label>
              <label>Children<input name="children" type="number" min={0} max={60} value={f.children} onChange={set("children")} /></label>
              <label>Large bags<input name="largeBags" type="number" min={0} max={60} value={f.largeBags} onChange={set("largeBags")} /></label>
              <label>Small bags<input name="smallBags" type="number" min={0} max={60} value={f.smallBags} onChange={set("smallBags")} /></label>
            </div>
            <div className="grid2" style={{ gap: 10 }}>
              <label>Vehicle<input name="vehiclePref" list="veh" value={f.vehiclePref} onChange={set("vehiclePref")} placeholder="SUV, Sedan, GMC Yukon…" /><datalist id="veh">{vehicles.map((v) => <option key={v} value={v} />)}</datalist></label>
              <label>Flight number<input name="flightNo" value={f.flightNo} onChange={set("flightNo")} maxLength={30} /></label>
            </div>
          </div>
          <h2 style={{ marginTop: 18 }}>4. Price <span className="badge">optional</span></h2>
          <div className="grid2" style={{ gap: 10 }}>
            <label>Quote price (SAR)<input name="price" inputMode="decimal" value={f.price} onChange={set("price")} placeholder="e.g. 3000" aria-invalid={!!state.fields?.price} />{err("price")}</label>
            <label>Payment<select name="payment" value={f.payment} onChange={set("payment")}>{Object.entries(PAYMENT_METHODS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
          </div>
          <p className="hint">The price pre-fills the quotation on the next screen. Nothing is sent to the customer yet.</p>
          <input type="hidden" name="pastedText" value={pasted} />
          <input type="hidden" name="locale" value={locale} />
          {state.duplicate?.canUpdate ? (
            <div className="callout warn" role="alert" style={{ marginTop: 12 }}>
              <b>This customer already has {state.duplicate.reference} for that day.</b> Complete that booking with these details, or add a separate one.
              <input type="hidden" name="existingId" value={state.duplicate.id} />
              <div className="actions">
                <button className="btn sm" name="mode" value="update" disabled={pending}>Update {state.duplicate.reference}</button>
                <button className="btn soft sm" name="mode" value="new" disabled={pending}>Add as a separate booking</button>
                <Link className="btn soft sm" href={`/admin/inquiries/${state.duplicate.id}/`}>Open it</Link>
              </div>
            </div>
          ) : state.error && <p className="err" role="alert">{state.error} {state.duplicate && <Link href={`/admin/inquiries/${state.duplicate.id}/`}>Open {state.duplicate.reference}</Link>}</p>}
          <div className="actions"><button className="btn" disabled={pending}>{pending ? "Saving…" : "Save booking"}<Icon.check /></button><Link href="/admin/inquiries/" className="btn soft">Cancel</Link></div>
        </section>
      </div>
    </form>
  );
}
