/* eslint-disable @next/next/no-html-link-for-pages -- CSV export is a file download, not a page */
import Link from "next/link";
import type { Metadata } from "next";
import { inquiryCounts, listInquiries, SERVICE_FILTERS, type ServiceFilter } from "@/server/services/inquiry";
import { listBoard } from "@/server/services/bookings";
import { GROUP_LABEL, INQUIRY_STATUSES, STATUS_GROUPS, statusLabel, type StatusGroup } from "@/lib/quotation";
import { ksaToday } from "@/lib/quotation";
import { waLink } from "@/lib/messages";
import { clientPrice, profitOf } from "@/lib/profit";
import { Icon } from "../../_ui/icons";
import { Pager, StatusBadge, sar } from "../../_ui/parts";
import { Board, type BoardItem } from "./board";
import { RowActions } from "./row-actions";

export const metadata: Metadata = { title: "Bookings" };

const PAGE = 25;

const GROUPS = Object.keys(STATUS_GROUPS) as StatusGroup[];
const SERVICE_LABEL: Record<ServiceFilter, string> = { luxury_car_recovery: "Luxury car recovery", heavy: "Heavy transport & satha", passenger: "Passenger transfers" };
/** Short service tag on each row: luxury and heavy leads stand out from passenger transfers. */
const serviceTag = (k: string | null) => (k === "luxury_car_recovery" ? "Luxury car recovery" : k?.startsWith("heavy_") ? `Heavy: ${k.slice(6).replace(/_/g, " ")}` : null);

