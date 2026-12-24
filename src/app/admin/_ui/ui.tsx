"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

/* ---------- toasts: any client component calls toast("text"), <Toaster/> in the layout shows them ---------- */
type ToastMsg = { id: number; text: string; kind: "ok" | "err" | "info" };
export function toast(text: string, kind: ToastMsg["kind"] = "ok") {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("crm-toast", { detail: { text, kind } }));
}
export function Toaster() {
  const [items, setItems] = useState<ToastMsg[]>([]);
  useEffect(() => {
    let n = 0;
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ text: string; kind: ToastMsg["kind"] }>).detail;
      const id = ++n;
      setItems((x) => [...x.slice(-3), { id, ...d }]);
      setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), d.kind === "err" ? 8000 : 4500);
    };
    window.addEventListener("crm-toast", on);
    return () => window.removeEventListener("crm-toast", on);
  }, []);
  return (
    <div className="toasts" role="status" aria-live="polite">
      {items.map((t) => <div key={t.id} className={`toast ${t.kind}`}>{t.kind === "ok" ? <Icon.check /> : t.kind === "err" ? <Icon.bell /> : <Icon.spark />}<span>{t.text}</span></div>)}
    </div>
  );
}

/** Shows a server-action result as a toast once per submission (state.at changes every time). */
export function useResultToast(s: { ok?: string; error?: string; at?: number }) {
  const last = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!s.at || s.at === last.current) return;
    last.current = s.at;
    if (s.ok) toast(s.ok, "ok");
    else if (s.error) toast(s.error, "err");
  }, [s]);
}

/* ---------- numbers that count up when they appear ---------- */
export function CountUp({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(value); return; }
    const t0 = performance.now(), dur = 900;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      setV(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Frames pause in a background tab; the timer makes sure the real number is always shown.
    const end = setTimeout(() => { cancelAnimationFrame(raf); setV(value); }, dur + 150);
    return () => { cancelAnimationFrame(raf); clearTimeout(end); };
  }, [value]);
  return <>{prefix}{v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</>;
}

/* ---------- a short burst of confetti, once per booking, when a ride has just been completed ---------- */
export function Party({ id }: { id: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const key = `crm-party-${id}`;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch { return; }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOn(true);
    const t = setTimeout(() => setOn(false), 3200);
    return () => clearTimeout(t);
  }, [id]);
  if (!on) return null;
  return <div className="party" aria-hidden>{Array.from({ length: 44 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, "--i": i % 11, "--x": `${((i * 53) % 160) - 80}px`, background: ["#0ea5e9", "#16a34a", "#f59e0b", "#7c3aed"][i % 4] } as React.CSSProperties} />)}</div>;
}

/* ---------- copy to clipboard ---------- */
export function CopyButton({ text, label = "Copy", className = "btn soft sm" }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className={className} onClick={async () => {
      try { await navigator.clipboard.writeText(text); setDone(true); toast("Copied. Paste it into WhatsApp.", "ok"); setTimeout(() => setDone(false), 1800); }
      catch { toast("Could not copy. Select the text and copy it by hand.", "err"); }
    }}>
      {done ? <Icon.check /> : <Icon.copy />}{done ? "Copied" : label}
    </button>
  );
}

/* ---------- live badge: polls for new bookings, toasts and refreshes the page when one arrives ---------- */
export function LivePulse({ initialNew }: { initialNew: number }) {
  const router = useRouter();
  const [count, setCount] = useState(initialNew);
  const latest = useRef<string | null | undefined>(undefined);
  const reminder = useRef<string | null | undefined>(undefined);
  const [live, setLive] = useState(true);
  useEffect(() => {
    let stop = false;
    const poll = async () => {
      if (document.hidden) return;
      try {
        const r = await fetch("/api/admin/pulse", { cache: "no-store" });
        if (!r.ok) { setLive(false); return; }
        const d = (await r.json()) as { newCount: number; latestId: string | null; latestRef: string | null; latestRoute: string | null; reminderId: string | null; reminderText: string | null };
        if (stop) return;
        setLive(true); setCount(d.newCount);
        if (latest.current !== undefined && d.latestId && d.latestId !== latest.current) {
          toast(`New booking ${d.latestRef}: ${d.latestRoute}`, "info");
          router.refresh();
        }
        latest.current = d.latestId;
        if (reminder.current !== undefined && d.reminderId && d.reminderId !== reminder.current) {
          toast(`Ride reminder ${d.reminderText}`, "info");
          router.refresh();
        }
        reminder.current = d.reminderId;
      } catch { setLive(false); }
    };
    poll();
    const t = setInterval(poll, 20_000);
    const vis = () => { if (!document.hidden) poll(); };
    document.addEventListener("visibilitychange", vis);
    return () => { stop = true; clearInterval(t); document.removeEventListener("visibilitychange", vis); };
  }, [router]);
  return (
    <Link className="live" href="/admin/leads/" title={live ? "Live: checking for new bookings every 20 seconds" : "Offline: reconnecting"}>
      <span className={`pulse ${live ? "" : "off"}`} /> {live ? "Live" : "Offline"}
      {count > 0 && <b className="pill">{count} new</b>}
    </Link>
  );
}

