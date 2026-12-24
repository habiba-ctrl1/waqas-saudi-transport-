import type { Metadata } from "next";
import { requireAdmin, hasRole } from "@/server/auth/session";
import { emailConfig } from "@/server/email/send";
import { getSettings } from "@/server/services/settings";
import { CONTACT } from "@/config/contact";
import { SettingsForm } from "./form";

export const metadata: Metadata = { title: "Settings" };

export default async function Settings() {
  const me = await requireAdmin();
  const s = await getSettings();
  const cfg = emailConfig();
  return (
    <>
      <div className="page-head"><div><h1>Settings</h1><p className="sub">Links, email copies and defaults. Changes apply to the next email you send.</p></div></div>
      <div className="detail">
        <SettingsForm s={s} canEdit={hasRole(me, "admin")} />
        <div className="col">
          <section className="card rise">
            <h2>Email connection</h2>
            <dl className="dl">
              <div><dt>Provider</dt><dd><span className={`badge ${cfg.provider === "none" ? "cancelled" : "accepted"}`}>{cfg.provider === "none" ? "Not connected" : cfg.provider}</span></dd></div>
              <div><dt>Sends from</dt><dd>{cfg.from}</dd></div>
              <div><dt>Replies go to</dt><dd>{cfg.replyTo ?? "—"}</dd></div>
              <div><dt>Staff copy (server)</dt><dd>{cfg.adminTo.join(", ") || "—"}</dd></div>
            </dl>
            <p className="hint">The connection is set in Hostinger, under the app&apos;s environment variables (EMAIL_PROVIDER, RESEND_API_KEY, EMAIL_FROM). Keys are never shown here.</p>
          </section>
          <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
            <h2>Business</h2>
            <dl className="dl"><div><dt>WhatsApp</dt><dd>{CONTACT.whatsappDisplay}</dd></div><div><dt>Email</dt><dd>{CONTACT.email}</dd></div><div><dt>Website</dt><dd>{CONTACT.website}</dd></div></dl>
            <p className="hint">These come from the website configuration, so quotations, receipts and the site always match.</p>
          </section>
          <section className="card rise" style={{ "--i": 2 } as React.CSSProperties}>
            <h2>Tips</h2>
            <ul className="plain"><li><kbd>Ctrl</kbd> + <kbd>K</kbd> searches everything.</li><li>Drag bookings on the Board to move them between stages.</li><li>The Live badge refreshes by itself when a new booking arrives.</li></ul>
          </section>
        </div>
      </div>
    </>
  );
}
