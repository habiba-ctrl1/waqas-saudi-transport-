"use client";
import { useActionState } from "react";
import { PAYMENT_METHODS } from "@/lib/quotation";
import type { CrmSettings } from "@/lib/crm-settings";
import { useResultToast } from "../../_ui/ui";
import { saveCrmSettings, type SettingsState } from "./actions";

export function SettingsForm({ s, canEdit }: { s: CrmSettings; canEdit: boolean }) {
  const [state, act, pending] = useActionState<SettingsState, FormData>(saveCrmSettings, {});
  useResultToast(state);
  const f = state.fields ?? {};
  const err = (k: string) => (f[k] ? <span className="err">{f[k]}</span> : null);
  return (
    <form action={act} className="col">
      <fieldset disabled={!canEdit} style={{ border: 0, padding: 0, margin: 0, display: "contents" }}>
        <section className="card rise">
          <h2>Review link and thank-you email</h2>
          <p className="muted">After a trip is completed the customer gets a thank-you email. Add a link here and it appears as a button. Leave it empty for no button.</p>
          <div className="stack" style={{ marginTop: 0 }}>
            <div className="grid2" style={{ gap: 10 }}>
              <label>Link (https://…)<input name="thankYouLinkUrl" defaultValue={s.thankYouLinkUrl} placeholder="https://…" aria-invalid={!!f.thankYouLinkUrl} />{err("thankYouLinkUrl")}</label>
              <label>Button text<input name="thankYouLinkLabel" defaultValue={s.thankYouLinkLabel} maxLength={60} placeholder="Our link" /></label>
            </div>
            <label>Extra sentence in the thank-you email (optional)<textarea name="thankYouNote" rows={2} defaultValue={s.thankYouNote} maxLength={600} /></label>
            <label>Review link (Trustpilot). It goes out with every receipt as a &quot;Write a review&quot; button<input name="reviewUrl" defaultValue={s.reviewUrl} placeholder="https://www.trustpilot.com/evaluate/…" aria-invalid={!!f.reviewUrl} />{err("reviewUrl")}</label>
            <label>Trustpilot invitation address<input name="trustpilotInvite" defaultValue={s.trustpilotInvite} placeholder="…@invite.trustpilot.com" aria-invalid={!!f.trustpilotInvite} />{err("trustpilotInvite")}
              <span className="hint">Copied (BCC) on the first receipt email of each booking, so Trustpilot invites that customer to review. Never on quotations.</span>
            </label>
          </div>
        </section>
        <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
          <h2>Emails</h2>
          <div className="stack" style={{ marginTop: 0 }}>
            <label>Send me a copy (BCC) of every customer email
              <input name="bccEmails" defaultValue={s.bccEmails} placeholder="you@gmail.com, inforidesaudi@gmail.com" aria-invalid={!!f.bccEmails} />{err("bccEmails")}
              <span className="hint">Quotation, receipt and thank-you emails. Empty = the ADMIN_NOTIFY_EMAIL address from the server settings. The customer never sees these addresses.</span>
            </label>
            <label className="check"><input type="checkbox" name="autoSendOnComplete" value="1" defaultChecked={s.autoSendOnComplete} />Tick “email receipt” and “send thank-you” by default when completing a trip</label>
          </div>
        </section>
        <section className="card rise" style={{ "--i": 2 } as React.CSSProperties}>
          <h2>Ride reminders</h2>
          <p className="muted">For every confirmed ride you get an email 2 days before, 1 day before and a few hours before the pickup.</p>
          <div className="stack" style={{ marginTop: 0 }}>
            <label className="check"><input type="checkbox" name="remindersOn" value="1" defaultChecked={s.remindersOn} />Send ride reminders</label>
            <div className="grid2" style={{ gap: 10 }}>
              <label>Send them to<input name="reminderEmails" defaultValue={s.reminderEmails} placeholder="inforidesaudi@gmail.com" aria-invalid={!!f.reminderEmails} />{err("reminderEmails")}<span className="hint">Empty = the ADMIN_NOTIFY_EMAIL address.</span></label>
              <label>Last reminder, hours before<input name="reminderHours" type="number" min={1} max={12} defaultValue={s.reminderHours} />{err("reminderHours")}</label>
            </div>
          </div>
        </section>
        <section className="card rise" style={{ "--i": 3 } as React.CSSProperties}>
          <h2>Quotation defaults</h2>
          <div className="grid2" style={{ gap: 10 }}>
            <label>Valid for (days)<input name="defaultValidDays" type="number" min={1} max={30} defaultValue={s.defaultValidDays} />{err("defaultValidDays")}</label>
            <label>Default payment<select name="defaultPayment" defaultValue={s.defaultPayment}>{Object.entries(PAYMENT_METHODS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
          </div>
        </section>
        {canEdit ? <div className="actions"><button className="btn" disabled={pending}>{pending ? "Saving…" : "Save settings"}</button></div> : <p className="hint">Only admins and owners can change settings.</p>}
      </fieldset>
    </form>
  );
}
