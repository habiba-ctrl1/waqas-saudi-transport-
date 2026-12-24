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
import { Sparkline, TripRow, ksa, sar } from "../../_ui/parts";
import { CountUp } from "../../_ui/ui";

export const metadata: Metadata = { title: "Dashboard" };

function greeting() {
  const h = Number(new Date().toLocaleString("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", hour12: false }));
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function Dashboard() {
  const me = await requireAdmin();
  const now = new Date();
  const [d, pc, rides, mail] = await Promise.all([dashboardData(), partnerCounts().catch(() => ({} as Record<string, number>)), upcomingRides(14, now), emailHealth()]);
  const sum = (g: keyof typeof STATUS_GROUPS) => STATUS_GROUPS[g].reduce((a, s) => a + (d.byStatus[s] ?? 0), 0);
  const delta = d.revenue.last > 0 ? Math.round(((d.revenue.month - d.revenue.last) / d.revenue.last) * 100) : null;
  const attention = d.followUps.length + d.overdue.length + d.awaiting.length;
  const dateText = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  let i = 0;
  const r = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <>
      <div className="page-head">
        <div><h1>{greeting()}, {me.name.split(" ")[0]}</h1><p className="sub">{dateText} · Saudi time</p></div>
        <Link href="/admin/inquiries/new/" className="btn"><Icon.plus />Add booking</Link>
      </div>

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
        <div className="card kpi green rise" style={r()}>
          <span className="k-ico"><Icon.receipt /></span><span>Revenue this month</span>
          <b><CountUp value={d.revenue.month} prefix="SAR " /></b>
          <small>{delta === null ? `${d.revenue.receipts} receipts all time` : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta)}% vs last month`}</small>
          <Sparkline points={d.spark} />
        </div>
        <Link href="/admin/inquiries/?group=new" className="card kpi hover rise" style={r()}>
          <span className="k-ico"><Icon.bell /></span><span>New requests</span><b><CountUp value={sum("new")} /></b><small>Reply to these first</small>
        </Link>
        <Link href="/admin/inquiries/?group=quoted" className="card kpi amber hover rise" style={r()}>
          <span className="k-ico"><Icon.quote /></span><span>Waiting for customer</span><b><CountUp value={sum("quoted")} /></b><small>{d.awaiting.length ? `${d.awaiting.length} quiet for 1+ day` : "Quotations sent"}</small>
        </Link>
        <Link href="/admin/inquiries/?group=confirmed" className="card kpi violet hover rise" style={r()}>
          <span className="k-ico"><Icon.car /></span><span>Confirmed trips</span><b><CountUp value={sum("confirmed")} /></b><small>{d.todays.length} today · {d.upcoming.length} this week</small>
        </Link>
      </div>

      {attention > 0 && (
        <section className="card rise" style={{ ...r(), marginBottom: 18, borderColor: "#fcd34d" }}>
          <h2><Icon.bell />Needs your attention <span className="badge q-sent">{attention}</span></h2>
          <div className="grid3">
            {d.overdue.length > 0 && <div><h3>Trip date passed: record payment</h3><ul className="list">{d.overdue.map((t) => <li key={t.id}><TripRow t={t} today={d.today} /></li>)}</ul></div>}
            {d.followUps.length > 0 && <div><h3>Follow-ups due</h3><ul className="list">{d.followUps.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={`reminder ${t.followUpAt}`} /></li>)}</ul></div>}
            {d.awaiting.length > 0 && <div><h3>Quoted, no reply yet</h3><ul className="list">{d.awaiting.map((t) => <li key={t.id}><TripRow t={t} today={d.today} /></li>)}</ul></div>}
          </div>
        </section>
      )}

      <div className="grid2">
        <section className="card rise" style={r()}>
          <h2><Icon.clock />Today</h2>
          {d.todays.length === 0 ? <p className="muted">No trips today.</p> : <ul className="list">{d.todays.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={t.driverName ? `driver ${t.driverName}` : "no driver yet"} /></li>)}</ul>}
        </section>
        <section className="card rise" style={r()}>
          <h2><Icon.spark />New requests</h2>
          {d.fresh.length === 0 ? <p className="muted">Nothing new. 🎉</p> : <ul className="list">{d.fresh.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={`received ${ksa(t.createdAt)}`} /></li>)}</ul>}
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
            <div><dt>This month</dt><dd>{sar(d.revenue.month)}</dd></div>
            <div><dt>Last month</dt><dd>{sar(d.revenue.last)}</dd></div>
            <div><dt>All time</dt><dd>{sar(d.revenue.all)} · {d.revenue.receipts} receipts</dd></div>
            <div><dt>Completed trips</dt><dd>{sum("completed")}</dd></div>
            <div><dt>Partner applications</dt><dd><Link href="/admin/partners/?status=new">{pc.new ?? 0} new</Link> · <Link href="/admin/partners/?status=under_verification">{pc.under_verification ?? 0} in verification</Link></dd></div>
          </dl>
          <div className="actions"><Link className="btn soft sm" href="/admin/receipts/">Receipts</Link><a className="btn soft sm" href="/api/admin/export/"><Icon.download />Export bookings (CSV)</a></div>
        </section>
      </div>
    </>
  );
}
