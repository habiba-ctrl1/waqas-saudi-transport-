"use client";
import { useActionState } from "react";
import type { DriverRow } from "@/server/services/drivers";
import { AREAS, CROSS_BORDER } from "@/lib/places";
import { useResultToast } from "../../_ui/ui";
import { saveDriverAction, toggleDriverAction } from "./actions";

export function DriverEditForm({ d }: { d?: DriverRow }) {
  const [s, act, pending] = useActionState(saveDriverAction, {});
  useResultToast(s);
  return (
    <form action={act} className="stack" key={s.ok ? s.at : "form"}>
      <input type="hidden" name="id" value={d?.id ?? ""} />
      <div className="grid2" style={{ gap: 10 }}>
        <label>Name *<input name="name" defaultValue={d?.name} required minLength={2} maxLength={120} /></label>
        <label>Phone / WhatsApp<input name="phone" defaultValue={d?.phone ?? ""} inputMode="tel" maxLength={40} placeholder="+966 5x xxx xxxx" /></label>
        <label>Car model<input name="vehicleModel" defaultValue={d?.vehicleModel ?? ""} maxLength={120} placeholder="Ford Taurus 2024" /></label>
        <label>Plate<input name="vehiclePlate" defaultValue={d?.vehiclePlate ?? ""} maxLength={30} /></label>
      </div>
      <fieldset className="areas"><legend>Where they work</legend>
        {[...AREAS, CROSS_BORDER].map((a) => <label key={a.key}><input type="checkbox" name="areas" value={a.key} defaultChecked={d?.areas.includes(a.key)} /><span>{a.label}</span></label>)}
      </fieldset>
      <label>Notes (team only)<input name="notes" defaultValue={d?.notes ?? ""} maxLength={500} /></label>
      <div className="actions" style={{ marginTop: 0 }}><button className="btn" disabled={pending}>{pending ? "Saving…" : d ? "Save changes" : "Add driver"}</button></div>
      {s.error && <p className="err" role="alert">{s.error}</p>}
    </form>
  );
}

export function DriverToggle({ id, active }: { id: string; active: boolean }) {
  const [s, act, pending] = useActionState(toggleDriverAction, {});
  useResultToast(s);
  return (
    <form action={act}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="active" value={active ? "" : "1"} />
      <button className="btn soft sm" disabled={pending}>{active ? "Hide" : "Use again"}</button>
    </form>
  );
}
