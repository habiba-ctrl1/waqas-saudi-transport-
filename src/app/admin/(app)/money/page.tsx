import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/server/auth/session";
import { moneyRides, moneyRows } from "@/server/services/money";
import { bucketMoney, rankMoney, sumMoney } from "@/lib/profit";
import { ksaToday } from "@/lib/quotation";
import { Icon } from "../../_ui/icons";
import { Hero, StatusBadge, dayLabel, sar } from "../../_ui/parts";
import { CountUp } from "../../_ui/ui";
import { MoneyChart, RankBars } from "../../_ui/charts";
import { MoneyForm } from "../../_ui/money-form";

export const metadata: Metadata = { title: "Money" };

export default async function Money({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requireAdmin();
  const [sp, rows, rides] = await Promise.all([searchParams, moneyRows(), moneyRides()]);
  const today = ksaToday();
  const all = sumMoney(rows), month = sumMoney(rows.filter((r) => r.day.slice(0, 7) === today.slice(0, 7)));
  const missing = rides.filter((r) => r.driver === null);
  const ahead = rides.filter((r) => r.status !== "completed" && r.client !== null);
  const list = sp.show === "missing" ? missing : rides;
  const data = { days: bucketMoney(rows, "days", today), weeks: bucketMoney(rows, "weeks", today), months: bucketMoney(rows, "months", today) };
  const known = all.revenue - all.unknown;
  return (
    <>
      <Hero image="/images/cross-border/saudi-uae-highway.webp" title="Money" sub="Our revenue is what stays with us after the driver is paid." />
      <div className="kpis">
        <div className="card kpi green lead-kpi rise" style={{ "--i": 0 } as React.CSSProperties}><span className="k-ico"><Icon.money /></span><span>Our revenue this month</span><b><CountUp value={month.profit} prefix="SAR " /></b><small>{sar(all.profit)} all time{known > 0 ? `, ${((all.profit / known) * 100).toFixed(1)}% of client price` : ""}</small></div>
        <div className="card kpi amber rise" style={{ "--i": 1 } as React.CSSProperties}><span className="k-ico"><Icon.car /></span><span>Driver price this month</span><b><CountUp value={month.driver} prefix="SAR " /></b><small>{sar(all.driver)} all time</small></div>
        <div className="card kpi rise" style={{ "--i": 2 } as React.CSSProperties}><span className="k-ico"><Icon.receipt /></span><span>Clients paid this month</span><b><CountUp value={month.revenue} prefix="SAR " /></b><small>{sar(all.revenue)} all time</small></div>
        <div className="card kpi violet rise" style={{ "--i": 3 } as React.CSSProperties}><span className="k-ico"><Icon.clock /></span><span>Confirmed, not paid yet</span><b><CountUp value={ahead.reduce((a, r) => a + Math.max(r.client! - r.paid, 0), 0)} prefix="SAR " /></b><small>{ahead.length} ride{ahead.length === 1 ? "" : "s"}{ahead.some((r) => r.profit !== null) ? `, our revenue ${sar(ahead.reduce((a, r) => a + (r.profit ?? 0), 0))}` : ""}</small></div>
      </div>
      {missing.length > 0 && <div className="callout warn"><b>{missing.length} ride{missing.length === 1 ? " has" : "s have"} no driver price.</b> Their money is shown in grey and is not counted as our revenue. <Link href="/admin/money/?show=missing#rides">Fill them in</Link></div>}
      <section className="card rise" style={{ marginBottom: 18 }}><h2><Icon.money />Our revenue and driver price</h2><MoneyChart data={data} start="months" /></section>
      <div className="grid2" style={{ marginBottom: 18 }}>
        <section className="card rise"><h2><Icon.car />Our revenue by driver</h2><RankBars rows={rankMoney(rows, (r) => r.driverName ?? "No driver set")} empty="Shows once a paid ride has a driver price." /></section>
        <section className="card rise"><h2><Icon.bookings />Our revenue by route</h2><RankBars rows={rankMoney(rows, (r) => `\u200e\u2068${r.pickup}\u2069 → \u2068${r.dropoff}\u2069`)} empty="Shows once a paid ride has a driver price." /></section>
      </div>
      <section id="rides">
        <nav className="tabs" aria-label="Rides"><Link href="/admin/money/#rides" aria-current={sp.show !== "missing" ? "page" : undefined}>All rides <i>{rides.length}</i></Link><Link href="/admin/money/?show=missing#rides" aria-current={sp.show === "missing" ? "page" : undefined}>Driver price missing <i>{missing.length}</i></Link></nav>
        {list.length === 0 ? <div className="card empty">No confirmed or completed rides here.</div> : (
          <div className="scroll"><table>
            <thead><tr><th>Ride</th><th>Travel</th><th>Driver</th><th>Status</th><th className="num">Client price</th><th>Driver price and our revenue</th></tr></thead>
            <tbody>{list.map((r) => (
              <tr key={r.id}>
                <td><Link href={`/admin/inquiries/${r.id}/`}><b><bdi>{r.pickup}</bdi> → <bdi>{r.dropoff}</bdi></b></Link><br /><small>{r.name} · {r.reference}</small></td>
                <td>{dayLabel(r.pickupDate, today)}</td><td>{r.driverName ?? "—"}</td><td><StatusBadge status={r.status} /></td>
                <td className="num"><b>{r.client === null ? "—" : sar(r.client)}</b></td>
                <td><MoneyForm key={`${r.driver}-${r.client}`} compact id={r.id} client={r.client} driver={r.driver} /></td>
              </tr>))}</tbody>
          </table></div>)}
      </section>
    </>
  );
}
