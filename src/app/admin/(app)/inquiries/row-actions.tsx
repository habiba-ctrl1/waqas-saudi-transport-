"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { quickMark } from "./actions";
import { toast } from "../../_ui/ui";

const LABEL = { progress: "In progress", proceed: "Proceed", drop: "Not proceeding" } as const;

/** Three one-click marks per row, plus WhatsApp. The status badge in the table updates after the server confirms. */
export function RowActions({ id, status, wa }: { id: string; status: string; wa: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const mark = (m: keyof typeof LABEL) => {
    setBusy(m);
    start(async () => {
      const r = await quickMark(id, m);
      setBusy(null);
      if (r.ok) { toast(`Marked: ${LABEL[m]}`); router.refresh(); } else toast(r.error ?? "Failed");
    });
  };
  const on = (m: keyof typeof LABEL) => (m === "proceed" ? status === "booked" : m === "drop" ? status === "lost" : status === "contacted");
  return (
    <div className="row-actions" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {(["progress", "proceed", "drop"] as const).map((m) => (
        <button key={m} type="button" className={`btn sm ${on(m) ? "" : "soft"}`} disabled={pending || on(m)} onClick={() => mark(m)}>
          {busy === m ? "…" : on(m) ? `✓ ${LABEL[m]}` : LABEL[m]}
        </button>
      ))}
      {wa && <Link className="btn wa sm" href={`/admin/send/${id}/`}>WhatsApp</Link>}
    </div>
  );
}
