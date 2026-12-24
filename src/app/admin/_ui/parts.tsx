import Link from "next/link";
import { statusLabel } from "@/lib/quotation";

/** Shared server-side building blocks for the CRM pages. */
export const ksa = (d: Date | string | null | undefined) =>
  d ? new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" }) : "";
export const ksaDate = (d: Date | string | null | undefined) =>
  d ? new Date(d).toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", day: "numeric", month: "short", year: "numeric" }) : "";
export const sar = (n: number | string | null | undefined) => `SAR ${Number(n ?? 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function dayLabel(ymd: string, today: string): string {
  if (ymd === today) return "Today";
  const d = new Date(`${ymd}T00:00:00Z`);
  const t = new Date(`${today}T00:00:00Z`);
  const diff = Math.round((d.getTime() - t.getTime()) / 86400000);
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  return `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })}`;
}

export function StatusBadge({ status, big }: { status: string; big?: boolean }) {
  return <span className={`badge ${status}${big ? " big" : ""}`}>{statusLabel(status)}</span>;
}

type TripLike = { id: string; reference: string; status: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; name: string };
export function TripRow({ t, today, note }: { t: TripLike; today: string; note?: string }) {
  return (
    <Link href={`/admin/inquiries/${t.id}/`} className="row">
      <span><b>{t.pickup} → {t.dropoff}</b><small>{t.name} · {t.reference}{note ? ` · ${note}` : ""}</small></span>
      <span className="when">{dayLabel(t.pickupDate, today)}<br /><small>{t.pickupTime}</small></span>
    </Link>
  );
}

export function Sparkline({ points }: { points: { d: string; v: number }[] }) {
  const w = 300, h = 46, max = Math.max(...points.map((p) => p.v), 1);
  const xy = points.map((p, i) => [(i / Math.max(points.length - 1, 1)) * w, h - 4 - (p.v / max) * (h - 10)] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Revenue, last 14 days">
      <defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0ea5e9" stopOpacity=".35" /><stop offset="1" stopColor="#0ea5e9" stopOpacity="0" /></linearGradient></defs>
      <path className="area" d={`${line} L${w},${h} L0,${h} Z`} />
      <path className="line" d={line} />
    </svg>
  );
}

export function Pager({ page, total, per, qs }: { page: number; total: number; per: number; qs: (p: string) => string }) {
  const pages = Math.max(Math.ceil(total / per), 1);
  if (pages <= 1) return null;
  return (
    <div className="pager">
      {page > 1 && <Link href={qs(String(page - 1))}>← Prev</Link>}
      <span>Page {page} of {pages}</span>
      {page < pages && <Link href={qs(String(page + 1))}>Next →</Link>}
    </div>
  );
}

/** Page banner: a real RideSaudi photo with a car driving along the bottom edge (it stands still with reduced motion). */
export function Hero({ image, title, sub, children }: { image: string; title: string; sub: string; children?: React.ReactNode }) {
  return (
    <header className="hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(11,31,58,.94) 0%,rgba(11,31,58,.72) 48%,rgba(11,31,58,.18) 100%),url(${image})` }}>
      <div><h1>{title}</h1><p>{sub}</p></div>
      {children && <div className="hero-side">{children}</div>}
      <div className="road" aria-hidden>
        <svg viewBox="0 0 92 30" width="92" height="30">
          <path d="M4 21c0-4 2-6 6-6.5l9-1.5 9-8c1.5-1.3 3-2 5-2h23c3 0 5 .8 7 2.5l8 7.5 10 2c4 .8 7 3 7 7v1c0 1-.8 2-2 2H6c-1.2 0-2-1-2-2z" fill="#e8f1fb" />
          <path d="M31 6.5h12v6.5H24zM46 6.5h12c1.5 0 2.5.4 3.5 1.3l5.5 5.2H46z" fill="#12305a" />
          <circle cx="22" cy="23" r="6" fill="#0b1f3a" /><circle cx="70" cy="23" r="6" fill="#0b1f3a" /><circle cx="22" cy="23" r="2.5" fill="#b6c6dc" /><circle cx="70" cy="23" r="2.5" fill="#b6c6dc" />
          <path d="M86 16.5l3 1.5v2h-3z" fill="#fcd34d" />
        </svg>
      </div>
    </header>
  );
}

const CARS: [RegExp, string][] = [
  [/suburban/i, "chevrolet-suburban-black-exterior"], [/tahoe/i, "chevrolet-tahoe-exterior"], [/gmc|yukon/i, "gmc-yukon-at4-exterior"], [/staria|van/i, "hyundai-staria-exterior"],
  [/taurus/i, "ford-taurus-exterior"], [/sonata/i, "hyundai-sonata-exterior"], [/camry|sedan/i, "toyota-camry-black-exterior"], [/prado/i, "toyota-prado-exterior"],
];
/** Photo of the same car model from our fleet pictures; null when we have none, so a wrong car is never shown. */
export const carPhoto = (model?: string | null) => { const f = CARS.find(([re]) => re.test(model ?? ""))?.[1]; return f ? `/images/fleet/${f}.webp` : null; };