export default async function Inquiries({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; group?: string; page?: string; view?: string; service?: string; when?: string }> }) {
  const sp = await searchParams;
  const board = sp.view === "board";
  const page = Math.max(Number(sp.page) || 1, 1);
  const status = (INQUIRY_STATUSES as readonly string[]).includes(sp.status ?? "") ? sp.status : undefined;
  const group = GROUPS.includes(sp.group as StatusGroup) ? (sp.group as StatusGroup) : undefined;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const service = (SERVICE_FILTERS as readonly string[]).includes(sp.service ?? "") ? (sp.service as ServiceFilter) : undefined;

  const when = sp.when === "upcoming" || sp.when === "past" ? sp.when : undefined;
  const today = ksaToday();

  const head = (
    <div className="page-head">
      <div><h1>{board ? "Pipeline board" : "Bookings"}</h1><p className="sub">{board ? "Drag a booking to the next stage. Open it to quote, assign a driver or record payment." : "Every request, from the website and the ones you add yourself."}</p></div>
      <div className="inline">
        <div className="seg" role="tablist" aria-label="View"><Link href="/admin/inquiries/" className={board ? "" : "on"}>List</Link><Link href="/admin/inquiries/?view=board" className={board ? "on" : ""}>Board</Link></div>
        <Link href="/admin/inquiries/new/" className="btn"><Icon.plus />Add booking</Link>
      </div>
    </div>
  );

  if (board) {
    const rows = await listBoard();
    const items: BoardItem[] = rows.map((r) => ({
      id: r.id, reference: r.reference, status: r.status, pickup: r.pickup, dropoff: r.dropoff, pickupDate: r.pickupDate, pickupTime: r.pickupTime, adults: r.adults,
      vehiclePref: r.vehiclePref, followUpAt: r.followUpAt, name: r.name, phone: r.phone, quoted: r.quoted, paid: r.paid,
    }));
    return <>{head}<Board items={items} today={today} /></>;
  }

  const [{ rows, total }, counts] = await Promise.all([
    listInquiries({ q, status, service, when, statuses: group ? STATUS_GROUPS[group] : undefined, limit: PAGE, offset: (page - 1) * PAGE }),
    inquiryCounts(),
  ]);
  const gc = (g: StatusGroup) => STATUS_GROUPS[g].reduce((a, s) => a + (counts.byStatus[s] ?? 0), 0);
  const qs = (p: Record<string, string | undefined>) => `?${new URLSearchParams(Object.entries({ q, status, group, service, when, page: "1", ...p }).filter(([, v]) => v) as [string, string][])}`;
  return (
    <>
      {head}
      <nav className="tabs" aria-label="Booking groups">
        <Link href={qs({ group: undefined, status: undefined })} aria-current={!group && !status ? "page" : undefined}>All <i>{counts.total}</i></Link>
        {GROUPS.map((g) => <Link key={g} href={qs({ group: g, status: undefined })} aria-current={group === g ? "page" : undefined}>{GROUP_LABEL[g]} <i>{gc(g)}</i></Link>)}
      </nav>
      <form className="filters" method="get">
        {group && <input type="hidden" name="group" value={group} />}
        <input name="q" placeholder="Search name, email, phone, reference, place" defaultValue={q ?? ""} aria-label="Search" />
        <select name="status" defaultValue={status ?? ""} aria-label="Exact status">
          <option value="">Any status</option>
          {INQUIRY_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </select>
        <select name="service" defaultValue={service ?? ""} aria-label="Service">
          <option value="">Any service</option>
          {SERVICE_FILTERS.map((f) => <option key={f} value={f}>{SERVICE_LABEL[f]}</option>)}
        </select>
        <select name="when" defaultValue={when ?? ""} aria-label="Travel date">
          <option value="">Any travel date</option><option value="upcoming">Date ahead</option><option value="past">Date passed</option>
        </select>
        <button className="btn soft">Filter</button>
        <a className="btn soft" href="/api/admin/export/"><Icon.download />CSV</a>
      </form>
      {rows.length === 0 ? <div className="card empty">No bookings match. <Link href="/admin/inquiries/new/">Add one</Link>.</div> : (
        <div className="scroll"><table>
          <thead><tr><th>Ref</th><th>Customer</th><th>Route</th><th>Travel</th><th>Pax</th><th>Vehicle</th><th>Price</th><th>Status</th><th>Mark</th><th>Received (KSA)</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><Link href={`/admin/inquiries/${r.id}/`}><b>{r.reference}</b></Link>{r.source === "manual" && <><br /><small>added by hand</small></>}{r.quotes > 0 && <><br /><small>{r.quotes} quote{r.quotes > 1 ? "s" : ""}</small></>}</td>
              <td>{r.name}<br /><small>{r.phone}{r.email ? ` · ${r.email}` : ""}</small></td>
              <td><Link href={`/admin/inquiries/${r.id}/`}>{r.pickup} → {r.dropoff}</Link>{r.tripType === "round_trip" && <><br /><small>Round trip</small></>}</td>
              <td>{r.pickupDate} {r.pickupTime}{r.pickupDate < today && !["completed", "lost", "cancelled"].includes(r.status) && <><br /><span className="badge lost">Date passed</span></>}</td>
              <td>{r.adults}</td>
              <td>{r.vehiclePref ?? "—"}{serviceTag(r.serviceKey) && <><br /><small><b>{serviceTag(r.serviceKey)}</b></small></>}</td>
              <td>{(() => {
                const client = clientPrice({ status: r.status, paid: Number(r.paid), quoted: r.quoted === null ? null : Number(r.quoted) });
                const profit = profitOf(client, r.driverCost === null ? null : Number(r.driverCost));
                return <>{client !== null && <b>{sar(client)}</b>}{profit !== null && <><br /><small>our revenue {sar(profit)}</small></>}{client === null && <small>{r.priceSentAt ? "Sent" : "Not sent"}</small>}</>;
              })()}</td>
              <td><StatusBadge status={r.status} />{r.driverName && <><br /><small>{r.driverName}</small></>}</td>
              <td><RowActions id={r.id} status={r.status} wa={waLink(r.phone, `Hello ${r.name}, this is RideSaudi about your transfer enquiry.`)} /></td>
              <td>{r.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "short", timeStyle: "short" })}</td>
            </tr>))}</tbody>
        </table></div>)}
      <Pager page={page} total={total} per={PAGE} qs={(p) => qs({ page: p })} />
    </>
  );
}
