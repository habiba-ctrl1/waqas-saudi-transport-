import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInquiry } from "@/server/services/crm";
import { getSettings } from "@/server/services/settings";
import { listDrivers } from "@/server/services/drivers";
import { hasThankYouExtras } from "@/server/email/crm-emails";
import { dueReminder, hoursBefore, REMINDER_KINDS, REMINDER_LABEL, rideLegs, timeLeft } from "@/lib/reminders";
import { requireAdmin } from "@/server/auth/session";
import { fleetCategories, otherVehicleValue } from "@/content/fleet";
import { addDays, DEFAULT_EXCLUSIONS, DEFAULT_INCLUSIONS, ksaToday, money, paymentLabel, STAGES, stageOf, statusLabel } from "@/lib/quotation";
import { driverDetailsForCustomer, driverMessage, followUpWhatsApp, quoteWhatsApp, thanksWhatsApp, waLink } from "@/lib/messages";
import {
  ArchiveButton, DeleteButton, CompleteForm, DriverForm, EditBookingForm, FollowUpForm, MessageCard, NoteForm, QuotationForm, QuoteStatusButtons, ReceiptActions,
  ReviewRequestButton, SendQuoteButton, StatusForm, ThanksButton,
} from "./forms";
import { suggestDrivers } from "@/lib/places";
import { clientPrice, profitOf } from "@/lib/profit";
import { triage } from "@/lib/lead-triage";
import { MoneyForm } from "../../../_ui/money-form";
import { Party } from "../../../_ui/ui";
import { REVIEW_ACTIVITY, reviewRequestDue, reviewRequestHref, reviewRequestMessage } from "@/lib/review-request";
import { COMPANY } from "@/config/company";
import { priceTrip, ROUND_TRIP_MARKUP_SAR, suggestForInquiry } from "@/server/pricing/rate-card";
import { Icon } from "../../../_ui/icons";
import { StatusBadge, ksa } from "../../../_ui/parts";
import { HIDDEN_ATTRIBUTION_KEYS } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Booking" };

