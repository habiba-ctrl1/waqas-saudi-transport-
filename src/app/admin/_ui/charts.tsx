"use client";
import { useState } from "react";
import type { Bucket, Period, Ranked } from "@/lib/profit";

const sar = (n: number) => `SAR ${Math.round(n).toLocaleString("en-US")}`;
/** Clean axis: 0, step, 2 x step ... just above the tallest column. */
function scale(max: number) {
  if (max <= 0) return { top: 1000, ticks: [0, 500, 1000] };
  const raw = max / 4, pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw)!;
  const n = Math.ceil(max / step);
  return { top: n * step, ticks: Array.from({ length: n + 1 }, (_, i) => i * step) };
}
const tickText = (n: number, top: number) => (top >= 10000 ? `${+(n / 1000).toFixed(1)}K` : n.toLocaleString("en-US"));
const PERIOD: Record<Period, string> = { days: "14 days", weeks: "12 weeks", months: "12 months" };

/** Every column is the money received, split into driver price, profit and rides whose driver price is still missing. */
export function MoneyChart({ data, start = "weeks" }: { data: Record<Period, Bucket[]>; start?: Period }) {
  const [period, setPeriod] = useState<Period>(start);
  const [on, setOn] = useState<number | null>(null);
  const rows = data[period];
  const { top, ticks } = scale(Math.max(...rows.map((r) => r.revenue)));
  const total = rows.reduce((a, r) => ({ revenue: a.revenue + r.revenue, driver: a.driver + r.driver, profit: a.profit + r.profit, unknown: a.unknown + r.unknown }), { revenue: 0, driver: 0, profit: 0, unknown: 0 });
  const best = rows.reduce((b, r, i) => (r.profit > (rows[b]?.profit ?? 0) ? i : b), 0);
  const pc = (v: number) => `${(Math.max(v, 0) / top) * 100}%`;
  return (
    <div className="viz">
      <div className="viz-head">
        <ul className="legend"><li><i className="s-driver" />Driver price</li><li><i className="s-profit" />Our revenue</li><li><i className="s-unknown" />Driver price missing</li></ul>
        <div className="chips" role="group" aria-label="Period">{(Object.keys(PERIOD) as Period[]).map((p) => <button key={p} type="button" aria-pressed={p === period} onClick={() => { setPeriod(p); setOn(null); }}>{PERIOD[p]}</button>)}</div>
      </div>
      <div className="plot" onMouseLeave={() => setOn(null)}>
        <div className="y" aria-hidden>{ticks.map((t) => <span key={t} style={{ bottom: pc(t) }}>{tickText(t, top)}</span>)}</div>
        <div className="cols" key={period}>
          {ticks.map((t) => <hr key={t} style={{ bottom: pc(t) }} />)}
          {rows.map((r, i) => (
            <button key={r.key} type="button" className={`colm${on === i ? " on" : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onBlur={() => setOn(null)} onClick={() => setOn(i)}
              aria-label={`${r.label}: client paid ${sar(r.revenue)}, driver price ${sar(r.driver)}, our revenue ${sar(r.profit)}${r.unknown ? `, driver price missing for ${sar(r.unknown)}` : ""}`}>
              <span className="colstack" style={{ "--i": i } as React.CSSProperties}>
                {i === best && r.profit > 0 && <em>Ours {Math.round(r.profit).toLocaleString("en-US")}</em>}
                {r.unknown > 0 && <i className="s-unknown" style={{ height: pc(r.unknown) }} />}
                {r.profit > 0 && <i className="s-profit" style={{ height: pc(r.profit) }} />}
                {r.driver > 0 && <i className="s-driver" style={{ height: pc(Math.min(r.driver, r.revenue - r.unknown)) }} />}
              </span>
              <small>{r.label}</small>
            </button>
          ))}
          {on !== null && rows[on] && (
            <div className="tip" style={{ left: `${((on + 0.5) / rows.length) * 100}%`, transform: `translateX(${on < 2 ? "-10%" : on > rows.length - 3 ? "-90%" : "-50%"})` }}>
              <b>{period === "weeks" ? `Week from ${rows[on].label}` : rows[on].label}</b>
              <span>Client paid <b>{sar(rows[on].revenue)}</b></span><span><i className="s-driver" />Driver <b>{sar(rows[on].driver)}</b></span>
              <span><i className="s-profit" />{rows[on].profit < 0 ? "Loss" : "Our revenue"} <b>{sar(rows[on].profit)}</b></span>
              {rows[on].unknown > 0 && <span><i className="s-unknown" />Missing <b>{sar(rows[on].unknown)}</b></span>}
            </div>
          )}
        </div>
      </div>
      {total.revenue === 0 && <p className="hint">No payments in this period.</p>}
      <details><summary>Show as a table</summary>
        <div className="scroll"><table><thead><tr><th>Period</th><th className="num">Client paid</th><th className="num">Driver price</th><th className="num">Our revenue</th><th className="num">Driver price missing</th></tr></thead>
          <tbody>{rows.filter((r) => r.revenue > 0).map((r) => <tr key={r.key}><td>{r.label}</td><td className="num">{sar(r.revenue)}</td><td className="num">{sar(r.driver)}</td><td className="num">{sar(r.profit)}</td><td className="num">{r.unknown ? sar(r.unknown) : "0"}</td></tr>)}
            <tr><td><b>Total</b></td><td className="num"><b>{sar(total.revenue)}</b></td><td className="num"><b>{sar(total.driver)}</b></td><td className="num"><b>{sar(total.profit)}</b></td><td className="num"><b>{total.unknown ? sar(total.unknown) : "0"}</b></td></tr></tbody></table></div>
      </details>
    </div>
  );
}

/** Profit per driver or route. One series, so no legend; the number sits at the end of each bar. */
export function RankBars({ rows, empty }: { rows: Ranked[]; empty: string }) {
  const list = rows.filter((r) => r.driver > 0 || r.profit !== 0).slice(0, 8);
  const max = Math.max(...list.map((r) => r.profit), 1);
  if (!list.length) return <p className="muted">{empty}</p>;
  return (
    <ul className="rank">{list.map((r, i) => (
      <li key={r.name} title={`${r.rides} ride${r.rides === 1 ? "" : "s"}, client paid ${sar(r.revenue)}, driver ${sar(r.driver)}`}>
        <span><bdi>{r.name}</bdi><small> {r.rides} ride{r.rides === 1 ? "" : "s"}</small></span>
        <div><i style={{ width: `${(Math.max(r.profit, 0) / max) * 100}%`, "--i": i } as React.CSSProperties} /><b>{sar(r.profit)}</b></div>
      </li>
    ))}</ul>
  );
}