/* ---------- command palette (Ctrl/Cmd + K) ---------- */
type Hit = { href: string; title: string; sub: string };
const ACTIONS: Hit[] = [
  { href: "/admin/inquiries/new/", title: "Add a booking", sub: "Paste a chat or type the details" },
  { href: "/admin/dashboard/", title: "Dashboard", sub: "Today, follow-ups and revenue" },
  { href: "/admin/leads/", title: "Smart inbox", sub: "Who needs a price or a follow-up now" },
  { href: "/admin/money/", title: "Money", sub: "Our revenue, driver price and client price" },
  { href: "/admin/inquiries/?view=board", title: "Pipeline board", sub: "Drag bookings between stages" },
  { href: "/admin/receipts/", title: "Receipts", sub: "Payments received" },
  { href: "/admin/quotations/", title: "Quotations", sub: "All quotations sent" },
  { href: "/admin/customers/", title: "Customers", sub: "Everyone who booked" },
  { href: "/admin/drivers/", title: "Drivers", sub: "Names, phones and cars" },
  { href: "/admin/settings/", title: "Settings", sub: "Links, copies and defaults" },
];
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "Escape") setOpen(false);
    };
    const openEv = () => setOpen(true);
    window.addEventListener("keydown", key);
    window.addEventListener("crm-search", openEv);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("crm-search", openEv); };
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q.trim().length < 2) { setHits([]); return; }
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`/api/admin/search?q=${encodeURIComponent(q.trim())}`);
        if (!r.ok) return;
        const d = (await r.json()) as { bookings: { id: string; reference: string; pickup: string; dropoff: string; name: string }[]; customers: { id: string; name: string; email: string | null; phone: string | null }[]; quotes: { id: string; reference: string; inquiryId: string; amount: string }[] };
        setHits([
          ...d.bookings.map((b) => ({ href: `/admin/inquiries/${b.id}/`, title: `${b.reference} · ${b.name}`, sub: `${b.pickup} → ${b.dropoff}` })),
          ...d.quotes.map((x) => ({ href: `/admin/inquiries/${x.inquiryId}/`, title: x.reference, sub: `Quotation · SAR ${Number(x.amount).toLocaleString("en-US")}` })),
          ...d.customers.map((c) => ({ href: `/admin/customers/?q=${encodeURIComponent(c.email || c.phone || c.name)}`, title: c.name, sub: [c.phone, c.email].filter(Boolean).join(" · ") })),
        ]);
        setSel(0);
      } catch { /* offline: keep the shortcuts */ }
    }, 180);
    return () => clearTimeout(t);
  }, [q]);

  const list = q.trim().length >= 2 ? hits : ACTIONS;
  const go = useCallback((h?: Hit) => { if (!h) return; setOpen(false); router.push(h.href); }, [router]);
  if (!open) return null;
  return (
    <div className="cmdk-back" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="cmdk" role="dialog" aria-label="Search">
        <div className="cmdk-in"><Icon.search /><input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a name, phone, reference or place…" aria-label="Search"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            else if (e.key === "Enter") go(list[sel]);
          }} /><kbd>Esc</kbd></div>
        <ul>
          {list.length === 0 && <li className="cmdk-empty">Nothing found.</li>}
          {list.map((h, i) => (
            <li key={h.href + h.title}><button type="button" className={i === sel ? "on" : ""} onMouseEnter={() => setSel(i)} onClick={() => go(h)}><b>{h.title}</b><span>{h.sub}</span></button></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export function SearchButton() {
  return <button type="button" className="searchbtn" onClick={() => window.dispatchEvent(new Event("crm-search"))}><Icon.search /><span>Search</span><kbd>Ctrl K</kbd></button>;
}