function Dl({ rows }: { rows: [string, React.ReactNode][] }) {
  return <dl className="dl">{rows.filter(([, v]) => v !== null && v !== undefined && v !== "").map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

export default async function InquiryPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ added?: string; price?: string; pay?: string; vehicle?: string }> }) {
  const me = await requireAdmin();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [d, settings, drivers] = await Promise.all([getInquiry(id), getSettings(), listDrivers({ activeOnly: true })]);
  if (!d) notFound();
  const { inquiry: i, customer: c } = d;
  const today = ksaToday();
  const created = d.activities.find((a) => a.type === "created");
  const attribution = (created?.meta as { attribution?: Record<string, string> } | null)?.attribution;
  const vehicles = ["SUV", ...fleetCategories.map((v) => v.value)];
  const reviewDue = reviewRequestDue(i, today);
  const reviewAsked = d.activities.find((a) => a.type === REVIEW_ACTIVITY);
  const rate = suggestForInquiry(i);
  const reviewHref = reviewRequestHref(c.phone, reviewRequestMessage({ name: c.name, locale: i.locale, reviewsUrl: settings.reviewUrl || COMPANY.reviewsUrl }));

  const stage = stageOf(i.status);
  const stageIdx = STAGES.findIndex((s) => s.key === stage);
  const cancelled = stage === "cancelled";
  const live = d.quotes.filter((q) => q.status !== "cancelled" && q.status !== "declined");
  const quote = live.find((q) => q.status === "accepted") ?? live[0] ?? null;
  const paidTotal = d.receipts.filter((r) => !r.voidedAt).reduce((a, r) => a + Number(r.amount), 0);
  const completed = i.status === "completed";
  const driverCost = i.driverCost === null ? null : Number(i.driverCost);
  const client = clientPrice({ status: i.status, paid: paidTotal, quoted: quote ? Number(quote.amount) : null });
  const profit = profitOf(client, driverCost);
  const lead = triage({ ...i, phone: c.phone, email: c.email, earlierBookings: d.previous.filter((p) => p.status === "completed").length }, today);
  const matches = suggestDrivers(drivers, { pickup: i.pickup, dropoff: i.dropoff, vehicle: quote?.vehicle ?? i.vehiclePref }).slice(0, 3).map((m) => ({ id: m.driver.id, name: m.driver.name, why: m.why }));
  const confirmed = stage === "confirmed";
  const now = new Date();
  const legs = rideLegs(i);
  const reviewLink = !!settings.reviewUrl;
  const msgB = { ...i, locale: i.locale };
  const msgC = { name: c.name, phone: c.phone, email: c.email };
  const msgQ = quote ? { amount: quote.amount, currency: quote.currency, vehicle: quote.vehicle, paymentMethod: quote.paymentMethod, reference: quote.reference } : null;
  const driverWa = waLink(i.driverPhone, driverMessage(msgB, msgC, msgQ));
  const defaultPay = sp.pay && sp.pay in { cash: 1, link: 1, stc_pay: 1, bank: 1, crypto: 1 } ? sp.pay : settings.defaultPayment;
  const prefillAmount = quote?.amount ? String(Number(quote.amount)) : (sp.price ?? (i.priceSentAmount ? String(Number(i.priceSentAmount)) : null) ?? (rate ? String(rate.sellingSar) : ""));

  return (
    <>
      <Link href="/admin/inquiries/" className="crumb"><Icon.bookings />All bookings</Link>
      {sp.added && <div className="callout good"><b>Booking saved.</b> Next: create the quotation below{sp.price ? ` (the price ${money(sp.price)} is already filled in)` : ""}.</div>}
      <div className="top">
        <div>
          <h1>{i.reference} · {i.pickup} → {i.dropoff}</h1>
          <p className="muted">Received {ksa(i.createdAt)} (KSA) via {i.source === "manual" ? `manual entry` : i.source}{i.locale ? ` · ${i.locale === "ar" ? "Arabic" : "English"}` : ""}</p>
        </div>
        <div className="inline">
          {completed && <span className="paid-stamp">PAID</span>}
          <StatusBadge status={i.status} big />
        </div>
      </div>

      {!cancelled && (
        <ol className="stepper" aria-label="Progress">
          {STAGES.map((s, n) => (
            <li key={s.key} className={n < stageIdx || completed ? "done" : n === stageIdx ? "now" : ""} title={s.hint}>
              <i>{n < stageIdx || completed ? <Icon.check /> : n + 1}</i>{s.label}
            </li>
          ))}
        </ol>
      )}

      {completed && i.completedAt && now.getTime() - i.completedAt.getTime() < 60_000 && <Party id={i.id} />}
      {lead && (
        <div className={`callout lead-hint ${lead.heat ?? "old"}`}>
          {lead.heat && <span className={`heat ${lead.heat}`}><i style={{ "--p": `${lead.score}%` } as React.CSSProperties} />{lead.heat[0].toUpperCase() + lead.heat.slice(1)}</span>}
          <b>{lead.next}</b> <span>{lead.reasons.join(" · ")}</span>
          <Link href={`/admin/leads/?tab=${lead.bucket}`}>Open in Smart inbox</Link>
        </div>
      )}

      <div className="detail">
        <div className="col">
          <section className="card rise">
            <h2>Journey</h2>
            <Dl rows={[
              ["Trip type", i.tripType === "round_trip" ? "Round trip" : "One way"],
              ["Pickup", i.pickup],
              ["Drop-off", i.dropoff],
              ["Pickup date & time", `${i.pickupDate} ${i.pickupTime}`],
              ["Return", i.tripType === "round_trip" ? `${i.returnDate ?? "?"} ${i.returnTime ?? ""}` : ""],
              ["Flight", i.flightNo],
              ["Passengers", `${i.adults}${i.children ? ` + ${i.children} children` : ""}`],
              ["Large bags", String(i.largeBags)],
              ["Small bags", i.smallBags ? String(i.smallBags) : ""],
              ["Vehicle wanted", i.vehiclePref ?? "Not sure – recommend"],
              ["Service", i.serviceKey],
              ["Special requirements", i.specialRequirements ? <span className="pre">{i.specialRequirements}</span> : ""],
              ["Customer notes", i.customerNotes ? <span className="pre">{i.customerNotes}</span> : ""],
              ["Follow-up reminder", i.followUpAt],
              ["Price sent", i.priceSentAt ? `${ksa(i.priceSentAt)}${i.priceSentAmount ? ` (${money(i.priceSentAmount)} on WhatsApp)` : ""}` : "Not yet"],
              ["Messages from us", i.contactCount ? `${i.contactCount}, last ${ksa(i.lastContactAt)}` : ""],
              ["Sent from page", i.sourcePage],
              ["Campaign", attribution ? Object.entries(attribution).filter(([k]) => !HIDDEN_ATTRIBUTION_KEYS.includes(k)).map(([k, v]) => `${k}=${v}`).join(", ") : ""],
            ]} />
            <details>
              <summary><Icon.edit /> Edit booking details</summary>
              <EditBookingForm vehicles={vehicles} d={{
                id: i.id, name: c.name, email: c.email ?? "", phone: c.phone ?? "", pickup: i.pickup, dropoff: i.dropoff, pickupDate: i.pickupDate, pickupTime: i.pickupTime, tripType: i.tripType === "round_trip" ? "round_trip" : "one_way",
                returnDate: i.returnDate ?? "", returnTime: i.returnTime ?? "", adults: i.adults, children: i.children, largeBags: i.largeBags, smallBags: i.smallBags,
                vehiclePref: i.vehiclePref ?? "", flightNo: i.flightNo ?? "", customerNotes: i.customerNotes ?? "",
              }} />
            </details>
          </section>

          {rate && (
            <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
              <h2>Rate card: {rate.rate.label} <span className="badge">internal · confidential</span></h2>
              <table className="rates">
                <thead><tr><th></th><th>Vendor cost</th><th>Selling price</th><th>Margin</th></tr></thead>
                <tbody>
                  {(["one_way", "round_trip"] as const).map((t) => {
                    const p = priceTrip(rate.rate, t);
                    return (
                      <tr key={t} style={t === rate.tripType ? { fontWeight: 700 } : undefined}>
                        <td>{t === "round_trip" ? "Round trip" : "One way"}{t === rate.tripType ? " (this booking)" : ""}</td>
                        <td>{money(p.vendorCostSar)}</td><td>{money(p.sellingSar)}</td><td>{money(p.marginSar)} ({Math.round(p.marginPct * 100)}%)</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="hint">
                {rate.rate.status === "confirmed" ? "Supplier confirmed." : "PENDING supplier confirmation: check availability, vehicle class, border arrangement, waiting time and what the round trip includes before sending."}
                {" "}Expected crossing: {rate.rate.crossing}. Markup {money(ROUND_TRIP_MARKUP_SAR)} per round trip; one way = half. VAT, border fees and waiting are not included unless confirmed.
                {rate.rate.note ? ` ${rate.rate.note}` : ""} Never send vendor costs to customers.
              </p>
            </section>
          )}

          <section className="card rise" style={{ "--i": 2 } as React.CSSProperties}>
            <h2><Icon.quote />Quotations ({d.quotes.length})</h2>
            {d.quotes.length === 0 && <p className="muted">No quotation yet.</p>}
            {d.quotes.map((q, n) => (
              <div key={q.id} className="quote-item">
                <div className="quote-head">
                  <b>{q.reference}</b> <span className={`badge q-${q.status}`}>{statusLabel(q.status)}</span>
                  <span className="amt">{money(q.amount, q.currency)}</span>
                </div>
                <p className="muted">{q.vehicle} · {paymentLabel(q.paymentMethod)} · valid until {q.validUntil} · created {ksa(q.createdAt)}{q.sentAt ? ` · emailed ${ksa(q.sentAt)} to ${q.sentTo}` : ""}</p>
                <div className="actions">
                  <a className="btn soft sm" href={`/api/admin/quotations/${q.id}/pdf/`} target="_blank" rel="noopener">Open PDF</a>
                  <a className="btn soft sm" href={`/api/admin/quotations/${q.id}/pdf/?download=1`}><Icon.download />Download</a>
                  {q.status !== "cancelled" && <SendQuoteButton quotationId={q.id} email={c.email} sent={!!q.sentAt} confirmed={q.status === "accepted"} />}
                </div>
                {!["cancelled", "declined"].includes(q.status) && (
                  <details open={n === 0 && !q.sentAt && !completed}>
                    <summary><b>{q.sentAt ? "See the PDF" : "Check the PDF before sending"}</b></summary>
                    <iframe className="pdf-frame" title={`PDF ${q.reference}`} src={`/api/admin/quotations/${q.id}/pdf/?v=${q.updatedAt.getTime()}-${i.updatedAt.getTime()}`} loading="lazy" />
                    {!q.sentAt && <details>
                      <summary><Icon.edit /> Correct price, vehicle or payment</summary>
                      <QuotationForm id={i.id} vehicles={vehicles} d={{ quotationId: q.id, vehicle: q.vehicle, validUntil: q.validUntil < today ? today : q.validUntil, minDate: today, inclusions: q.inclusions ?? "", exclusions: q.exclusions ?? "", notes: q.notes ?? "", amount: String(Number(q.amount)), payment: q.paymentMethod }} />
                      <p className="hint">Name, route, date and passengers come from the booking: change them with &quot;Edit booking details&quot;.</p>
                    </details>}
                  </details>
                )}
                {(q.status === "sent" || q.status === "draft") && <QuoteStatusButtons quotationId={q.id} />}
              </div>
            ))}
            <details open={d.quotes.length === 0}>
              <summary><b>{d.quotes.length ? "New / revised quotation" : "Create quotation"}</b></summary>
              <QuotationForm id={i.id} vehicles={vehicles} d={{
                vehicle: sp.vehicle && sp.vehicle !== otherVehicleValue ? sp.vehicle : i.vehiclePref && i.vehiclePref !== otherVehicleValue ? i.vehiclePref : "",
                validUntil: addDays(today, settings.defaultValidDays), minDate: today, inclusions: DEFAULT_INCLUSIONS, exclusions: DEFAULT_EXCLUSIONS,
                amount: prefillAmount, payment: defaultPay, confirmed,
              }} />
            </details>
          </section>

          <section className="card rise" style={{ "--i": 3 } as React.CSSProperties}>
            <h2><Icon.money />Client price, driver price, our revenue {profit !== null && <span className={`badge ${profit < 0 ? "lost" : "accepted"}`}>{profit < 0 ? "Loss" : "Our revenue"} {money(Math.abs(profit))}</span>}</h2>
            <MoneyForm key={`${client}-${driverCost}`} id={i.id} client={client} driver={driverCost} />
            <p className="hint">Optional and only for you. It never appears in a message, email or PDF. The client price is {completed && paidTotal > 0 ? "what you received" : "the quoted total"}.</p>
          </section>

          <section className="card rise" style={{ "--i": 3 } as React.CSSProperties}>
            <h2><Icon.receipt />Payment &amp; receipt {paidTotal > 0 && <span className="badge accepted">Received {money(paidTotal)}</span>}</h2>
            {d.receipts.map((r) => (
              <div key={r.id} className="quote-item">
                <div className="quote-head">
                  <b>{r.reference}</b> {r.voidedAt ? <span className="badge q-cancelled">Void</span> : <span className="badge accepted">Paid</span>}
                  <span className="amt">{money(r.amount, r.currency)}</span>
                </div>
                <p className="muted">{r.method.replace("_", " ")} · {ksa(r.paidAt)}{r.sentAt ? ` · emailed ${ksa(r.sentAt)} to ${r.sentTo}` : " · not emailed yet"}</p>
                <ReceiptActions receiptId={r.id} email={c.email} voided={!!r.voidedAt} canVoid={me.role !== "staff"} />
              </div>
            ))}
            {completed ? (
              <div className="callout good">
                <b>Trip completed{i.completedAt ? ` ${ksa(i.completedAt)}` : ""}.</b> {d.activities.some((a) => a.type === "thank_you") ? "Thank-you email already sent." : "Thank-you email not sent yet."}
                <div className="actions"><ThanksButton id={i.id} email={c.email} /></div>
              </div>
            ) : cancelled ? (
              <p className="muted">This booking is cancelled.</p>
            ) : (
              <>
                <p className="muted">When the trip is done and the customer has paid, record it here. One button issues the PAID receipt, marks the trip completed and emails the receipt with your review link.</p>
                <CompleteForm id={i.id} quotationId={quote?.id ?? ""} amount={paidTotal > 0 && quote ? String(Math.max(Number(quote.amount) - paidTotal, 0) || "") : prefillAmount} method={quote?.paymentMethod ?? defaultPay} driverCost={driverCost === null ? "" : String(driverCost)} today={today} canEmail={!!c.email} autoSend={settings.autoSendOnComplete} reviewLink={reviewLink} thanksExtra={hasThankYouExtras(settings)} />
              </>
            )}
          </section>

          <section className="card rise" style={{ "--i": 4 } as React.CSSProperties}>
            <h2>Activity</h2>
            <ul className="timeline">{d.activities.map((a) => <li key={a.id}><time>{ksa(a.createdAt)}</time> {a.summary}</li>)}</ul>
            {d.emails.length > 0 && <>
              <h3>Emails</h3>
              <ul className="timeline">{d.emails.map((e) => <li key={e.id}><time>{ksa(e.createdAt)}</time> {e.template} → {e.toEmail}: <b>{e.status}</b>{e.error ? ` (${e.error})` : ""}</li>)}</ul>
            </>}
          </section>
        </div>

        <div className="col">
          <section className="card rise" style={{ "--i": 1 } as React.CSSProperties}>
            <h2>Customer</h2>
            <Dl rows={[
              ["Name", c.name],
              ["WhatsApp / phone", c.phone],
              ["Email", c.email ? <a href={`mailto:${c.email}?subject=${encodeURIComponent(`RideSaudi ${i.reference}`)}`}>{c.email}</a> : "—"],
            ]} />
            <div className="actions">
              {waLink(c.phone, `Hello ${c.name}, this is RideSaudi about your request ${i.reference} (${i.pickup} to ${i.dropoff}).`) && (
                <a className="btn wa sm" href={waLink(c.phone, `Hello ${c.name}, this is RideSaudi about your request ${i.reference} (${i.pickup} to ${i.dropoff}).`)!} target="_blank" rel="noopener noreferrer"><Icon.whatsapp />WhatsApp customer</a>
              )}
            </div>
            {d.previous.length > 0 && <>
              <h3>Earlier bookings</h3>
              <ul className="plain">{d.previous.map((p) => <li key={p.id}><Link href={`/admin/inquiries/${p.id}/`}>{p.reference}</Link> · {statusLabel(p.status)} · {ksa(p.createdAt)}</li>)}</ul>
            </>}
          </section>

          <section className="card rise" style={{ "--i": 2 } as React.CSSProperties}>
            <h2><Icon.whatsapp />Ready-made messages</h2>
            <p className="hint">Copy or open in WhatsApp. Nothing is sent from here.</p>
            {msgQ && <MessageCard title="Quotation to customer" text={quoteWhatsApp(msgB, msgC, msgQ)} href={waLink(c.phone, quoteWhatsApp(msgB, msgC, msgQ))} hrefLabel="Open chat with customer" />}
            <MessageCard title="Follow-up to customer" text={followUpWhatsApp(msgB, msgC)} href={waLink(c.phone, followUpWhatsApp(msgB, msgC))} hrefLabel="Open chat with customer" />
            <MessageCard title="Job message for the driver (English)" text={driverMessage(msgB, msgC, msgQ)} href={driverWa} hrefLabel={i.driverPhone ? `WhatsApp ${i.driverName || "driver"}` : "Add the driver's phone first"} />
            {(i.driverName || i.driverPhone) && <MessageCard title="Driver details to customer" text={driverDetailsForCustomer(msgB, msgC)} href={waLink(c.phone, driverDetailsForCustomer(msgB, msgC))} hrefLabel="Open chat with customer" />}
            {completed && <MessageCard title="Thank-you on WhatsApp" text={thanksWhatsApp(msgB, msgC)} href={waLink(c.phone, thanksWhatsApp(msgB, msgC))} hrefLabel="Open chat with customer" />}
          </section>

          <section className="card rise" style={{ "--i": 3 } as React.CSSProperties}>
            <h2><Icon.car />Driver &amp; vehicle</h2>
            <DriverForm key={i.updatedAt.getTime()} id={i.id} drivers={drivers} matches={matches} canEmail={!!c.email} d={{ driverId: i.driverId ?? "", driverName: i.driverName ?? "", driverPhone: i.driverPhone ?? "", vehicleModel: i.vehicleModel ?? "", vehiclePlate: i.vehiclePlate ?? "" }} />
          </section>

          {confirmed && (
            <section className="card rise" style={{ "--i": 3 } as React.CSSProperties}>
              <h2><Icon.bell />Ride reminders</h2>
              {!settings.remindersOn && <p className="err">Reminders are switched off in Settings.</p>}
              {legs.length === 0 && <p className="muted">Set a pickup date to get reminders.</p>}
              {legs.map((l) => (
                <div key={l.leg}>
                  <p><b>{l.leg === "return" ? "Return ride" : "Ride"} {l.at > now ? timeLeft(l.at, now) : "time has passed"}</b> <span className="muted">{ksa(l.at)}{l.timeKnown ? "" : " (time not set)"}</span></p>
                  <ul className="plain">
                    {REMINDER_KINDS.map((k) => {
                      const r = d.reminders.find((x) => x.leg === l.leg && x.kind === k && x.pickupAt.getTime() === l.at.getTime());
                      const at = new Date(l.at.getTime() - hoursBefore(k, settings.reminderHours) * 3600_000);
                      const text = r?.status === "sent" ? `sent ${ksa(r.updatedAt)}` : r?.status === "failed" ? `email failed: ${r.error ?? "unknown"}` : r ? "sending" : dueReminder(l.at, now, settings.reminderHours) === k ? "due now" : at > now ? `on ${ksa(at)}` : "not needed";
                      return <li key={k}>{k === "hours" ? `${settings.reminderHours} h before` : REMINDER_LABEL[k]}: <span className={r?.status === "failed" ? "err" : "muted"}>{text}</span></li>;
                    })}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {reviewDue && (
            <section className="card rise">
              <h2>Ask for a review</h2>
              <p className="muted">
                {reviewAsked ? `Asked ${ksa(reviewAsked.createdAt)}. Ask only once; open it again only if the message was not sent.` : "The trip date has passed. Send one short thank-you with a review link. Never offer anything in return for a review."}
              </p>
              {!(settings.reviewUrl || COMPANY.reviewsUrl) && <p className="hint">No review link yet: the message asks for feedback by reply. Add one in Settings.</p>}
              {reviewHref ? <ReviewRequestButton id={i.id} href={reviewHref} asked={!!reviewAsked} /> : <p className="hint">No usable WhatsApp number on this booking.</p>}
            </section>
          )}

          <section className="card rise" style={{ "--i": 4 } as React.CSSProperties}>
            <h2><Icon.clock />Status &amp; reminder</h2>
            <StatusForm id={i.id} status={i.status} />
            <h3>Follow-up reminder</h3>
            <FollowUpForm id={i.id} value={i.followUpAt ?? ""} />
          </section>

          <section className="card rise" style={{ "--i": 5 } as React.CSSProperties}>
            <h2>Internal notes</h2>
            <NoteForm id={i.id} />
            <ul className="notes">{d.notes.map((n) => <li key={n.id}><time>{ksa(n.createdAt)} · {n.author ?? "staff"}</time><p className="pre">{n.body}</p></li>)}</ul>
          </section>

          {me.role !== "staff" && <section className="card"><h2>Danger zone</h2><ArchiveButton id={i.id} />{me.role === "owner" && <DeleteButton id={i.id} />}</section>}
        </div>
      </div>
    </>
  );
}
