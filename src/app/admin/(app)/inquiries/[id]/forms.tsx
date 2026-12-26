"use client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import {
  archiveBookingAction, deleteBookingAction, changeQuotationStatus, changeStatus, completeBooking, editBooking, emailQuotation, requestReview, resendReceipt, resendThanks,
  saveDriverInfo, saveFollowUp, saveNote, saveQuotation, voidReceiptAction, type ActionState,
} from "./actions";
import { INQUIRY_STATUSES, PAYMENT_METHODS, statusLabel } from "@/lib/quotation";
import { openChat } from "@/lib/wa-business";
import { Icon } from "../../../_ui/icons";
import { CopyButton, useResultToast } from "../../../_ui/ui";

function Msg({ s }: { s: ActionState }) {
  useResultToast(s);
  if (s.error) return <p className="err" role="alert">{s.error}</p>;
  if (s.ok) return <p className="ok" role="status">{s.ok}</p>;
  return null;
}
const Err = ({ f, k }: { f?: Record<string, string>; k: string }) => (f?.[k] ? <span className="err">{f[k]}</span> : null);

export function StatusForm({ id, status }: { id: string; status: string }) {
  const [s, act, pending] = useActionState(changeStatus, {});
  return (
    <form action={act} className="inline">
      <input type="hidden" name="id" value={id} />
      <label className="sr" htmlFor="st">Status</label>
      <select id="st" name="status" defaultValue={status} key={status}>
        {INQUIRY_STATUSES.map((x) => <option key={x} value={x}>{statusLabel(x)}</option>)}
      </select>
      <button className="btn soft" disabled={pending}>{pending ? "Saving…" : "Update"}</button>
      <Msg s={s} />
    </form>
  );
}

export function NoteForm({ id }: { id: string }) {
  const [s, act, pending] = useActionState(saveNote, {});
  return (
    <form action={act} className="stack" key={s.at}>
      <input type="hidden" name="id" value={id} />
      <label htmlFor="note">Internal note (never sent to the customer)</label>
      <textarea id="note" name="body" rows={3} maxLength={4000} required />
      <button className="btn soft" disabled={pending}>{pending ? "Saving…" : "Add note"}</button>
      <Msg s={s} />
    </form>
  );
}

type QuoteDefaults = { quotationId?: string; notes?: string; vehicle: string; validUntil: string; minDate: string; inclusions: string; exclusions: string; amount?: string; payment: string };

