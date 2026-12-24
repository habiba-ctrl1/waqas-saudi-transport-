"use client";
import { openChat } from "@/lib/wa-business";
import { useActionState } from "react";
import { changePartnerStatus, logWhatsApp, removePartner, reviewDocument, savePartnerNote, toggleCheck, type ActionState } from "./actions";
import { CHECK_LABEL, PARTNER_STATUSES, STATUS_LABEL, type Check } from "@/lib/partner";

function Msg({ s }: { s: ActionState }) {
  if (s.error) return <p className="err" role="alert">{s.error}</p>;
  if (s.ok) return <p className="ok" role="status">{s.ok}</p>;
  return null;
}

export function PartnerStatusForm({ id, status, category }: { id: string; status: string; category: string }) {
  const [s, act, pending] = useActionState(changePartnerStatus, {});
  return (
    <form action={act} className="stack">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="category" value={category} />
      <label>Status
        <select name="status" defaultValue={status} key={status}>
          {PARTNER_STATUSES.map((x) => <option key={x} value={x}>{STATUS_LABEL[x]}</option>)}
        </select>
      </label>
      <label>Reason (optional, internal)
        <input name="reason" maxLength={300} placeholder="e.g. istimara expired, asked for new photos" />
      </label>
      <button className="btn" disabled={pending}>{pending ? "Saving…" : "Update status"}</button>
      <Msg s={s} />
    </form>
  );
}

export function CheckToggle({ id, check, on, meta }: { id: string; check: Check; on: boolean; meta?: string }) {
  const [s, act, pending] = useActionState(toggleCheck, {});
  return (
    <form action={act} className="check-row">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="check" value={check} />
      <input type="hidden" name="on" value={on ? "0" : "1"} />
      <span className={`dot${on ? " on" : ""}`} aria-hidden />
      <span>{CHECK_LABEL[check]}{meta && <small className="muted"> · {meta}</small>}</span>
      <button className="btn ghost-dark" disabled={pending}>{on ? "Untick" : "Tick"}</button>
      <Msg s={s} />
    </form>
  );
}

export function PartnerNoteForm({ id }: { id: string }) {
  const [s, act, pending] = useActionState(savePartnerNote, {});
  return (
    <form action={act} className="stack" key={s.ok}>
      <input type="hidden" name="id" value={id} />
      <label htmlFor="pnote">Private note (never shown to the applicant)</label>
      <textarea id="pnote" name="body" rows={3} maxLength={4000} required />
      <button className="btn" disabled={pending}>{pending ? "Saving…" : "Add note"}</button>
      <Msg s={s} />
    </form>
  );
}

export function WhatsAppButton({ id, href }: { id: string; href: string }) {
  const [s, act] = useActionState(logWhatsApp, {});
  return (
    <form action={act} onSubmit={() => openChat(href)} className="inline">
      <input type="hidden" name="id" value={id} />
      <button className="btn wa">Open WhatsApp chat</button>
      <Msg s={s} />
    </form>
  );
}

export function DocReview({ doc, status }: { doc: string; status: string }) {
  const [s, act, pending] = useActionState(reviewDocument, {});
  return (
    <form action={act} className="inline">
      <input type="hidden" name="doc" value={doc} />
      <select name="status" defaultValue={status} key={status} aria-label="Document review">
        <option value="pending">Pending</option>
        <option value="accepted">Accepted</option>
        <option value="rejected">Rejected</option>
      </select>
      <button className="btn ghost-dark" disabled={pending}>Save</button>
      <Msg s={s} />
    </form>
  );
}

export function DeletePartner({ id, reference }: { id: string; reference: string }) {
  const [s, act, pending] = useActionState(removePartner, {});
  return (
    <form action={act} className="stack">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="reference" value={reference} />
      <label>Type {reference} to delete this application, its vehicles and files permanently
        <input name="confirm" autoComplete="off" />
      </label>
      <button className="btn danger" disabled={pending}>Delete permanently</button>
      <Msg s={s} />
    </form>
  );
}
