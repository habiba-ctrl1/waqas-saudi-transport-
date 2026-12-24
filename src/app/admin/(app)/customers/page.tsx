import Link from "next/link";
import type { Metadata } from "next";
import { CUSTOMER_GROUPS, customerCounts, listCustomers, type CustomerGroup } from "@/server/services/bookings";
import { Pager, StatusBadge, ksaDate, sar } from "../../_ui/parts";
import { waLink } from "@/lib/messages";
import { Icon } from "../../_ui/icons";

export const metadata: Metadata = { title: "Customers" };
const PER = 30;
const LABEL: Record<CustomerGroup, string> = { new: "New inquiries", old: "Old inquiries", booked: "Booked with us" };

export default async function Customers({ searchParams }: { searchParams: Promise<{ q?: string; page?: string; group?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const page = Math.max(Number(sp.page) || 1, 1);
  const group = CUSTOMER_GROUPS.find((g) => g === sp.group);
  const [{ rows, total }, counts] = await Promise.all([listCustomers({ q, group, limit: PER, offset: (page - 1) * PER }), customerCounts()]);
  const qs = (p: string) => `?${new URLSearchParams({ ...(q ? { q } : {}), ...(group ? { group } : {}), page: p })}`;
  return (
    <>
      <div className="page-head"><div><h1>Customers ({counts.all})</h1><p className="sub">Everyone who asked for a ride, in one place. New: travel date ahead. Old: date passed or closed without a booking.</p></div></div>
      <nav className="tabs" aria-label="Customer groups"><Link href="/admin/customers/" aria-current={!group ? "page" : undefined}>All <i>{counts.all}</i></Link>{CUSTOMER_GROUPS.map((g) => <Link key={g} href={`/admin/customers/?group=${g}`} aria-current={group === g ? "page" : undefined}>{LABEL[g]} <i>{counts[g]}</i></Link>)}</nav>
      <form className="filters" method="get">{group && <input type="hidden" name="group" value={group} />}<input name="q" placeholder="Search name, email or phone" defaultValue={q ?? ""} aria-label="Search customers" /><button className="btn soft">Search</button></form>
      {rows.length === 0 ? <div className="card empty">No customers match.</div> : (
        <div className="scroll"><table>
          <thead><tr><th>Customer</th><th>Contact</th><th>Bookings</th><th className="num">Paid</th><th>Latest trip</th><th>Travel date</th><th>Price sent</th><th>Status</th><th>Since</th></tr></thead>
          <tbody>{rows.map((c) => (
            <tr key={c.id}>
              <td><b>{c.name}</b>{c.bookings > 1 && <> <span className="badge accepted">Repeat</span></>}</td>
              <td>{c.phone && <>{waLink(c.phone, "") ? <a href={waLink(c.phone, "")!} target="_blank" rel="noopener noreferrer"><Icon.whatsapp /> {c.phone}</a> : c.phone}<br /></>}<small>{c.email}</small></td>
              <td>{c.bookings}</td>
              <td className="num">{Number(c.spent) > 0 ? sar(c.spent) : "—"}</td>
              <td>{c.lastBookingId ? <Link href={`/admin/inquiries/${c.lastBookingId}/`}>{c.lastRoute}</Link> : "—"}</td>
              <td style={{ whiteSpace: "nowrap" }}>{c.lastDate ?? "—"}</td><td>{c.priceSent ? "Yes" : "No"}</td><td>{c.lastStatus ? <StatusBadge status={c.lastStatus} /> : "—"}</td>
              <td>{ksaDate(c.createdAt)}</td>
            </tr>))}</tbody>
        </table></div>)}
      <Pager page={page} total={total} per={PER} qs={qs} />
    </>
  );
}
