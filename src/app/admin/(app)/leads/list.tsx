"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { BUCKET_INFO, type Bucket, type Heat, type LeadMessageKindFor, type Sorry } from "@/lib/lead-triage";
import { leadMessage, prettyDate, waLink } from "@/lib/messages";
import { Icon } from "../../_ui/icons";
import { toast } from "../../_ui/ui";
import { closeMany, contacted, notSent, remindIn, sorryEmail, type LeadResult } from "./actions";

export type LeadCard = {
  id: string; reference: string; name: string; phone: string | null; email: string | null; pickup: string; dropoff: string; pickupDate: string; pickupTime: string;
  tripType: string; returnDate: string | null; returnTime: string | null; adults: number; children: number; largeBags: number; smallBags: number; vehiclePref: string | null; locale: string | null;
  heat: Heat | null; score: number; reasons: string[]; next: string; canClose: boolean; daysToTrip: number;
  sorry: Sorry; priceSentAt: string | null; amount: string | null; lastContactAt: string | null; contactCount: number;
};
const HEAT: Record<Heat, string> = { hot: "Hot", warm: "Warm", cold: "Cold" };
const SORRY = { all: "All", ok: "Send sorry", check: "Check chat first", no: "No message" } as const;
const ksa = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Asia/Riyadh", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const sar = (n: string) => `SAR ${Number(n).toLocaleString("en-US")}`;

function useRun() {
  const [pending, start] = useTransition();
  const run = (job: () => Promise<LeadResult>) => start(async () => { const r = await job().catch(() => ({ ok: false, text: "No connection. Try again." })); toast(r.text, r.ok ? "ok" : "err"); });
  return [pending, run] as const;
}

function Card({ l, tab, n, picked, onPick }: { l: LeadCard; tab: Bucket; n: number; picked: boolean; onPick: (on: boolean) => void }) {
  const [pending, run] = useRun();
  const [amount, setAmount] = useState(l.amount ? String(Number(l.amount)) : "");
  const past = tab === "past_price" || tab === "past_silent";
  const late = tab === "past_silent";
  // "check": the CRM cannot see WhatsApp, so staff confirm that nobody answered this customer.
  const mayAsk = () => l.sorry.state === "ok" || confirm(`${l.sorry.why}.\n\nDid you look, and nobody gave ${l.name} a price or a ride?`);
  const good = /^\d{1,9}(\.\d{1,2})?$/.test(amount) && Number(amount) > 0;
  const kind = tab === "waiting" ? "follow" : tab;
  const text = leadMessage(kind, l, l, tab === "price" && good ? amount : null);
  const wa = waLink(l.phone, text);
  const href = wa ?? (l.email ? `mailto:${l.email}?subject=${encodeURIComponent(`RideSaudi ${l.reference}`)}&body=${encodeURIComponent(text)}` : null);
  // Without an amount the first message only says hello, so the enquiry stays in "Send price".
  const log: LeadMessageKindFor = tab === "price" ? (good ? "price" : "hello") : kind;
  return (
    <li className={`lead rise ${l.heat ?? "old"}${pending ? " busy" : ""}`} style={{ "--i": Math.min(n, 12) } as React.CSSProperties}>
      {past && <input type="checkbox" className="pick" checked={picked} onChange={(e) => onPick(e.target.checked)} aria-label={`Select ${l.name}`} />}
      <div className="lead-main">
        <div className="lead-top">
          {l.heat && <span className={`heat ${l.heat}`} title={`Score ${l.score} of 100`}><i style={{ "--p": `${l.score}%` } as React.CSSProperties} />{HEAT[l.heat]}</span>}
          <Link href={`/admin/inquiries/${l.id}/`}><b dir="auto">{l.name}</b></Link><small>{l.reference}</small>
        </div>
        <p className="lead-route"><bdi>{l.pickup}</bdi> → <bdi>{l.dropoff}</bdi></p>
        <p className="muted">{prettyDate(l.pickupDate)}, {l.pickupTime} · {l.adults + l.children} passenger{l.adults + l.children === 1 ? "" : "s"}{l.vehiclePref ? ` · ${l.vehiclePref}` : ""}{l.phone ? ` · ${l.phone}` : ""}</p>
        <div className="why">{l.reasons.map((r) => <span key={r}>{r}</span>)}</div>
        <p className="lead-state">
          {l.priceSentAt ? <span className="yes"><Icon.check />Price sent {ksa(l.priceSentAt)}{l.amount ? `: ${sar(l.amount)}` : ""}</span> : <span className="no"><Icon.clock />No price on record</span>}
          {l.lastContactAt && <span>Last message {ksa(l.lastContactAt)} ({l.contactCount} in total)</span>}
        </p>
      </div>
      <div className="lead-do">
        <b className="next"><Icon.spark />{late && l.sorry.state === "no" && !l.lastContactAt ? "Nothing to send: close it" : l.next}</b>
        {tab === "price" && <label className="amount"><span>Price (SAR), optional</span><input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.trim())} placeholder="900" /></label>}
        {late && <p className={`sorry ${l.sorry.state}`}>{l.sorry.state === "ok" ? <Icon.check /> : <Icon.clock />}{l.sorry.why}</p>}
        <div className="actions">
          {late && l.sorry.state !== "no" && l.email && <button type="button" className="btn sm" disabled={pending} onClick={() => { if (mayAsk() && confirm(`Send the sorry email to ${l.email} now?`)) run(() => sorryEmail(l.id, l.sorry.state === "check")); }}><Icon.mail />Email sorry</button>}
          {late ? l.sorry.state !== "no" && (wa ? <button type="button" className="btn wa sm" disabled={pending} onClick={() => { if (!mayAsk()) return; window.open(wa, "_blank", "noopener,noreferrer"); run(() => contacted(l.id, "past_silent")); }}><Icon.whatsapp />WhatsApp sorry</button> : !l.email && <span className="err">No phone or email</span>)
          : href ? <button type="button" className="btn wa sm" disabled={pending} onClick={() => { window.open(href, "_blank", "noopener,noreferrer"); run(() => contacted(l.id, log, log === "price" ? amount : undefined)); }}>
            {wa ? <Icon.whatsapp /> : <Icon.mail />}{tab === "price" ? (good ? "Send price" : "Say hello") : past ? "Ask once" : "Follow up"}
          </button> : <span className="err">No phone or email</span>}
          {late && l.sorry.state !== "no" && <button type="button" className="btn soft sm" title="Only records it. Nothing is sent." disabled={pending} onClick={() => run(() => contacted(l.id, "price"))}>Price was given</button>}
          {tab === "price" && <button type="button" className="btn soft sm" disabled={pending} onClick={() => run(() => contacted(l.id, "price", good ? amount : undefined))}>Already sent</button>}
          {!past && <button type="button" className="btn soft sm" disabled={pending} onClick={() => run(() => remindIn(l.id, 1))}>Remind tomorrow</button>}
          <Link className="btn soft sm" href={`/admin/inquiries/${l.id}/${good && !l.priceSentAt ? `?price=${amount}` : ""}`}>{past ? "Open" : "Open / quotation"}</Link>
          <button type="button" className="btn soft sm" disabled={pending} onClick={() => { if (confirm(`Close ${l.name} as lost?`)) run(() => closeMany([l.id])); }}>Close</button>
          {l.priceSentAt && <button type="button" className="linkish" disabled={pending} onClick={() => run(() => notSent(l.id))}>Price was not sent</button>}
        </div>
        {(!late || l.sorry.state !== "no") && <details><summary>See the message</summary><div className="msgbox" dir="auto">{text}</div></details>}
      </div>
    </li>
  );
}

