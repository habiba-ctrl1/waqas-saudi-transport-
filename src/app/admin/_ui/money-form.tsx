"use client";
import { useActionState, useState } from "react";
import { saveDriverCost, type MoneyState } from "../(app)/money/actions";
import { toast } from "./ui";

const ok = (v: string) => /^\d{1,9}(\.\d{1,2})?$/.test(v);
const str = (n: number) => String(Math.round(n * 100) / 100);

/** Type the driver price or the profit; the other one fills itself in from the client price. Both are optional. */
export function MoneyForm({ id, client, driver, compact }: { id: string; client: number | null; driver: number | null; compact?: boolean }) {
  // The toast is raised here, not in an effect: saving changes the form's key, which remounts it with the new amounts.
  const [s, act, pending] = useActionState(async (prev: MoneyState, form: FormData) => {
    const r = await saveDriverCost(prev, form);
    toast(r.ok ?? r.error ?? "Saved.", r.error ? "err" : "ok");
    return r;
  }, {});
  const [cost, setCost] = useState(driver === null ? "" : str(driver));
  const [gain, setGain] = useState(driver === null || client === null ? "" : str(client - driver));
  const onCost = (v: string) => { setCost(v); setGain(client !== null && ok(v) ? str(client - Number(v)) : ""); };
  const onGain = (v: string) => { setGain(v); if (client !== null) setCost(/^-?\d{1,9}(\.\d{1,2})?$/.test(v) && client - Number(v) >= 0 ? str(client - Number(v)) : ""); };
  const profit = client !== null && ok(cost) ? client - Number(cost) : null;
  const changed = cost !== (driver === null ? "" : str(driver));
  // A profit above the client price would clear the driver price without a word, so it is refused instead.
  const bad = gain !== "" && cost === "";
  return (
    <form action={act} className={compact ? "money-form compact" : "money-form"}>
      <input type="hidden" name="id" value={id} />
      {!compact && <div className="money-client"><span>Client price</span><b>{client === null ? "No quotation yet" : `SAR ${client.toLocaleString("en-US")}`}</b></div>}
      <label><span>Driver price</span><input name="driverCost" inputMode="decimal" value={cost} onChange={(e) => onCost(e.target.value.trim())} placeholder="SAR" /></label>
      <label><span>Our revenue</span><input inputMode="decimal" value={gain} onChange={(e) => onGain(e.target.value.trim())} placeholder={client === null ? "Needs a client price" : "SAR"} disabled={client === null} aria-invalid={bad} /></label>
      <button className="btn soft sm" disabled={pending || !changed || bad}>{pending ? "Saving…" : "Save"}</button>
      {!compact && client !== null && profit !== null && <div className={`split ${profit < 0 ? "loss" : ""}`} aria-hidden><i style={{ width: `${client > 0 ? Math.min(100, (Number(cost) / client) * 100) : 0}%` }} /></div>}
      {profit !== null && profit < 0 && <p className="err">The driver costs more than the client pays.</p>}
      {bad && <p className="err">Our revenue cannot be more than the client price.</p>}
      {s.error && <p className="err" role="alert">{s.error}</p>}
    </form>
  );
}
