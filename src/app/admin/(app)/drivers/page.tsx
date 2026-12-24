import type { Metadata } from "next";
import { requireAdmin } from "@/server/auth/session";
import { listDrivers } from "@/server/services/drivers";
import { waLink } from "@/lib/messages";
import { Icon } from "../../_ui/icons";
import { DriverEditForm, DriverToggle } from "./forms";

export const metadata: Metadata = { title: "Drivers" };

export default async function Drivers() {
  await requireAdmin();
  const rows = await listDrivers();
  return (
    <>
      <div className="page-head"><div><h1>Drivers</h1><p className="sub">Save each driver once, then choose them on any booking.</p></div></div>
      <div className="detail">
        <section className="card rise">
          <h2><Icon.car />Your drivers ({rows.filter((d) => d.active).length})</h2>
          {rows.length === 0 && <p className="muted">No drivers yet. Add the first one with the form.</p>}
          {rows.map((d) => (
            <div key={d.id} className="quote-item">
              <div className="quote-head"><b>{d.name}</b> {!d.active && <span className="badge q-cancelled">Hidden</span>}<span className="amt" style={{ fontSize: 13 }}>{d.upcoming} upcoming · {d.completed} completed</span></div>
              <p className="muted">{[d.phone, d.vehicleModel, d.vehiclePlate, d.notes].filter(Boolean).join(" · ") || "No details yet"}</p>
              <div className="actions" style={{ marginTop: 6 }}>
                {waLink(d.phone, `Hello ${d.name}, this is RideSaudi.`) && <a className="btn wa sm" href={waLink(d.phone, `Hello ${d.name}, this is RideSaudi.`)!} target="_blank" rel="noopener noreferrer"><Icon.whatsapp />WhatsApp</a>}
                <DriverToggle id={d.id} active={d.active} />
              </div>
              <details><summary><Icon.edit /> Edit</summary><DriverEditForm d={d} /></details>
            </div>
          ))}
        </section>
        <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}><h2><Icon.plus />Add a driver</h2><DriverEditForm /></section>
      </div>
    </>
  );
}
