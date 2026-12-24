"use client";
import { useState, useTransition } from "react";
import { toast } from "../../_ui/ui";
import { contacted } from "../leads/actions";

/** For prices already told to the customer outside the CRM: type the amount (optional) and mark it. Sends nothing. */
export function PriceMark({ id, old }: { id: string; old: boolean }) {
  const [amount, setAmount] = useState("");
  const [pending, start] = useTransition();
  return (
    <form className="price-mark" onSubmit={(e) => {
      e.preventDefault();
      start(async () => {
        const r = await contacted(id, "price", amount || undefined).catch(() => ({ ok: false, text: "No connection. Try again." }));
        toast(r.text, r.ok ? "ok" : "err");
      });
    }}>
      <input value={amount} onChange={(e) => setAmount(e.target.value.trim())} inputMode="decimal" placeholder="SAR" aria-label="Price you gave (optional)" />
      <button className="btn soft sm" disabled={pending} title="Only records it. Nothing is sent.">{pending ? "Saving…" : old ? "I had given it" : "I gave it"}</button>
    </form>
  );
}
