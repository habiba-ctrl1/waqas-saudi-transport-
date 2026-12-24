"use client";
import { useState, useTransition } from "react";
import { leadMessage, waLink, type LeadMessageKind, type MsgBooking } from "@/lib/messages";
import { money } from "@/lib/quotation";
import { openChat } from "@/lib/wa-business";
import { contacted, notSent, type LeadResult } from "../../(app)/leads/actions";
import { Icon } from "../../_ui/icons";
import { toast } from "../../_ui/ui";

const KIND: Record<LeadMessageKind, string> = { price: "Price", follow: "Follow up", past_price: "Still need a ride?", past_silent: "Sorry, still need a ride?", hello: "Say hello" };

export function SendForm({ id, phone, name, booking, start, open, past, amount: first, fixed }: {
  id: string; phone: string | null; name: string; booking: MsgBooking; start: LeadMessageKind; open: boolean; past: boolean; amount: string; fixed: string | null;
}) {
  const [pending, run] = useTransition();
  const [kind, setKind] = useState(start);
  const [ar, setAr] = useState(booking.locale === "ar");
  const [amount, setAmount] = useState(first);
  const [edited, setEdited] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const good = /^\d{1,9}(\.\d{1,2})?$/.test(amount) && Number(amount) > 0;
  const figure = good ? money(amount).replace("SAR ", "") : "";
  const ready = fixed ?? leadMessage(kind, { ...booking, locale: ar ? "ar" : "en" }, { name }, kind === "price" && good ? amount : null);
  const text = edited ?? ready;
  const wa = waLink(phone, text);
  const missing = kind === "price" && good && !text.includes(figure);
  const badAmount = kind === "price" && amount !== "" && !good;
  // A price counts as given only when the figure is really in the message.
  const log = kind === "price" ? (good && !missing ? "price" as const : "hello" as const) : kind;
  const save = (job: () => Promise<LeadResult>, after: (ok: boolean) => void) => run(async () => {
    const r = await job().catch(() => ({ ok: false, text: "No connection. Try again." }));
    toast(r.text, r.ok ? "ok" : "err"); after(r.ok);
  });
  const kinds: LeadMessageKind[] = open ? [...new Set<LeadMessageKind>(["price", ...(past ? [start] : ["follow" as const]), "hello"])] : ["hello"];
  return (
    <section className="card rise send-form" style={{ "--i": 1 } as React.CSSProperties}>
      {!fixed && <div className="send-pick">
        {kinds.length > 1 && <div className="chips" role="group" aria-label="Message">{kinds.map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => { setKind(k); setEdited(null); }}>{KIND[k]}</button>)}</div>}
        <div className="chips" role="group" aria-label="Language">
          <button type="button" aria-pressed={!ar} onClick={() => { setAr(false); setEdited(null); }}>English</button>
          <button type="button" aria-pressed={ar} onClick={() => { setAr(true); setEdited(null); }}>العربية</button>
        </div>
      </div>}
      {!fixed && kind === "price" && <label className="send-price"><span>Price for the customer (SAR)</span>
        <input inputMode="decimal" value={amount} placeholder="900" aria-invalid={badAmount} onChange={(e) => {
          const next = e.target.value.trim();
          // Keeps hand-made changes: only the old figure in the text is swapped for the new one.
          if (edited !== null && figure && /^\d{1,9}(\.\d{1,2})?$/.test(next) && Number(next) > 0) setEdited(edited.replace(figure, money(next).replace("SAR ", "")));
          setAmount(next);
        }} /></label>}
      {badAmount && <p className="err">Enter an amount like 900.</p>}
      <label><span>Message (you can change it)</span><textarea dir="auto" rows={7} value={text} onChange={(e) => setEdited(e.target.value)} /></label>
      {missing && <p className="err">SAR {figure} is not in the message.</p>}
      {edited !== null && <button type="button" className="linkish" onClick={() => setEdited(null)}>Use the ready message again</button>}
      {wa ? <button type="button" className="btn wa send-go" disabled={pending || badAmount || !text.trim()} onClick={() => {
        openChat(wa);
        if (!fixed) save(() => contacted(id, log, log === "price" ? amount : undefined), (ok) => setSaved(ok && log === "price"));
      }}><Icon.whatsapp />{log === "price" ? `Send SAR ${figure} on WhatsApp Business` : "Open WhatsApp Business"}</button>
        : <p className="err">There is no usable phone number on this booking.</p>}
      {saved && <p className="hint">Marked as price given. <button type="button" className="linkish" disabled={pending} onClick={() => save(() => notSent(id), (ok) => { if (ok) setSaved(false); })}>I did not send it</button></p>}
      {wa && <p className="hint">The message is typed in the chat for you. You press send there. <a href={wa} data-any-whatsapp="" target="_blank" rel="noopener noreferrer">Use normal WhatsApp instead</a></p>}
    </section>
  );
}
