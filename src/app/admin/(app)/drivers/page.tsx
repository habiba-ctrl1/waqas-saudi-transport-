import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/server/auth/session";
import { listDrivers, type DriverRow } from "@/server/services/drivers";
import { waLink } from "@/lib/messages";
import { AREAS, areaLabel, CROSS_BORDER, driverGroup, type DriverGroup } from "@/lib/places";
import { Icon } from "../../_ui/icons";
import { Hero, carPhoto, sar } from "../../_ui/parts";
import { DriverEditForm, DriverToggle } from "./forms";

export const metadata: Metadata = { title: "Drivers" };

const GROUPS: { key: DriverGroup; title: string; hint: string }[] = [
  { key: "saudi", title: "Inside Saudi Arabia", hint: "City and intercity rides" },
  { key: "cross_border", title: "Cross-border", hint: "UAE, Kuwait, Qatar, Bahrain, Jordan" },
  { key: "unset", title: "No city set yet", hint: "Edit the driver and choose where they work" },
];

function DriverCard({ d, n }: { d: DriverRow; n: number }) {
  const photo = carPhoto(d.vehicleModel);
  const wa = waLink(d.phone, `Hello ${d.name}, this is RideSaudi.`);
  return (
    <article className={`driver rise${d.active ? "" : " off"}`} style={{ "--i": n } as React.CSSProperties}>
      <div className="driver-top" style={photo ? { backgroundImage: `linear-gradient(180deg,rgba(11,31,58,.05),rgba(11,31,58,.55)),url(${photo})` } : undefined}>
        {!photo && <Icon.car />}
        <div className="avatar big" aria-hidden>{d.name.slice(0, 1).toUpperCase()}</div>
      </div>
      <div className="driver-body">
        <h3>{d.name} {!d.active && <span className="badge q-cancelled">Hidden</span>}</h3>
        <p className="muted">{[d.vehicleModel, d.vehiclePlate].filter(Boolean).join(" · ") || "Car not set"}</p>
        <div className="why">{d.areas.length ? d.areas.map((a) => <span key={a}>{areaLabel(a)}</span>) : <span>City not set</span>}</div>
        <dl className="mini"><div><dt>Upcoming</dt><dd>{d.upcoming}</dd></div><div><dt>Completed</dt><dd>{d.completed}</dd></div><div><dt>Driver total</dt><dd>{sar(d.paid)}</dd></div></dl>
        {d.nextRide && <p className="hint">Next: {d.nextRide}</p>}
        {d.notes && <p className="hint">{d.notes}</p>}
        <div className="actions">
          {wa ? <a className="btn wa sm" href={wa} target="_blank" rel="noopener noreferrer"><Icon.whatsapp />WhatsApp</a> : <span className="badge q-sent">Phone missing</span>}
          <DriverToggle id={d.id} active={d.active} />
        </div>
        <details><summary>Edit</summary><DriverEditForm d={d} /></details>
      </div>
    </article>
  );
}

export default async function Drivers({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  await requireAdmin();
  const [sp, rows] = await Promise.all([searchParams, listDrivers()]);
  const used = [...AREAS.map((a) => a.key), CROSS_BORDER.key].filter((k) => rows.some((d) => d.areas.includes(k)));
  const area = used.includes(sp.area ?? "") ? sp.area! : null;
  const shown = area ? rows.filter((d) => d.areas.includes(area)) : rows;
  let n = 0;
  return (
    <>
      <Hero image="/images/services/airport-arrivals-chauffeur-waiting.webp" title="Drivers" sub={`${rows.filter((d) => d.active).length} working with you. Set their cities once and the right one is suggested on every booking.`} />
      {used.length > 0 && <nav className="tabs" aria-label="City"><Link href="/admin/drivers/" aria-current={!area ? "page" : undefined}>All <i>{rows.length}</i></Link>{used.map((k) => <Link key={k} href={`/admin/drivers/?area=${k}`} aria-current={area === k ? "page" : undefined}>{areaLabel(k)} <i>{rows.filter((d) => d.areas.includes(k)).length}</i></Link>)}</nav>}
      <div className="detail">
        <div className="col">
          {rows.length === 0 && <div className="card empty">No drivers yet. Add the first one with the form.</div>}
          {GROUPS.map((g) => {
            const list = shown.filter((d) => driverGroup(d.areas) === g.key);
            return list.length ? <section key={g.key}><h2 className="group-title">{g.title} <small>{g.hint}</small></h2><div className="drivers">{list.map((d) => <DriverCard key={d.id} d={d} n={n++} />)}</div></section> : null;
          })}
        </div>
        <section className="card rise"><h2><Icon.plus />Add a driver</h2><DriverEditForm /></section>
      </div>
    </>
  );
}
