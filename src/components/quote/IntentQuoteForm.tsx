"use client";

import { useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { readAttribution } from "@/lib/attribution";
import { track, trackLead } from "@/lib/analytics";
import { whatsappHref } from "@/config/contact";
import {
  INTENT_FIELDS, INTENT_SERVICE, buildMessage, maxLen, validateField,
  type FieldDef, type FieldKey, type Intent, type IntentErrors, type IntentValues,
} from "@/lib/quote-intents";

type Status = "idle" | "sending" | "success" | "failed" | "rateLimited";

const noSubscribe = () => () => {};
const localToday = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const Check = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Intent-based quote form (airport, city-to-city, chauffeur, corporate, event, Hajj and Umrah).
 * One component, one field list per intent (lib/quote-intents.ts): 5-6 fields, large touch targets, instant validation,
 * a pre-written message for WhatsApp, and the same real enquiry endpoint as before (POST /api/enquiry/ with quick: true).
 * If delivery fails, the visitor gets the same details as a WhatsApp message, so no lead is lost.
 */
export function IntentQuoteForm({
  locale, intent: initialIntent, tabs, service, prefill, className = "",
}: {
  locale: string;
  intent: Intent;
  /** Home page: let the visitor switch between these intents (values already typed are kept). */
  tabs?: Intent[];
  /** Service key of the page (e.g. crossborder); the server falls back to the intent's default. */
  service?: string;
  /** Route pages: origin and destination are filled in, the visitor adds the rest. */
  prefill?: { from?: string; to?: string };
  className?: string;
}) {
  const t = useTranslations("qf");
  const uid = useId();
  const [intent, setIntent] = useState<Intent>(initialIntent);
  const [values, setValues] = useState<IntentValues>({ from: prefill?.from ?? "", to: prefill?.to ?? "" });
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<IntentErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState<string | undefined>();
  const [website, setWebsite] = useState("");
  const [startedAt] = useState(() => Date.now());
  const started = useRef(false);
  const sending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const today = useSyncExternalStore(noSubscribe, localToday, () => undefined);
  const fields = INTENT_FIELDS[intent];

  const tr = (key: string, vals?: Record<string, string>) => (t as unknown as (k: string, v?: Record<string, string>) => string)(key, vals);
  const label = (k: FieldKey) => tr(`labels.${intent}.${k}`);
  const placeholder = (k: FieldKey) => {
    if (k === "phone") return tr("placeholders.phone");
    const key = `placeholders.${intent}.${k}`;
    return (t as unknown as { has: (k: string) => boolean }).has(key) ? tr(key) : "";
  };

  const prettyDate = (d?: string) => {
    if (!d) return "";
    const dt = new Date(`${d}T00:00:00`);
    return Number.isNaN(dt.getTime()) ? d : new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-GB", { dateStyle: "medium" }).format(dt);
  };
  const message = useMemo(
    () => buildMessage(intent, { ...values, date: prettyDate(values.date) }, (k, v) => tr(`message.${k}`, v),
      values.duration ? tr(`duration.${values.duration}`) : undefined, values.serviceType ? tr(`serviceType.${values.serviceType}`) : undefined,
      values.vehicle && fields.some((f) => f.key === "vehicle") ? tr(`vehicle.${values.vehicle}`) : undefined),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [intent, values, locale],
  );

  const check = (def: FieldDef, next: IntentValues) => validateField(def, next[def.key]);
  const setField = (def: FieldDef, raw: string) => {
    let v = raw;
    if (def.kind === "count") v = raw.replace(/\D/g, "").slice(0, maxLen(def.key));
    const next = { ...values, [def.key]: v };
    setValues(next);
    if (!started.current) { started.current = true; track("quote_form_start", { form: "quick", intent, language: locale }); }
    if (touched[def.key] || def.kind === "chips") setErrors((e) => ({ ...e, [def.key]: check(def, next) }));
  };
  const blur = (def: FieldDef) => {
    setTouched((s) => ({ ...s, [def.key]: true }));
    setErrors((e) => ({ ...e, [def.key]: check(def, values) }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    const errs: IntentErrors = {};
    for (const def of fields) { const c = check(def, values); if (c) errs[def.key] = c; }
    setErrors(errs);
    setTouched(Object.fromEntries(fields.map((f) => [f.key, true])));
    const first = fields.find((f) => errs[f.key]);
    if (first) {
      track("form_error", { form: "quick", field: first.key, intent });
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first.key}"] input, [data-field="${first.key}"] button`)?.focus();
      return;
    }
    sending.current = true;
    setStatus("sending");
    const body: IntentValues = {};
    for (const def of fields) body[def.key] = (values[def.key] ?? "").trim();
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ quick: true, intent, fields: body, service: service && intent === "route" ? service : INTENT_SERVICE[intent], locale, website, startedAt, source: window.location.pathname, attribution: readAttribution() }),
      });
      if (res.ok) {
        const j = await res.json().catch(() => ({}));
        setReference(j.reference);
        // Fired only after the backend accepted the request. No names, numbers, places or dates go to analytics.
        track("quick_form_submit", { form: "quick", intent, service: service ?? INTENT_SERVICE[intent], language: locale });
        trackLead({ form: "quick", intent, service: service ?? INTENT_SERVICE[intent], language: locale, complete: false });
        setStatus("success");
      } else {
        track("quote_submission_error", { form: "quick", intent, status: res.status, language: locale });
        setStatus(res.status === 429 ? "rateLimited" : "failed");
      }
    } catch {
      track("quote_submission_error", { form: "quick", intent, status: 0, language: locale });
      setStatus("failed");
    }
    sending.current = false;
  }

  const fieldError = (k: FieldKey) => (errors[k] ? <p id={`${uid}-${k}-e`} className="qf__error" role="alert">{tr(`errors.${errors[k]}`)}</p> : null);

  if (status === "success") {
    const followUp = `${message}${reference ? `\n(${tr("reference", { ref: reference })})` : ""}`;
    return (
      <div id="quick-quote" className={`qf qf--done ${className}`.trim()} role="status" aria-live="polite">
        <p className="qf__title">{tr("successTitle")}</p>
        {reference && <p className="qf__ref">{tr("reference", { ref: reference })}</p>}
        <p>{tr("successText")}</p>
        <a href={whatsappHref(followUp)} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--block qf__cta">{tr("continue")}</a>
      </div>
    );
  }

  const renderField = (def: FieldDef) => {
    const id = `${uid}-${def.key}`;
    const err = errors[def.key];
    const common = {
      id, name: def.key, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-e` : undefined,
      onBlur: () => blur(def), required: def.required,
    } as const;
    // Date and time share a row only on the airport form (it has both); a lone date takes the full width.
    const wide = def.kind === "text" || def.kind === "tel" || def.kind === "email" || def.kind === "chips" || (def.kind === "date" && !fields.some((f) => f.kind === "time"));
    let control: React.ReactNode;
    if (def.kind === "count") {
      const n = Number(values[def.key] || 0);
      const step = (d: number) => setField(def, String(Math.max(1, (Number.isFinite(n) ? n : 0) + d)));
      control = (
        <div className="qf__stepper">
          <button type="button" onClick={() => step(-1)} aria-label={tr("stepper.less")} disabled={n <= 1}>−</button>
          <input {...common} type="text" inputMode="numeric" autoComplete="off" placeholder="1" dir="ltr" value={values[def.key] ?? ""} onChange={(e) => setField(def, e.target.value)} />
          <button type="button" onClick={() => step(1)} aria-label={tr("stepper.more")}>+</button>
        </div>
      );
    } else if (def.kind === "chips") {
      control = (
        <div className="qf__chips" role="radiogroup" aria-labelledby={`${id}-l`} aria-describedby={err ? `${id}-e` : undefined}>
          {def.options?.map((o) => (
            <button key={o} type="button" role="radio" aria-checked={values[def.key] === o} className="qf__chip" onClick={() => setField(def, !def.required && values[def.key] === o ? "" : o)}>
              {tr(def.key === "duration" ? `duration.${o}` : def.key === "vehicle" ? `vehicle.${o}` : `serviceType.${o}`)}
            </button>
          ))}
        </div>
      );
    } else {
      const type = def.kind === "tel" ? "tel" : def.kind === "email" ? "email" : def.kind;
      control = (
        <input
          {...common}
          type={type}
          min={def.kind === "date" ? today : undefined}
          maxLength={def.kind === "text" || def.kind === "tel" || def.kind === "email" ? maxLen(def.key) : undefined}
          inputMode={def.kind === "tel" ? "tel" : def.kind === "email" ? "email" : undefined}
          autoComplete={def.kind === "tel" ? "tel" : def.kind === "email" ? "email" : def.key === "contact" ? "name" : def.key === "company" ? "organization" : "off"}
          dir={def.kind === "tel" || def.kind === "email" ? "ltr" : undefined}
          placeholder={placeholder(def.key)}
          value={values[def.key] ?? ""}
          onChange={(e) => setField(def, e.target.value)}
        />
      );
    }
    return (
      <div key={def.key} data-field={def.key} className={`qf__field${wide ? " qf__field--wide" : ""}${def.kind === "count" ? " qf__field--count" : ""}`}>
        <label id={`${id}-l`} htmlFor={def.kind === "chips" ? undefined : id}>{label(def.key)}</label>
        {control}
        {fieldError(def.key)}
      </div>
    );
  };

  return (
    <form ref={formRef} id="quick-quote" className={`qf ${className}`.trim()} onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-t`}>
      <h2 id={`${uid}-t`} className="qf__title">{tr(`title.${intent}`)}</h2>
      <p className="qf__lead">{tr("lead")}</p>
      {tabs && tabs.length > 1 && (
        <div className="qf__tabs" role="tablist" aria-label={tr("tabs.aria")}>
          {tabs.map((tab) => (
            <button key={tab} type="button" role="tab" aria-selected={intent === tab} className="qf__tab" onClick={() => { setIntent(tab); setErrors({}); setTouched({}); }}>
              {tr(`tabs.${tab}`)}
            </button>
          ))}
        </div>
      )}
      <div className="qf__grid">{fields.map(renderField)}</div>
      {/* Spam trap: never displayed, so people and screen readers never meet it. */}
      <div className="hp" hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <button type="submit" className="btn btn--primary btn--block qf__cta" disabled={status === "sending"}>
        {status === "sending" ? tr("sending") : tr(`cta.${intent}`)}
      </button>
      <ul className="qf__trust">
        <li><Check />{tr("trust.free")}</li>
        <li><Check />{tr("trust.reply")}</li>
        <li><Check />{tr("trust.private")}</li>
      </ul>
      <p className="qf__legal">{t.rich("privacy", { privacy: (chunks) => <Link href="/privacy-policy">{chunks}</Link> })}</p>
      {(status === "failed" || status === "rateLimited") && (
        <div role="alert" className="qf__fail">
          <p>{tr(status === "rateLimited" ? "rateLimited" : "failed")}</p>
          <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--block">{tr("sendOnWhatsApp")}</a>
        </div>
      )}
    </form>
  );
}