export function QuotationForm({ id, d, vehicles }: { id: string; d: QuoteDefaults; vehicles: string[] }) {
  const [s, act, pending] = useActionState(saveQuotation, {});
  const f = s.fields ?? {};
  return (
    <form action={act} className="quote-form" key={s.ok ? s.at : "form"}>
      <input type="hidden" name="id" value={id} />
      {d.quotationId && <input type="hidden" name="quotationId" value={d.quotationId} />}
      <label>Vehicle *
        <input name="vehicle" list="vehicles" defaultValue={d.vehicle} required maxLength={120} aria-invalid={!!f.vehicle} />
        <datalist id="vehicles">{vehicles.map((v) => <option key={v} value={v} />)}</datalist>
        <Err f={f} k="vehicle" />
      </label>
      <div className="grid3">
        <label>Amount (SAR) *
          <input name="amount" inputMode="decimal" placeholder="e.g. 850" defaultValue={d.amount} required pattern="\d{1,9}(\.\d{1,2})?" aria-invalid={!!f.amount} />
          <Err f={f} k="amount" />
        </label>
        <label>Payment
          <select name="paymentMethod" defaultValue={d.payment}>{Object.entries(PAYMENT_METHODS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
        </label>
        <label>Valid until *
          <input name="validUntil" type="date" defaultValue={d.validUntil} min={d.minDate} required aria-invalid={!!f.validUntil} />
          <Err f={f} k="validUntil" />
        </label>
      </div>
      <input type="hidden" name="currency" value="SAR" />
      <details>
        <summary>More options: included, not included, notes</summary>
        <div className="stack">
          <label>Included (one per line, leave empty to hide)<textarea name="inclusions" rows={3} defaultValue={d.inclusions} maxLength={2000} /></label>
          <label>Not included (one per line, leave empty to hide)<textarea name="exclusions" rows={2} defaultValue={d.exclusions} maxLength={2000} /></label>
          <label>Notes for the customer (shown in the PDF)<textarea name="notes" rows={2} defaultValue={d.notes} maxLength={2000} /></label>
        </div>
      </details>
      <p className="hint">{d.amount ? "Amount pre-filled. " : ""}Enter the price only after checking availability and the supplier cost. It is never shown on the public site.</p>
      {!d.quotationId && <label className="check"><input type="checkbox" name="confirmed" value="1" defaultChecked />Booking is confirmed: send a Booking Confirmation (untick only if the customer has not said yes yet)</label>}
      <div className="actions">
        <button className="btn" disabled={pending}><Icon.quote />{pending ? "Saving…" : d.quotationId ? "Save correction" : "Create quotation"}</button>
      </div>
      {!d.quotationId && <p className="hint">Nothing is sent yet. You check the PDF first, then send it.</p>}
      <Msg s={s} />
    </form>
  );
}

export function SendQuoteButton({ quotationId, email, sent, confirmed = false }: { quotationId: string; email: string | null; sent: boolean; confirmed?: boolean }) {
  const what = confirmed ? "booking confirmation" : "quotation";
  const [attempt] = useState(() => crypto.randomUUID());
  const [s, act, pending] = useActionState(emailQuotation, {});
  return (
    <form action={act} className="inline" onSubmit={(e) => { const to = email ?? String(new FormData(e.currentTarget).get("email") ?? ""); if (!confirm(`${sent ? "Send again" : "Send"} this ${what} to ${to}?`)) e.preventDefault(); }}>
      {!email && <input name="email" type="email" required maxLength={200} placeholder="Customer's email" aria-label="Customer's email" style={{ minWidth: 190, flex: 1 }} />}
      <input type="hidden" name="quotationId" value={quotationId} />
      <input type="hidden" name="attempt" value={attempt} />
      <button className="btn" disabled={pending || !!s.ok}><Icon.mail />{pending ? "Sending…" : `${sent ? "Send again" : "Send to customer email"}${confirmed ? "" : " (quotation, not confirmed)"}`}</button>
      <Msg s={s} />
    </form>
  );
}

/** Opens the prepared WhatsApp message in a new tab (inside the click, so it is not blocked) and logs the request. */
export function ReviewRequestButton({ id, href, asked }: { id: string; href: string; asked: boolean }) {
  const [s, act, pending] = useActionState(requestReview, {});
  return (
    <form action={act} className="inline">
      <input type="hidden" name="id" value={id} />
      <button className="btn wa" disabled={pending} onClick={() => openChat(href)}>
        <Icon.whatsapp />{asked ? "Open the review message again" : "Ask for a review on WhatsApp"}
      </button>
      <Msg s={s} />
    </form>
  );
}

export function QuoteStatusButtons({ quotationId }: { quotationId: string }) {
  const [s, act, pending] = useActionState(changeQuotationStatus, {});
  return (
    <form action={act} className="inline" style={{ marginTop: 8 }}>
      <input type="hidden" name="quotationId" value={quotationId} />
      <button className="btn soft sm" name="status" value="accepted" disabled={pending}>Customer accepted</button>
      <button className="btn soft sm" name="status" value="declined" disabled={pending}>Declined</button>
      <button className="btn soft sm" name="status" value="cancelled" disabled={pending}>Cancel quote</button>
      <Msg s={s} />
    </form>
  );
}

/* ------------------------------------------------------------------ CRM Pro ------------------------------------------------------------------ */

export type EditDefaults = {
  id: string; name: string; email: string; phone: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: string;
  returnDate: string; returnTime: string; adults: number; children: number; largeBags: number; smallBags: number; vehiclePref: string; flightNo: string; customerNotes: string;
};

export function EditBookingForm({ d, vehicles }: { d: EditDefaults; vehicles: string[] }) {
  const [s, act, pending] = useActionState(editBooking, {});
  const [trip, setTrip] = useState(d.tripType);
  const f = s.fields ?? {};
  return (
    <form action={act} className="stack">
      <input type="hidden" name="id" value={d.id} />
      <div className="grid2" style={{ gap: 10 }}>
        <label>Name *<input name="name" defaultValue={d.name} required maxLength={120} /><Err f={f} k="name" /></label>
        <label>Phone<input name="phone" defaultValue={d.phone} inputMode="tel" /><Err f={f} k="phone" /></label>
      </div>
      <label>Email<input name="email" type="email" defaultValue={d.email} /><Err f={f} k="email" /></label>
      <div className="grid2" style={{ gap: 10 }}>
        <label>Pickup *<input name="pickup" defaultValue={d.pickup} required /><Err f={f} k="pickup" /></label>
        <label>Destination *<input name="dropoff" defaultValue={d.dropoff} required /><Err f={f} k="dropoff" /></label>
      </div>
      <div className="grid3">
        <label>Date *<input name="pickupDate" type="date" defaultValue={d.pickupDate} required /><Err f={f} k="pickupDate" /></label>
        <label>Time (empty = to be confirmed)<input name="pickupTime" type="time" defaultValue={d.pickupTime} /><Err f={f} k="pickupTime" /></label>
        <label>Trip<select name="tripType" value={trip} onChange={(e) => setTrip(e.target.value)}><option value="one_way">One way</option><option value="round_trip">Round trip</option></select></label>
      </div>
      {trip === "round_trip" && (
        <div className="grid2" style={{ gap: 10 }}>
          <label>Return date<input name="returnDate" type="date" defaultValue={d.returnDate} /><Err f={f} k="returnDate" /></label>
          <label>Return time<input name="returnTime" type="time" defaultValue={d.returnTime} /></label>
        </div>
      )}
      <div className="grid4">
        <label>Adults<input name="adults" type="number" min={1} max={60} defaultValue={d.adults} /><Err f={f} k="adults" /></label>
        <label>Children<input name="children" type="number" min={0} max={60} defaultValue={d.children} /></label>
        <label>Large bags<input name="largeBags" type="number" min={0} max={60} defaultValue={d.largeBags} /></label>
        <label>Small bags<input name="smallBags" type="number" min={0} max={60} defaultValue={d.smallBags} /></label>
      </div>
      <div className="grid2" style={{ gap: 10 }}>
        <label>Vehicle<input name="vehiclePref" list="veh2" defaultValue={d.vehiclePref} /><datalist id="veh2">{vehicles.map((v) => <option key={v} value={v} />)}</datalist></label>
        <label>Flight number<input name="flightNo" defaultValue={d.flightNo} /></label>
      </div>
      <label>Customer notes<textarea name="customerNotes" rows={2} defaultValue={d.customerNotes} maxLength={2000} /></label>
      <div className="actions"><button className="btn" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button></div>
      <Msg s={s} />
    </form>
  );
}

export function FollowUpForm({ id, value }: { id: string; value: string }) {
  const [s, act, pending] = useActionState(saveFollowUp, {});
  return (
    <form action={act} className="inline">
      <input type="hidden" name="id" value={id} />
      <label className="sr" htmlFor="fu">Follow-up date</label>
      <input id="fu" name="date" type="date" defaultValue={value} style={{ flex: 1, minWidth: 150 }} />
      <button className="btn soft" disabled={pending}>Set reminder</button>
      {value && <button className="btn soft" name="clear" value="1" disabled={pending}>Clear</button>}
      <Msg s={s} />
    </form>
  );
}

type DriverFields = { driverId: string; driverName: string; driverPhone: string; vehicleModel: string; vehiclePlate: string };
export type DriverOption = { id: string; name: string; phone: string | null; vehicleModel: string | null; vehiclePlate: string | null };

export function DriverForm({ id, d, drivers, matches, canEmail }: { id: string; d: DriverFields; drivers: DriverOption[]; matches: { id: string; name: string; why: string }[]; canEmail: boolean }) {
  const [s, act, pending] = useActionState(saveDriverInfo, {});
  const [v, setV] = useState(d);
  const set = (k: keyof DriverFields) => (e: React.ChangeEvent<HTMLInputElement>) => { const value = e.currentTarget.value; setV((x) => ({ ...x, [k]: value, ...(k === "driverName" ? { driverId: "" } : {}) })); };
  const pick = (did: string) => {
    const o = drivers.find((x) => x.id === did);
    setV(o ? { driverId: o.id, driverName: o.name, driverPhone: o.phone ?? "", vehicleModel: o.vehicleModel ?? "", vehiclePlate: o.vehiclePlate ?? "" } : { driverId: "", driverName: "", driverPhone: "", vehicleModel: "", vehiclePlate: "" });
  };
  return (
    <form action={act} className="stack" style={{ marginTop: 0 }}>
      <input type="hidden" name="id" value={id} />
      {matches.length > 0 && !v.driverId && (
        <div className="suggest"><span><Icon.spark />Best for this route</span>
          {matches.map((m) => <button key={m.id} type="button" onClick={() => pick(m.id)}><b>{m.name}</b><small>{m.why}</small></button>)}
        </div>
      )}
      <label>Choose a driver
        <select name="driverId" value={v.driverId} onChange={(e) => pick(e.target.value)}>
          <option value="">{drivers.length ? "Not in the list / no driver" : "No saved drivers yet"}</option>
          {drivers.map((o) => <option key={o.id} value={o.id}>{o.name}{o.vehicleModel ? ` (${o.vehicleModel})` : ""}</option>)}
        </select>
      </label>
      <div className="grid2" style={{ gap: 10 }}>
        <label>Driver name<input name="driverName" value={v.driverName} onChange={set("driverName")} maxLength={120} /></label>
        <label>Driver phone<input name="driverPhone" value={v.driverPhone} onChange={set("driverPhone")} inputMode="tel" maxLength={40} /></label>
        <label>Car model<input name="vehicleModel" value={v.vehicleModel} onChange={set("vehicleModel")} maxLength={120} placeholder="GMC Suburban 2023" /></label>
        <label>Plate<input name="vehiclePlate" value={v.vehiclePlate} onChange={set("vehiclePlate")} maxLength={30} /></label>
      </div>
      {v.driverName && !v.driverId && <label className="check"><input type="checkbox" name="saveToList" value="1" defaultChecked={!d.driverName} />Save this driver to my Drivers list</label>}
      {canEmail && v.driverName && <label className="check"><input type="checkbox" name="emailCustomer" value="1" />Email the driver details to the customer</label>}
      <div className="actions" style={{ marginTop: 0 }}><button className="btn soft" disabled={pending}>{pending ? "Saving…" : v.driverName ? "Assign driver" : "Save"}</button></div>
      <Msg s={s} />
    </form>
  );
}

export function CompleteForm({ id, quotationId, amount, method, driverCost, today, canEmail, autoSend, reviewLink, thanksExtra }: { id: string; quotationId: string; amount: string; method: string; driverCost: string; today: string; canEmail: boolean; autoSend: boolean; reviewLink: boolean; thanksExtra: boolean }) {
  const [s, act, pending] = useActionState(completeBooking, {});
  const [typed, setTyped] = useState("");
  const willEmail = canEmail || !!typed.trim();
  const f = s.fields ?? {};
  return (
    <form action={act} className="stack" style={{ marginTop: 0 }} onSubmit={(e) => { if (!confirm("Record this payment, issue the PAID receipt and mark the trip completed? Ticked emails go to the customer now.")) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="quotationId" value={quotationId} />
      <div className="grid3">
        <label>Amount received (SAR) *<input name="amount" inputMode="decimal" defaultValue={amount} required aria-invalid={!!f.amount} /><Err f={f} k="amount" /></label>
        <label>Paid by<select name="method" defaultValue={method}>{Object.entries(PAYMENT_METHODS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
        <label>Payment date<input name="paidOn" type="date" defaultValue={today} max={today} required /><Err f={f} k="paidOn" /></label>
      </div>
      <div className="grid2" style={{ gap: 10 }}>
        <label>Driver price (SAR), optional, only for you<input name="driverCost" inputMode="decimal" defaultValue={driverCost} placeholder="2800" aria-invalid={!!f.driverCost} /><Err f={f} k="driverCost" /></label>
        <label>Receipt note, optional, shown on the receipt<input name="note" maxLength={500} /></label>
      </div>
      {!canEmail && <label>Customer&apos;s email: the receipt{reviewLink ? " and review link go" : " goes"} here<input name="email" type="email" maxLength={200} placeholder="name@example.com" value={typed} onChange={(e) => setTyped(e.target.value)} aria-invalid={!!f.email} /></label>}
      <label className="check"><input type="checkbox" name="sendReceipt" value="1" defaultChecked={autoSend} />Email the PAID receipt PDF to the customer{reviewLink ? ", with your review link" : ""}</label>
      <label className="check"><input type="checkbox" name="sendThanks" value="1" defaultChecked={autoSend && thanksExtra} />Also send the separate thank-you email</label>
      {!reviewLink && <p className="hint">No review link yet. Add your Trustpilot link in Settings and it goes out with every receipt.</p>}
      {!willEmail && <p className="err">This customer has no email, so no receipt{reviewLink ? " or review link" : ""} will be sent. Type the email above, or download the PDF afterwards and send it on WhatsApp.</p>}
      <div className="actions" style={{ marginTop: 0 }}><button className="btn wa" disabled={pending}><Icon.check />{pending ? "Completing…" : willEmail ? "Mark completed & send receipt to customer" : "Mark completed & create receipt"}</button></div>
      <Msg s={s} />
    </form>
  );
}

export function ReceiptActions({ receiptId, email, sent, reviewLink, voided, canVoid }: { receiptId: string; email: string | null; sent: boolean; reviewLink: boolean; voided: boolean; canVoid: boolean }) {
  const [s, act, pending] = useActionState(resendReceipt, {});
  const [v, vact, vpending] = useActionState(voidReceiptAction, {});
  if (voided) return null;
  const what = reviewLink ? "receipt & review link" : "receipt";
  return (
    <div className="actions" style={{ marginTop: 6 }}>
      <a className="btn soft sm" href={`/api/admin/receipts/${receiptId}/pdf/`} target="_blank" rel="noopener">View PDF</a>
      <a className="btn soft sm" href={`/api/admin/receipts/${receiptId}/pdf/?download=1`}><Icon.download />Download</a>
      <form action={act} className="inline" onSubmit={(e) => { const to = email ?? String(new FormData(e.currentTarget).get("email") ?? ""); if (!confirm(`${sent ? "Send again" : "Send"} this ${what} to ${to}?`)) e.preventDefault(); }}>
        {!email && <input name="email" type="email" required maxLength={200} placeholder="Customer's email" aria-label="Customer's email" style={{ minWidth: 190, flex: 1 }} />}
        <input type="hidden" name="receiptId" value={receiptId} />
        <button className={sent ? "btn soft sm" : "btn"} disabled={pending}><Icon.mail />{pending ? "Sending…" : `${sent ? "Send again:" : "Send"} ${what} to email`}</button>
      </form>
      {canVoid && <form action={vact} onSubmit={(e) => { if (!confirm("Void this receipt? It will no longer count as revenue.")) e.preventDefault(); }}><input type="hidden" name="receiptId" value={receiptId} /><button className="btn soft sm" disabled={vpending}>Void</button></form>}
      <Msg s={s} /><Msg s={v} />
    </div>
  );
}

export function ThanksButton({ id, email }: { id: string; email: string | null }) {
  const [s, act, pending] = useActionState(resendThanks, {});
  if (!email) return null;
  return (
    <form action={act} className="inline">
      <input type="hidden" name="id" value={id} />
      <button className="btn soft sm" disabled={pending}><Icon.mail />{pending ? "Sending…" : "Send thank-you email"}</button>
      <Msg s={s} />
    </form>
  );
}

export function ArchiveButton({ id }: { id: string }) {
  const router = useRouter();
  const [s, act, pending] = useActionState(archiveBookingAction, {});
  useEffect(() => { if (s.ok) router.push("/admin/inquiries/"); }, [s, router]);
  return (
    <form action={act} onSubmit={(e) => { if (!confirm("Archive this booking? It disappears from every list (it stays in the database).")) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="btn soft sm" disabled={pending}>Archive booking</button>
      <Msg s={s} />
    </form>
  );
}

/** A WhatsApp text the admin can read, copy and open. Nothing is sent by the CRM. */
export function MessageCard({ title, text, href, hrefLabel }: { title: string; text: string; href: string | null; hrefLabel: string }) {
  return (
    <details>
      <summary>{title}</summary>
      <div className="msgbox">{text}</div>
      <div className="actions" style={{ marginTop: 0 }}>
        <CopyButton text={text} />
        {href && <a className="btn wa sm" href={href} target="_blank" rel="noopener noreferrer"><Icon.whatsapp />{hrefLabel}</a>}
      </div>
    </details>
  );
}

/** Owner only. For test and spam enquiries: removes the booking and everything attached to it for good. */
export function DeleteButton({ id }: { id: string }) {
  const router = useRouter();
  const [s, act, pending] = useActionState(deleteBookingAction, {});
  useEffect(() => { if (s.ok) router.push("/admin/inquiries/"); }, [s, router]);
  return (
    <form action={act} className="stack" onSubmit={(e) => { if (!confirm("Delete this booking permanently? This cannot be undone.")) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <label>Delete permanently (test or spam only). Type DELETE to confirm<input name="confirm" autoComplete="off" placeholder="DELETE" /></label>
      <button className="btn soft sm" disabled={pending}>{pending ? "Deleting…" : "Delete permanently"}</button>
      <Msg s={s} />
    </form>
  );
}
