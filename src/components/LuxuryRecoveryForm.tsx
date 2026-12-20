"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { emptyLuxury, LUX_CITIES, LUX_CONDITIONS, LUX_METHODS, LUXURY_SERVICE_KEY, validateLuxury, vehicleLine, type LuxuryErrors, type LuxuryInput } from "@/lib/luxury-recovery";
import { readAttribution } from "@/lib/attribution";
import { track, trackLead } from "@/lib/analytics";
import { whatsappHref } from "@/config/contact";
import { Link } from "@/i18n/navigation";

type Status = "idle" | "sending" | "success" | "notConfigured" | "rateLimited" | "failed";

const noSubscribe = () => () => {};
const localToday = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const FORM = "luxury_recovery";

/**
 * Luxury & exotic car recovery enquiry. Posts to /api/luxury-recovery/ (CRM service key luxury_car_recovery).
 * No price is shown and nothing is "booked": the result is an enquiry with a reference, then photos go by WhatsApp.
 */
export function LuxuryRecoveryForm({ locale, defaultMethod }: { locale: "en" | "ar"; defaultMethod?: string }) {
  const t = useTranslations("lux.form");
  const uid = useId();
  const [data, setData] = useState<LuxuryInput>({ ...emptyLuxury(), locale, method: defaultMethod ?? "" });
  const [errors, setErrors] = useState<LuxuryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [receipt, setReceipt] = useState<{ reference?: string; wa: string } | null>(null);
  const [started, setStarted] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const today = useSyncExternalStore(noSubscribe, localToday, () => undefined);

  const set = <K extends keyof LuxuryInput>(k: K, v: LuxuryInput[K]) => {
    if (!started) {
      setStarted(true);
      track("quote_form_start", { form: FORM, language: locale });
    }
    setData((d) => ({ ...d, [k]: v }));
  };

  const waText = (d: LuxuryInput, ref: string) =>
    t("whatsappMessage", {
      ref,
      car: vehicleLine(d) || "-",
      condition: d.condition ? t(`conditions.${d.condition}` as never) : "-",
      method: d.method ? t(`methods.${d.method}` as never) : "-",
      pickup: [d.pickupCity, d.pickupLocation].filter(Boolean).join(" - ") || "-",
      dropoff: [d.dropoffCity, d.dropoffLocation].filter(Boolean).join(" - ") || "-",
      date: d.date || "-",
    });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sendingRef.current) return;
    const errs = validateLuxury(data);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      track("form_error", { form: FORM, field: first });
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    sendingRef.current = true;
    setStatus("sending");
    track("quote_form_submit", { form: FORM, service: LUXURY_SERVICE_KEY, method: data.method, language: locale });
    try {
      const res = await fetch("/api/luxury-recovery/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, startedAt, source: window.location.pathname, attribution: readAttribution() }),
      });
      if (res.ok) {
        const j = await res.json().catch(() => ({}));
        setReceipt({ reference: j.reference, wa: whatsappHref(waText(data, j.reference ?? "-")) });
        // No names, phone numbers, cars or places are sent to analytics.
        track("quote_form_success", { form: FORM, service: LUXURY_SERVICE_KEY, method: data.method, language: locale });
        trackLead({ form: FORM, service: LUXURY_SERVICE_KEY, language: locale, complete: true, business: false });
        track("quote_request", { service: LUXURY_SERVICE_KEY, language: locale });
        setStatus("success");
        setData({ ...emptyLuxury(), locale, method: data.method });
        setStartedAt(Date.now());
      } else {
        track("quote_submission_error", { form: FORM, status: res.status, language: locale });
        if (res.status === 503) setStatus("notConfigured");
        else if (res.status === 429) setStatus("rateLimited");
        else if (res.status === 422) {
          const j = await res.json().catch(() => ({}));
          setErrors(j.fields || {});
          setStatus("failed");
        } else setStatus("failed");
      }
    } catch {
      track("quote_submission_error", { form: FORM, status: 0, language: locale });
      setStatus("failed");
    }
    sendingRef.current = false;
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const id = (n: string) => `lx-${n}`;
  const err = (k: keyof LuxuryInput) => (errors[k] ? t(`errors.${errors[k]}` as never) : null);
  const described = (k: string, hint?: boolean) =>
    [hint ? `${uid}-${k}-h` : "", errors[k as keyof LuxuryInput] ? `${uid}-${k}-e` : ""].filter(Boolean).join(" ") || undefined;

  function Field(p: { name: keyof LuxuryInput; label: string; hint?: string; type?: string; inputMode?: "tel" | "numeric" | "email" | "text"; autoComplete?: string; required?: boolean; maxLength?: number; dir?: "ltr"; wide?: boolean; min?: string; list?: string }) {
    const { name, label, hint, type = "text", required, wide, ...rest } = p;
    const e = err(name);
    return (
      <div className={`field${wide ? " field--wide" : ""}`}>
        <label htmlFor={id(name)}>{label}{required && <span aria-hidden="true"> *</span>}</label>
        <input id={id(name)} name={name} type={type} value={String(data[name] ?? "")} onChange={(ev) => set(name, ev.target.value as never)}
          required={required} aria-invalid={e ? true : undefined} aria-describedby={described(name, !!hint)} {...rest} />
        {hint && <p id={`${uid}-${name}-h`} className="field__hint">{hint}</p>}
        {e && <p id={`${uid}-${name}-e`} className="field__error">{e}</p>}
      </div>
    );
  }

  function Select(p: { name: keyof LuxuryInput; label: string; options: readonly string[]; prefix: string; wide?: boolean }) {
    const e = err(p.name);
    return (
      <div className={`field${p.wide ? " field--wide" : ""}`}>
        <label htmlFor={id(p.name)}>{p.label}<span aria-hidden="true"> *</span></label>
        <select id={id(p.name)} name={p.name} value={String(data[p.name])} onChange={(ev) => set(p.name, ev.target.value as never)}
          required aria-invalid={e ? true : undefined} aria-describedby={described(p.name)}>
          <option value="">{t("choose")}</option>
          {p.options.map((o) => <option key={o} value={o}>{t(`${p.prefix}.${o}` as never)}</option>)}
        </select>
        {e && <p id={`${uid}-${p.name}-e`} className="field__error">{e}</p>}
      </div>
    );
  }

  const messageKey = status === "idle" || status === "sending" ? null : status;
  const cities = `${uid}-cities`;

  return (
    <form ref={formRef} className="form lux-form" onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`} className="form__title">{t("title")}</h3>
      {Object.keys(errors).length > 0 && status !== "success" && <p role="alert" className="form__summary">{t("errors.summary")}</p>}
      <datalist id={cities}>{LUX_CITIES[locale].map((c) => <option key={c} value={c} />)}</datalist>

      <fieldset>
        <legend>{t("car")}</legend>
        <div className="grid lux-grid">
          {Field({ name: "make", label: t("make"), hint: t("makeHint"), required: true, maxLength: 60 })}
          {Field({ name: "model", label: t("model"), hint: t("modelHint"), required: true, maxLength: 80 })}
          {Field({ name: "year", label: t("year"), inputMode: "numeric", maxLength: 4, dir: "ltr" })}
          {Select({ name: "condition", label: t("condition"), options: LUX_CONDITIONS, prefix: "conditions" })}
        </div>
      </fieldset>

      <fieldset>
        <legend>{t("route")}</legend>
        <div className="grid lux-grid">
          {Field({ name: "pickupCity", label: t("pickupCity"), required: true, maxLength: 60, list: cities, autoComplete: "off" })}
          {Field({ name: "pickupLocation", label: t("pickupLocation"), hint: t("locationHint"), required: true, maxLength: 200, autoComplete: "off" })}
          {Field({ name: "dropoffCity", label: t("dropoffCity"), required: true, maxLength: 60, list: cities, autoComplete: "off" })}
          {Field({ name: "dropoffLocation", label: t("dropoffLocation"), required: true, maxLength: 200, autoComplete: "off" })}
        </div>
      </fieldset>

      <fieldset>
        <legend>{t("service")}</legend>
        <div className="grid lux-grid">
          {Select({ name: "method", label: t("method"), options: LUX_METHODS, prefix: "methods" })}
          {Field({ name: "date", label: t("date"), type: "date", required: true, min: today })}
          <div className="field field--wide">
            <label htmlFor={id("notes")}>{t("notes")}</label>
            <textarea id={id("notes")} name="notes" rows={3} maxLength={1500} value={data.notes} onChange={(e) => set("notes", e.target.value)} aria-describedby={`${uid}-notes-h`} />
            <p id={`${uid}-notes-h`} className="field__hint">{t("notesHint")}</p>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>{t("you")}</legend>
        <div className="grid lux-grid">
          {Field({ name: "name", label: t("name"), required: true, autoComplete: "name", maxLength: 160 })}
          {Field({ name: "phone", label: t("phone"), hint: t("phoneHint"), type: "tel", inputMode: "tel", required: true, autoComplete: "tel", maxLength: 20, dir: "ltr" })}
          {Field({ name: "email", label: t("email"), type: "email", inputMode: "email", autoComplete: "email", maxLength: 160, dir: "ltr", wide: true })}
        </div>
      </fieldset>

      {/* Spam trap: never displayed and carries no visible label. */}
      <div className="hp" hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={data.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="check">
        <input id={id("consent")} name="consent" type="checkbox" checked={data.consent} onChange={(e) => set("consent", e.target.checked)}
          aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? `${uid}-consent-e` : undefined} />
        <label htmlFor={id("consent")}>{t.rich("consent", { privacy: (chunks) => <Link href="/privacy-policy">{chunks}</Link> })}</label>
      </div>
      {errors.consent && <p id={`${uid}-consent-e`} className="field__error">{t("errors.consent")}</p>}

      <button type="submit" className="btn btn--lg btn--block lux-btn" disabled={status === "sending"}>
        {status === "sending" ? t("sending") : t("submit")}
      </button>

      <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="form__status">
        {messageKey && <p className={status === "success" ? "ok" : "bad"}>{t(`status.${messageKey}` as never)}</p>}
        {(status === "failed" || status === "notConfigured") && Object.keys(errors).length === 0 && (
          <p><a href={whatsappHref(waText(data, "-"))} target="_blank" rel="noopener noreferrer" className="btn cta--whatsapp">{t("sendOnWhatsApp")}</a></p>
        )}
        {status === "success" && receipt && (
          <p>
            {receipt.reference && <strong>{t("reference", { ref: receipt.reference })} </strong>}
            <a href={receipt.wa} target="_blank" rel="noopener noreferrer" className="btn cta--whatsapp">{t("photosWhatsApp")}</a>
          </p>
        )}
      </div>
    </form>
  );
}