export function LeadList({ cards, tab }: { cards: LeadCard[]; tab: Bucket }) {
  const [heat, setHeat] = useState<Heat | "all">("all");
  const [q, setQ] = useState("");
  const [sorry, setSorry] = useState<Sorry["state"] | "all">("all");
  const [picked, setPicked] = useState<string[]>([]);
  const [pending, run] = useRun();
  const past = tab === "past_price" || tab === "past_silent";
  const find = q.trim().toLowerCase();
  const shown = cards.filter((c) => (heat === "all" || c.heat === heat) && (sorry === "all" || c.sorry.state === sorry) && (!find || [c.name, c.phone, c.email, c.reference, c.pickup, c.dropoff].some((x) => x?.toLowerCase().includes(find))));
  const chosen = shown.filter((c) => picked.includes(c.id)).map((c) => c.id);
  const ready = shown.filter((c) => c.canClose).map((c) => c.id);
  if (!cards.length) return <div className="card empty all-done"><span className="tick"><Icon.check /></span><p>{BUCKET_INFO[tab].empty}</p></div>;
  return (
    <>
      <div className="filters">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone or place" aria-label="Search this list" />
        {!past && <div className="chips" role="group" aria-label="Show">{(["all", "hot", "warm", "cold"] as const).map((h) => (
          <button key={h} type="button" aria-pressed={heat === h} onClick={() => setHeat(h)}>{h === "all" ? "All" : HEAT[h]} <i>{h === "all" ? cards.length : cards.filter((c) => c.heat === h).length}</i></button>
        ))}</div>}
        {tab === "past_silent" && <div className="chips" role="group" aria-label="Sorry message">{(["all", "ok", "check", "no"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={sorry === k} onClick={() => setSorry(k)}>{SORRY[k]} <i>{k === "all" ? cards.length : cards.filter((c) => c.sorry.state === k).length}</i></button>
        ))}</div>}
        {past && <>
          <button type="button" className="btn soft sm" onClick={() => setPicked(chosen.length === shown.length ? [] : shown.map((c) => c.id))}>{chosen.length === shown.length && shown.length ? "Select none" : "Select all"}</button>
          {ready.length > 0 && <button type="button" className="btn soft sm" onClick={() => setPicked(ready)}>Select {ready.length} ready to close</button>}
          <button type="button" className="btn sm" disabled={!chosen.length || pending} onClick={() => { if (confirm(`Close ${chosen.length} enquir${chosen.length === 1 ? "y" : "ies"} as lost? You can reopen each one from its page.`)) run(async () => { const r = await closeMany(chosen); if (r.ok) setPicked([]); return r; }); }}>Close selected ({chosen.length})</button>
        </>}
      </div>
      {tab === "past_silent" && <p className="sorry check"><Icon.clock />The CRM cannot see your WhatsApp chats. If you already gave someone a price or a ride there, press &quot;Price was given&quot; and they get no sorry message.</p>}
      {shown.length === 0 && <div className="card empty">Nothing matches.</div>}
      <ul className="leads">{shown.map((l, n) => <Card key={l.id} l={l} tab={tab} n={n} picked={picked.includes(l.id)} onPick={(on) => setPicked((p) => (on ? [...p, l.id] : p.filter((x) => x !== l.id)))} />)}</ul>
    </>
  );
}
