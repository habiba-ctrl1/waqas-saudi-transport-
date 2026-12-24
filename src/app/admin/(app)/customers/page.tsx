import Link from "next/link";
import type { Metadata } from "next";
import { CUSTOMER_GROUPS, customerCounts, listCustomers, type CustomerGroup } from "@/server/services/bookings";
import { Pager, StatusBadge, ksaDate, sar } from "../../_ui/parts";
import { waLink } from "@/lib/messages";
import { PriceMark } from "./price-mark";
import { ksaToday, stageOf } from "@/lib/quotation";
import { CountUp } from "../../_ui/ui";
import { Icon } from "../../_ui/icons";

export const metadata: Metadata = { title: "Customers" };
const PER = 30;
const LABEL: Record<CustomerGroup, string> = { new: "New inquiries", old: "Old inquiries", booked: "Booked with us" };

export default async function Customers({ searchParams }: { searchParams: Promise<{ q?: string; page?: string; group?: string; price?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const page = Math.max(Number(sp.page) || 1, 1);
  const group = CUSTOMER_GROUPS.find((g) => g === sp.group);
  const price = sp.price === "given" || sp.price === "missing" ? sp.price : undefined;
  const today = ksaToday();
  const link = (p: { group?: string; price?: string }) => `/admin/customers/?${new URLSearchParams(Object.entries({ q, group, price, ...p }).filter(([, v]) => v) as [string, string][])}`;
  const [{ rows, total }, counts] = await Promise.all([listCustomers({ q, group, price, limit: PER, offset: (page - 1) * PER }), customerCounts({ group, price })]);
  const qs = (p: string) => `?${new URLSearchParams({ ...(q ? { q } : {}), ...(group ? { group } : {}), ...(price ? { price } : {}), page: p })}`;
  return (
    <>
      <div className="page-head"><div><h1>Customers ({total})</h1><p className="sub">Everyone who asked for a ride, in one place. New: travel date ahead. Old: date passed or closed without a booking.</p></div></div>
      <div className="kpis price-tiles">
        <Link href={link({ price: undefined })} aria-current={!price ? "page" : undefined} className="card kpi hover rise"><span className="k-ico"><Icon.users /></span><span>All customers</span><b><CountUp value={counts.all} /></b><small>{group ? LABEL[group] : "Everyone who asked"}</small></Link>
        <Link href={link({ price: "given" })} aria-current={price === "given" ? "page" : undefined} className="card kpi green hover rise" style={{ "--i": 1 } as React.CSSProperties}><span className="k-ico"><Icon.check /></span><span>Price given</span><b><CountUp value={counts.given} /></b><small>They know our price</small></Link>
        <Link href={link({ price: "missing" })} aria-current={price === "missing" ? "page" : undefined} className="card kpi amber hover rise" style={{ "--i": 2 } as React.CSSProperties}><span className="k-ico"><Icon.clock /></span><span>Price not given</span><b><CountUp value={counts.missing} /></b><small>No price on record yet</small></Link>
      </div>
      <nav className="tabs" aria-label="Customer groups"><Link href={link({ group: undefined })} aria-current={!group ? "page" : undefined}>All <i>{counts.groups}</i></Link>{CUSTOMER_GROUPS.map((g) => <Link key={g} href={link({ group: g })} aria-current={group === g ? "page" : undefined}>{LABEL[g]} <i>{counts[g]}</i></Link>)}</nav>
      <form className="filters" method="get">{group && <input type="hidden" name="group" value={group} />}{price && <input type="hidden" name="price" value={price} />}<input name="q" placeholder="Search name, email or phone" defaultValue={q ?? ""} aria-label="Search customers" /><button className="btn soft">Search</button></form>
      {rows.length === 0 ? <div className="card empty">No customers match.</div> : (
        <div className="scroll"><table>
          <thead><tr><th>Customer</th><th>Price</th><th>Contact</th><th>Bookings</th><th className="num">Paid</th><th>Latest trip</th><th>Travel date</th><th>Status</th><th>Since</th></tr></thead>
          <tbody>{rows.map((c) => (
            <tr key={c.id}>
              <td><b>{c.name}</b>{c.bookings > 1 && <> <span className="badge accepted">Repeat</span></>}</td>
              <td>{c.priceSent
                ? <><span className="badge accepted"><Icon.check />Given</span>{c.priceAmount && <b style={{ display: "block", marginTop: 4 }}>{sar(c.priceAmount)}</b>}{c.priceSentAt && <small>{ksaDate(c.priceSentAt)}</small>}</>
                : <><span className="badge lost">Not given</span>{c.lastBookingId && ["new", "pending", "quoted"].includes(stageOf(c.lastStatus ?? "")) && <PriceMark id={c.lastBookingId} old={(c.lastDate ?? "") < today} />}</>}</td>
              <td>{c.phone && <>{!waLink(c.phone, "") ? c.phone : c.lastBookingId ? <Link href={`/admin/send/${c.lastBookingId}/`}><Icon.whatsapp /> {c.phone}</Link> : <a href={waLink(c.phone, "")!} target="_blank" rel="noopener noreferrer"><Icon.whatsapp /> {c.phone}</a>}<br /></>}<small>{c.email}</small></td>
              <td>{c.bookings}</td>
              <td className="num">{Number(c.spent) > 0 ? sar(c.spent) : "—"}</td>
              <td>{c.lastBookingId ? <Link href={`/admin/inquiries/${c.lastBookingId}/`}>{c.lastRoute}</Link> : "—"}</td>
              <td style={{ whiteSpace: "nowrap" }}>{c.lastDate ?? "—"}</td><td>{c.lastStatus ? <StatusBadge status={c.lastStatus} /> : "—"}</td>
              <td>{ksaDate(c.createdAt)}</td>
            </tr>))}</tbody>
        </table></div>)}
      <Pager page={page} total={total} per={PER} qs={qs} />
    </>
  );
}
