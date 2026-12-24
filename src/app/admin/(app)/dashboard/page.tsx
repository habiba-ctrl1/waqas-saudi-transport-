/* eslint-disable @next/next/no-html-link-for-pages -- CSV export is a file download, not a page */
import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/server/auth/session";
import { dashboardData, emailHealth } from "@/server/services/bookings";
import { upcomingRides } from "@/server/services/reminders";
import { timeLeft } from "@/lib/reminders";
import { partnerCounts } from "@/server/services/partners";
import { STATUS_GROUPS } from "@/lib/quotation";
import { Icon } from "../../_ui/icons";
import { Hero, TripRow, ksa, sar } from "../../_ui/parts";
import { CountUp } from "../../_ui/ui";
import { MoneyChart } from "../../_ui/charts";
import { smartInbox } from "@/server/services/leads";
import { moneyRows } from "@/server/services/money";
import { bucketMoney, sumMoney } from "@/lib/profit";

export const metadata: Metadata = { title: "Dashboard" };

function greeting() {
  const h = Number(new Date().toLocaleString("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", hour12: false }));
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function Dashboard() {
  const me = await requireAdmin();
  const now = new Date();
  const [d, pc, rides, mail, box, rows] = await Promise.all([dashboardData(), partnerCounts().catch(() => ({} as Record<string, number>)), upcomingRides(14, now), emailHealth(), smartInbox(now), moneyRows()]);
  const money = sumMoney(rows.filter((x) => x.day.slice(0, 7) === d.today.slice(0, 7))), allMoney = sumMoney(rows);
  const chart = { days: bucketMoney(rows, "days", d.today), weeks: bucketMoney(rows, "weeks", d.today), months: bucketMoney(rows, "months", d.today) };
  const lastMonth = chart.months[chart.months.length - 2].profit;
  const delta = lastMonth > 0 ? Math.round(((money.profit - lastMonth) / lastMonth) * 100) : null;
  const todo = box.leads.filter((l) => l.bucket === "price" || l.bucket === "follow").slice(0, 6);
  const passed = box.counts.past_price + box.counts.past_silent;
  const sum = (g: keyof typeof STATUS_GROUPS) => STATUS_GROUPS[g].reduce((a, s) => a + (d.byStatus[s] ?? 0), 0);
  
  const dateText = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  let i = 0;
  const r = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <>
      <Hero image="/images/services/suv-chauffeur-hotel-riyadh-blue-hour.webp" title={`${greeting()}, ${me.name.split(" ")[0]}`} sub={`${dateText}, Saudi time. ${box.counts.price + box.counts.follow ? `${box.counts.price + box.counts.follow} customers need you today.` : "Everyone has been answered."}`}>
        <Link href="/admin/leads/" className="btn"><Icon.inbox />Open Smart inbox</Link>
      </Hero>

      {mail?.status === "failed" && (
        <div className="callout bad" role="alert"><b>Emails are not going out.</b> The last one failed {ksa(mail.createdAt)}. Quotations, receipts and reminders cannot be emailed until the email connection is fixed in Hostinger. Until then, download the PDF and send it on WhatsApp.</div>
      )}

      <section className="card rise" style={{ marginBottom: 18 }}>
        <h2><Icon.car />Upcoming rides <span className="badge">{rides.length}</span></h2>
        {rides.length === 0 ? <p className="muted">No confirmed rides in the next 14 days.</p> : (
          <ul className="list">
            {rides.slice(0, 12).map(({ inquiry: b, customer: c, leg, at, timeKnown }) => {
              const soon = at.getTime() - now.getTime() < 24 * 3600_000;
              return (
                <li key={b.id + leg}><Link href={`/admin/inquiries/${b.id}/`} className="row">
                  <span><b>{leg === "return" ? `${b.dropoff} → ${b.pickup} (return)` : `${b.pickup} → ${b.dropoff}`}</b><small>{c.name} · {ksa(at)}{timeKnown ? "" : " (time not set)"} · {b.vehicleModel || b.vehiclePref || "vehicle not set"}</small></span>
                  <span className="when"><span className={`badge ${soon ? "q-sent" : ""}`}>{timeLeft(at, now)}</span><br /><small>{b.driverName ? `Driver: ${b.driverName}` : <b className="err">No driver</b>}</small></span>
                </Link></li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="kpis">
        <Link href="/admin/money/" className="card kpi green lead-kpi hover rise" style={r()}>
          <span className="k-ico"><Icon.money /></span><span>Our revenue this month</span><b><CountUp value={money.profit} prefix="SAR " /></b>
          <small>{money.unknown > 0 ? `Driver price missing for ${sar(money.unknown)}` : delta === null ? `${sar(allMoney.profit)} all time` : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta)}% vs last month`}</small>
        </Link>
        <div className="card kpi rise" style={r()}>
          <span className="k-ico"><Icon.receipt /></span><span>Clients paid this month</span>
          <b><CountUp value={d.revenue.month} prefix="SAR " /></b>
          <small>Driver price {sar(money.driver)}</small>
        </div>
        <Link href="/admin/leads/?tab=price" className="card kpi hover rise" style={r()}>
          <span className="k-ico"><Icon.bell /></span><span>Need a price</span><b><CountUp value={box.counts.price} /></b><small>{box.hot ? `${box.hot} hot. ` : ""}Travel date still ahead</small>
        </Link>
        <Link href="/admin/leads/?tab=follow" className="card kpi amber hover rise" style={r()}>
          <span className="k-ico"><Icon.quote /></span><span>Follow up</span><b><CountUp value={box.counts.follow} /></b><small>{box.counts.waiting} more waiting for an answer</small>
        </Link>
        <Link href="/admin/inquiries/?group=confirmed" className="card kpi violet hover rise" style={r()}>
          <span className="k-ico"><Icon.car /></span><span>Confirmed trips</span><b><CountUp value={sum("confirmed")} /></b><small>{d.todays.length} today · {d.upcoming.length} this week</small>
        </Link>
      </div>

      {d.overdue.length > 0 && (
        <section className="card rise" style={{ ...r(), marginBottom: 18, borderColor: "#fcd34d" }}>
          <h2><Icon.bell />Ride done? Record the payment <span className="badge q-sent">{d.overdue.length}</span></h2>
          <ul className="list">{d.overdue.map((t) => <li key={t.id}><TripRow t={t} today={d.today} /></li>)}</ul>
        </section>
      )}

      <section className="card rise" style={{ ...r(), marginBottom: 18 }}>
        <h2><Icon.money />Our revenue and driver price <Link href="/admin/money/" className="more">Open Money</Link></h2>
        <MoneyChart data={chart} />
      </section>

      <div className="grid2">
        <section className="card rise" style={r()}>
          <h2><Icon.clock />Today</h2>
          {d.todays.length === 0 ? <p className="muted">No trips today.</p> : <ul className="list">{d.todays.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={t.driverName ? `driver ${t.driverName}` : "no driver yet"} /></li>)}</ul>}
        </section>
        <section className="card rise" style={r()}>
          <h2><Icon.spark />Answer these first <Link href="/admin/leads/" className="more">See all</Link></h2>
          {todo.length === 0 ? <p className="muted">Everyone has been answered.</p> : <ul className="list">{todo.map((t) => <li key={t.id} className="with-wa"><Link href={`/admin/inquiries/${t.id}/`} className="row"><span><b><bdi>{t.pickup}</bdi> → <bdi>{t.dropoff}</bdi></b><small>{t.name} · {t.next}</small></span><span className={`heat ${t.heat}`}><i style={{ "--p": `${t.score}%` } as React.CSSProperties} />{t.heat === "hot" ? "Hot" : t.heat === "warm" ? "Warm" : "Cold"}</span></Link>{t.phone && <Link href={`/admin/send/${t.id}/`} className="btn wa sm" aria-label={`WhatsApp ${t.name}`}><Icon.whatsapp /></Link>}</li>)}</ul>}
          {passed > 0 && <p className="hint" style={{ marginTop: 10 }}>{passed} old enquir{passed === 1 ? "y has" : "ies have"} a travel date that passed. <Link href="/admin/leads/?tab=past_silent">Clean them up</Link></p>}
        </section>
      </div>

      <div className="grid2" style={{ marginTop: 16 }}>
        <section className="card rise" style={r()}>
          <h2>Latest activity</h2>
          {d.recent.length === 0 ? <p className="muted">No activity yet.</p> : (
            <ul className="timeline">{d.recent.map((a) => <li key={a.id}><time>{ksa(a.createdAt)}</time> <Link href={`/admin/inquiries/${a.inquiryId}/`}><b>{a.reference}</b></Link> {a.summary}</li>)}</ul>
          )}
        </section>
        <section className="card rise" style={r()}>
          <h2>Money &amp; partners</h2>
          <dl className="dl">
            <div><dt>Clients paid, this month</dt><dd>{sar(d.revenue.month)}</dd></div>
            <div><dt>Clients paid, last month</dt><dd>{sar(d.revenue.last)}</dd></div>
            <div><dt>Clients paid, all time</dt><dd>{sar(d.revenue.all)} · {d.revenue.receipts} receipts</dd></div>
            <div><dt><b>Our revenue, all time</b></dt><dd>{sar(allMoney.profit)}{allMoney.unknown > 0 ? ` (driver price missing for ${sar(allMoney.unknown)})` : ""}</dd></div>
            <div><dt>Completed trips</dt><dd>{sum("completed")}</dd></div>
            <div><dt>Partner applications</dt><dd><Link href="/admin/partners/?status=new">{pc.new ?? 0} new</Link> · <Link href="/admin/partners/?status=under_verification">{pc.under_verification ?? 0} in verification</Link></dd></div>
          </dl>
          <div className="actions"><Link className="btn soft sm" href="/admin/receipts/">Receipts</Link><a className="btn soft sm" href="/api/admin/export/"><Icon.download />Export bookings (CSV)</a></div>
        </section>
      </div>
    </>
  );
}
