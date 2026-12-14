"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { whatsappHref } from "@/config/contact";
import { readAttribution } from "@/lib/attribution";
import { track, trackLead } from "@/lib/analytics";
import { PREFILL_EVENT } from "@/lib/events";
import { DURATIONS, usesDuration } from "@/lib/enquiry";
import {
  BOOKING_VEHICLES, FIELD_ORDER, LIMITS, VEHICLE_ANALYTICS_KEY, buildBookingMessage, formatBookingDate,
  normalizePhone, tripLabel, validateBooking, vehicleFromFleetValue, vehicleLabel,
  type BookingErrors, type BookingField, type BookingInput, type BookingVehicle, type TripType,
} from "@/lib/booking";
import { DatePicker } from "./DatePicker";
import { PlaceInput } from "./PlaceInput";

type Status = "idle" | "sending" | "success" | "failed" | "rateLimited" | "notConfigured" | "offline";
type Saved = Pick<BookingInput, "pickup" | "dropoff" | "date" | "passengers" | "luggage" | "vehicle" | "tripType" | "returnDate" | "hours" | "name" | "phone">;

const noSubscribe = () => () => {};
/** The visitor's own calendar date. Read only in the browser, so the static HTML never carries a build-time date. */
const localToday = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const AIRPORT_RE = /airport|terminal|مطار|\b(RUH|JED|DMM|MED|AHB|TIF|TUU|YNB|ULH|GIZ|ELQ|HAS|AJF|NUM|RSI)\b/i;

const VEHICLE_PHOTO: Partial<Record<BookingVehicle, string>> = {
  sedan: "/images/fleet/gallery/hyundai-sonata-exterior-dusk.webp",
  suv: "/images/fleet/gmc-yukon-at4-exterior.webp",
  staria: "/images/fleet/hyundai-staria-exterior.webp",
};

const Icon = {
  pin: <svg viewBox="0 0 24 24" focusable="false"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="10" r="2.3" fill="currentColor" /></svg>,
  flag: <svg viewBox="0 0 24 24" focusable="false"><path d="M6 21V4M6 4h10l-2 4 2 4H6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" /></svg>,
  swap: <svg viewBox="0 0 24 24" focusable="false"><path d="M8 4v15M8 19l-3-3M8 19l3-3M16 20V5M16 5l-3 3M16 5l3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  user: <svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M4.5 20c1.3-3.8 4.2-5.5 7.5-5.5s6.2 1.7 7.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  bag: <svg viewBox="0 0 24 24" focusable="false"><rect x="5" y="7" width="14" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M9 7V5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 5v2M9 20v1M15 20v1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  wa: <svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>,
  check: <svg viewBox="0 0 20 20" focusable="false"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  unsure: <svg viewBox="0 0 48 48" focusable="false"><circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M19 19.5a5 5 0 119.2 2.7c-1.4 1.6-3.2 2.4-3.2 5.3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /><circle cx="25" cy="33" r="1.8" fill="currentColor" /></svg>,
  car: <svg viewBox="0 0 64 32" focusable="false"><path d="M6 22v-4.5c0-1.5 1-2.7 2.4-3.1L16 12l6.5-5.2A6 6 0 0126.2 5.5h12.3a6 6 0 014.4 1.9L48 12l7.4 1.6A3.5 3.5 0 0158 17v5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="17" cy="23" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><circle cx="47" cy="23" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M21.5 23h21" stroke="currentColor" strokeWidth="2.4" /></svg>,
  suv: <svg viewBox="0 0 64 32" focusable="false"><path d="M5 23v-7l4-1.5L14 5h33l6 9.5 5 1.5v7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="M14 14.5h39M30 5v9.5" stroke="currentColor" strokeWidth="2.2" /><circle cx="17" cy="23.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><circle cx="47" cy="23.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>,
  van: <svg viewBox="0 0 64 32" focusable="false"><path d="M5 23V9a4 4 0 014-4h30c3 0 5 1 7 3l9 7 4 1.5V23" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="M5 14h49M19 5v9M33 5v9" stroke="currentColor" strokeWidth="2.2" /><circle cx="16" cy="23.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><circle cx="48" cy="23.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>,
};
const VEHICLE_ICON: Record<BookingVehicle, React.ReactNode> = { sedan: Icon.car, suv: Icon.suv, staria: Icon.van, not_sure: Icon.unsure };

type Values = { pickup: string; dropoff: string; date: string; returnDate: string; passengers: number; luggage: number; vehicle: BookingVehicle; tripType: TripType; name: string; phone: string; hours: string };

/**
 * Booking request form (Dec 2026 redesign), used on every passenger page in two layouts:
 *  - "full": the quote section near the end of each page (photo vehicle cards)
 *  - "compact": the hero card at the top of the home and service pages (icon vehicle cards)
 * Same fields, rules, endpoint (POST /api/enquiry/ with booking: true) and WhatsApp message in both.
 */
export function BookingForm({
  locale: rawLocale, variant = "full", service: pageService, prefill, vehicle: pageVehicle, formId,
}: {
  locale: string;
  variant?: "full" | "compact";
  /** Service key of the page (e.g. airport, crossborder, chauffeur). Home: inferred from the route on submit. */
  service?: string;
  prefill?: { pickup?: string; dropoff?: string };
  /** Fleet value handed over by a vehicle page (e.g. "Chevrolet Suburban"); mapped to one of the four cards. */
  vehicle?: string;
  formId?: string;
}) {
  const locale: "en" | "ar" = rawLocale === "ar" ? "ar" : "en";
  const t = useTranslations("booking");
  const tr = (key: string, vals?: Record<string, string | number>) => (t as unknown as (k: string, v?: Record<string, string | number>) => string)(key, vals);
  const uid = useId();
  const compact = variant === "compact";
  const analyticsForm = compact ? "quick" : "quote";

  const initial = (): Values => ({
    pickup: prefill?.pickup ?? "", dropoff: prefill?.dropoff ?? "", date: "", returnDate: "",
    passengers: 1, luggage: 1, vehicle: vehicleFromFleetValue(pageVehicle), tripType: "one_way", name: "", phone: "", hours: "",
  });
  const [v, setV] = useState<Values>(initial);
  const [service, setService] = useState<string | undefined>(pageService);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<{ reference?: string; saved: Saved; whatsapp: string } | null>(null);
  const [website, setWebsite] = useState("");
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const started = useRef(false);
  const sending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const today = useSyncExternalStore(noSubscribe, localToday, () => undefined);
  const durationService = usesDuration(service ?? "");

  /** Service stored in the CRM: the page's service, else airport when the route mentions an airport, else intercity. */
  const effectiveService = (vals: Values) => service || (AIRPORT_RE.test(`${vals.pickup} ${vals.dropoff}`) ? "airport" : "intercity");
  const toInput = (vals: Values): BookingInput => ({
    ...vals, service: effectiveService(vals), locale, source: "", attribution: {}, website: "", startedAt: 0,
    returnDate: vals.tripType === "round_trip" ? vals.returnDate : "",
    hours: durationService ? vals.hours : "",
  });
  const validate = (vals: Values) => validateBooking(toInput(vals), today);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    if (!started.current) { started.current = true; track("quote_form_start", { form: analyticsForm, language: locale }); }
    const next = { ...v, [k]: val };
    setV(next);
    // Re-check fields already visited or flagged, so an error disappears as soon as it is fixed.
    const all = validate(next);
    const n: BookingErrors = {};
    for (const f of FIELD_ORDER) if ((touched[f] || errors[f]) && all[f]) n[f] = all[f];
    setErrors(n);
  };
  const blur = (f: BookingField) => {
    setTouched((s) => ({ ...s, [f]: true }));
    const all = validate(v);
    setErrors((e) => ({ ...e, [f]: all[f] }));
  };

  // quote_form_view: once per page view, when a third of the form is on screen.
  useEffect(() => {
    const el = formRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((x) => x.isIntersecting)) { track("quote_form_view", { form: analyticsForm, language: locale }); io.disconnect(); }
    }, { threshold: 0.33 });
    io.observe(el);
    return () => io.disconnect();
  }, [analyticsForm, locale]);

  // Values handed over by other page elements (e.g. "Corporate enquiry" on the contact page).
  useEffect(() => {
    if (compact) return;
    const on = (e: Event) => {
      const d = (e as CustomEvent<Record<string, string>>).detail || {};
      if (d.service) setService(d.service);
      setV((prev) => ({ ...prev, pickup: d.pickup || prev.pickup, dropoff: d.dropoff || prev.dropoff, date: d.date || prev.date }));
    };
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, [compact]);

  // Success dialog: focus it, close with Escape, keep Tab inside, lock page scroll.
  useEffect(() => {
    if (status !== "success") return;
    const d = dialogRef.current;
    d?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); closeSuccess(); }
      if (e.key === "Tab" && d) {
        const items = [...d.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.style.overflow = prevOverflow; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  function closeSuccess() {
    setStatus("idle");
    setResult(null);
    setV(initial());
    setErrors({});
    setTouched({});
    setStartedAt(Date.now());
    started.current = false;
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("input, button")?.focus({ preventScroll: true }));
  }

  const focusField = (f: BookingField) =>
    requestAnimationFrame(() => {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${f}"] input, [data-field="${f}"] button`);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Duplicate-submission guard: a double tap or a second click while sending never sends a second request.
    if (sending.current || status === "sending") return;
    const errs = validate(v);
    setErrors(errs);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    const first = FIELD_ORDER.find((f) => errs[f]);
    if (first) {
      track("form_error", { form: analyticsForm, field: first });
      focusField(first);
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) { setStatus("offline"); return; }
    sending.current = true;
    setStatus("sending");
    const input = toInput(v);
    track("quote_form_submit", { form: analyticsForm, service: input.service, trip_type: input.tripType, vehicle: VEHICLE_ANALYTICS_KEY[input.vehicle], language: locale });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          booking: true,
          pickup: input.pickup.trim(), dropoff: input.dropoff.trim(), date: input.date, returnDate: input.returnDate,
          passengers: input.passengers, luggage: input.luggage, vehicle: input.vehicle, tripType: input.tripType,
          name: input.name.trim(), phone: input.phone.trim(), hours: input.hours, service: input.service,
          locale, website, startedAt, source: window.location.pathname, attribution: readAttribution(),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok) {
        // The server echoes what it stored; the WhatsApp text is built from those saved values.
        const saved: Saved = j.saved ?? { ...input, phone: normalizePhone(input.phone) || input.phone };
        setResult({ reference: j.reference, saved, whatsapp: j.whatsapp ?? buildBookingMessage(saved, locale) });
        const vehicle = VEHICLE_ANALYTICS_KEY[input.vehicle];
        // No names, phone numbers, places or dates are ever sent to analytics.
        track("quote_form_success", { form: analyticsForm, service: input.service, trip_type: input.tripType, vehicle, language: locale });
        trackLead({ form: analyticsForm, service: input.service, trip_type: input.tripType, vehicle, language: locale, complete: j.complete === true });
        track("form_submit", { form: analyticsForm, service: input.service, language: locale });
        track("quote_request", { service: input.service, language: locale });
        setStatus("success");
      } else {
        track("quote_submission_error", { form: analyticsForm, status: res.status, language: locale });
        if (res.status === 422 && j.fields) {
          const fields = j.fields as BookingErrors;
          setErrors(fields);
          const f = FIELD_ORDER.find((k) => fields[k]);
          if (f) focusField(f);
          setStatus("idle");
        } else setStatus(res.status === 429 ? "rateLimited" : res.status === 503 ? "notConfigured" : "failed");
      }
    } catch {
      track("quote_submission_error", { form: analyticsForm, status: 0, language: locale });
      setStatus(typeof navigator !== "undefined" && navigator.onLine === false ? "offline" : "failed");
    } finally {
      clearTimeout(timer);
      sending.current = false;
    }
  }

  const errId = (f: BookingField) => `${uid}-${f}-e`;
  const errMsg = (f: BookingField) => {
    const code = errors[f];
    if (!code) return null;
    const lim = f === "luggage" ? LIMITS.luggage : LIMITS.passengers;
    return <p id={errId(f)} className="bk__error">{tr(`errors.${code}`, code === "range" ? { min: lim.min, max: lim.max } : undefined)}</p>;
  };
  const describe = (f: BookingField, hint?: string) => [hint, errors[f] ? errId(f) : ""].filter(Boolean).join(" ") || undefined;
  const dpCopy = (placeholder: string) => ({ open: tr("calendar.open"), prev: tr("calendar.prev"), next: tr("calendar.next"), close: tr("calendar.close"), today: tr("calendar.today"), placeholder });

  const counter = (f: "passengers" | "luggage", icon: React.ReactNode) => {
    const lim = LIMITS[f];
    const n = v[f];
    const label = tr(`fields.${f}`);
    const step = (d: number) => { set(f, Math.min(lim.max, Math.max(lim.min, (Number.isFinite(n) ? n : lim.min) + d))); setTouched((s) => ({ ...s, [f]: true })); };
    return (
      <div className="bk__field" data-field={f}>
        <label className="bk__label" htmlFor={`${uid}-${f}`}>{label}</label>
        <div className={`bk__counter${errors[f] ? " is-invalid" : ""}`}>
          <span className="bk__counter-icon" aria-hidden="true">{icon}</span>
          <button type="button" className="bk__step" onClick={() => step(-1)} disabled={n <= lim.min} aria-label={tr("fields.less", { label })} aria-controls={`${uid}-${f}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
          <input
            id={`${uid}-${f}`}
            name={f}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            dir="ltr"
            autoComplete="off"
            aria-invalid={errors[f] ? true : undefined}
            aria-describedby={describe(f)}
            value={Number.isFinite(n) ? String(n) : ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660)).replace(/\D/g, "").slice(0, 2);
              set(f, digits === "" ? NaN : Number(digits));
            }}
            onBlur={() => blur(f)}
            onKeyDown={(e) => { if (e.key === "ArrowUp") { e.preventDefault(); step(1); } if (e.key === "ArrowDown") { e.preventDefault(); step(-1); } }}
          />
          <button type="button" className="bk__step" onClick={() => step(1)} disabled={n >= lim.max} aria-label={tr("fields.more", { label })} aria-controls={`${uid}-${f}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12h12M12 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
        </div>
        {errMsg(f)}
      </div>
    );
  };

  const fallbackHref = whatsappHref(buildBookingMessage(toInput(v), locale));
  const statusMsg = status === "failed" || status === "rateLimited" || status === "notConfigured" || status === "offline" ? tr(`status.${status}`) : null;
  const hasErrors = FIELD_ORDER.some((f) => errors[f]);
  const roundTrip = v.tripType === "round_trip";

  return (
    <>
      <form
        ref={formRef}
        id={formId}
        className={`bk${compact ? " bk--compact" : ""}`}
        onSubmit={onSubmit}
        noValidate
        aria-labelledby={`${uid}-title`}
        aria-busy={status === "sending" || undefined}
      >
        <div className="bk__head">
          {compact
            ? <h2 id={`${uid}-title`} className="bk__title">{tr("titleCompact")}</h2>
            : <h3 id={`${uid}-title`} className="bk__title">{tr("title")}</h3>}
          <p className="bk__lead">{tr("lead")}</p>
        </div>

        {hasErrors && <p className="bk__summary" role="alert">{tr("errors.summary")}</p>}

        {/* Trip type first: it decides whether a return date is asked for. */}
        <div className="bk__field" data-field="tripType">
          <span id={`${uid}-trip-l`} className="bk__label bk__label--sr">{tr("fields.tripType")}</span>
          <div className="bk__seg" role="radiogroup" aria-labelledby={`${uid}-trip-l`}>
            {(["one_way", "round_trip"] as const).map((tt) => (
              <label key={tt} className={v.tripType === tt ? "is-on" : undefined}>
                <input type="radio" name={`${uid}-tripType`} value={tt} checked={v.tripType === tt} onChange={() => set("tripType", tt)} />
                {tr(tt === "one_way" ? "fields.oneWay" : "fields.roundTrip")}
              </label>
            ))}
            <span className="bk__seg-thumb" aria-hidden="true" data-pos={v.tripType === "round_trip" ? 1 : 0} />
          </div>
        </div>

        <fieldset className="bk__group">
          <legend className="bk__section">{tr("sections.route")}</legend>
          <div className="bk__route">
            <div className="bk__field" data-field="pickup">
              <label className="bk__label" htmlFor={`${uid}-pickup`}>{tr("fields.pickup")}</label>
              <PlaceInput
                id={`${uid}-pickup`} name="pickup" locale={locale} value={v.pickup} icon={Icon.pin}
                placeholder={tr("fields.pickupPlaceholder")} invalid={!!errors.pickup} describedBy={describe("pickup")}
                onChange={(x) => set("pickup", x)} onBlur={() => blur("pickup")}
              />
              {errMsg("pickup")}
            </div>
            <button
              type="button"
              className="bk__swap"
              aria-label={tr("fields.swap")}
              title={tr("fields.swap")}
              onClick={() => setV((p) => ({ ...p, pickup: p.dropoff, dropoff: p.pickup }))}
              disabled={!v.pickup && !v.dropoff}
            >
              {Icon.swap}
            </button>
            <div className="bk__field" data-field="dropoff">
              <label className="bk__label" htmlFor={`${uid}-dropoff`}>{tr(durationService ? "fields.dropoffItinerary" : "fields.dropoff")}</label>
              <PlaceInput
                id={`${uid}-dropoff`} name="dropoff" locale={locale} value={v.dropoff} icon={Icon.flag}
                placeholder={tr(durationService ? "fields.dropoffItineraryPlaceholder" : "fields.dropoffPlaceholder")} invalid={!!errors.dropoff} describedBy={describe("dropoff")}
                onChange={(x) => set("dropoff", x)} onBlur={() => blur("dropoff")}
              />
              {errMsg("dropoff")}
            </div>
          </div>
        </fieldset>

        <fieldset className="bk__group">
          <legend className="bk__section">{tr("sections.trip")}</legend>
          <div className={`bk__grid${roundTrip ? "" : " bk__grid--single"}`}>
            <div className="bk__field" data-field="date">
              <span id={`${uid}-date-l`} className="bk__label">{tr("fields.date")}</span>
              <DatePicker
                id={`${uid}-date`} name="date" labelId={`${uid}-date-l`} locale={locale} value={v.date} min={today} today={today}
                copy={dpCopy(tr("fields.datePlaceholder"))} invalid={!!errors.date} describedBy={describe("date")}
                onChange={(x) => {
                  setTouched((s) => ({ ...s, date: true }));
                  set("date", x);
                  // Keep the return date valid when the outbound date moves past it.
                  if (v.returnDate && v.returnDate < x) setV((p) => ({ ...p, returnDate: "" }));
                }}
              />
              {errMsg("date")}
            </div>
            {roundTrip && (
              <div className="bk__field bk__reveal" data-field="returnDate">
                <span id={`${uid}-ret-l`} className="bk__label">{tr("fields.returnDate")}</span>
                <DatePicker
                  id={`${uid}-ret`} name="returnDate" labelId={`${uid}-ret-l`} locale={locale} value={v.returnDate} min={v.date || today} today={today}
                  copy={dpCopy(tr("fields.datePlaceholder"))} invalid={!!errors.returnDate} describedBy={describe("returnDate")}
                  onChange={(x) => { set("returnDate", x); setTouched((s) => ({ ...s, returnDate: true })); }}
                />
                {errMsg("returnDate")}
              </div>
            )}
          </div>

          {durationService && (
            <div className="bk__field" data-field="hours">
              <span id={`${uid}-hours-l`} className="bk__label">{tr("fields.duration")}</span>
              <div className="bk__chips" role="radiogroup" aria-labelledby={`${uid}-hours-l`} aria-describedby={describe("hours")}>
                {DURATIONS.map((h) => (
                  <button key={h} type="button" role="radio" aria-checked={v.hours === h} className="bk__chip" onClick={() => set("hours", v.hours === h && service !== "hourly" ? "" : h)}>
                    {tr(`fields.durationOptions.${h}`)}
                  </button>
                ))}
              </div>
              {errMsg("hours")}
            </div>
          )}

          <div className="bk__grid">
            {counter("passengers", Icon.user)}
            {counter("luggage", Icon.bag)}
          </div>
        </fieldset>

        <fieldset className="bk__group" data-field="vehicle">
          <legend className="bk__section">{tr("sections.vehicle")}</legend>
          <div className="bk__vehicles" role="radiogroup" aria-label={tr("fields.vehicle")}>
            {BOOKING_VEHICLES.map((key) => {
              const on = v.vehicle === key;
              const photo = !compact ? VEHICLE_PHOTO[key] : undefined;
              return (
                <label key={key} className={`bk__vcard${on ? " is-on" : ""}${photo ? " has-photo" : ""}`}>
                  <input
                    type="radio"
                    name={`${uid}-vehicle`}
                    value={key}
                    checked={on}
                    onChange={() => { set("vehicle", key); track("vehicle_selection", { form: analyticsForm, vehicle: VEHICLE_ANALYTICS_KEY[key], language: locale }); }}
                  />
                  <span className="bk__vmedia" aria-hidden="true">
                    {photo ? <Image src={photo} alt="" fill sizes="(max-width: 640px) 45vw, 180px" loading="lazy" /> : <span className="bk__vicon">{VEHICLE_ICON[key]}</span>}
                  </span>
                  <span className="bk__vtext">
                    <b>{tr(`vehicles.${key}.name`)}</b>
                    <small>{tr(`vehicles.${key}.sub`)}</small>
                  </span>
                  <span className="bk__vtick" aria-hidden="true">{Icon.check}</span>
                </label>
              );
            })}
          </div>
          {errMsg("vehicle")}
        </fieldset>

        <fieldset className="bk__group">
          <legend className="bk__section">{tr("sections.contact")}</legend>
          <div className="bk__grid">
            <div className="bk__field" data-field="name">
              <label className="bk__label" htmlFor={`${uid}-name`}>{tr("fields.name")}</label>
              <div className="bk__input">
                <span className="bk__input-icon" aria-hidden="true">{Icon.user}</span>
                <input
                  id={`${uid}-name`} name="name" type="text" autoComplete="name" maxLength={LIMITS.text} enterKeyHint="next"
                  placeholder={tr("fields.namePlaceholder")} value={v.name}
                  aria-invalid={errors.name ? true : undefined} aria-describedby={describe("name")}
                  onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")}
                />
              </div>
              {errMsg("name")}
            </div>
            <div className="bk__field" data-field="phone">
              <label className="bk__label" htmlFor={`${uid}-phone`}>{tr("fields.phone")}</label>
              <div className="bk__input">
                <span className="bk__input-icon bk__input-icon--wa" aria-hidden="true">{Icon.wa}</span>
                <input
                  id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={24} dir="ltr" enterKeyHint="send"
                  placeholder={tr("fields.phonePlaceholder")} value={v.phone}
                  aria-invalid={errors.phone ? true : undefined} aria-describedby={describe("phone", `${uid}-phone-h`)}
                  onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")}
                />
              </div>
              <p id={`${uid}-phone-h`} className="bk__hint">{tr("fields.phoneHint")}</p>
              {errMsg("phone")}
            </div>
          </div>
        </fieldset>

        {/* Spam trap: never displayed, so people and screen readers never meet it. */}
        <div className="hp" hidden>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>

        <button type="submit" className="bk__submit" disabled={status === "sending"} aria-disabled={status === "sending" || undefined}>
          {status === "sending" ? <><span className="bk__spinner" aria-hidden="true" />{tr("sending")}</> : tr("submit")}
        </button>

        <div role="status" aria-live="polite" className="bk__status">
          {statusMsg && (
            <div className="bk__fail">
              <p>{statusMsg}</p>
              {/* Safety net: the same details as a WhatsApp message, so no request is ever lost. */}
              <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className="bk__wa">
                <span aria-hidden="true">{Icon.wa}</span>{tr("sendOnWhatsApp")}
              </a>
            </div>
          )}
        </div>

        <ul className="bk__trust">
          <li><span aria-hidden="true">{Icon.check}</span>{tr("trust.free")}</li>
          <li><span aria-hidden="true">{Icon.check}</span>{tr("trust.reply")}</li>
          {!compact && <li><span aria-hidden="true">{Icon.check}</span>{tr("trust.private")}</li>}
        </ul>
        <p className="bk__legal">{t.rich("privacy", { privacy: (chunks) => <Link href="/privacy-policy">{chunks}</Link> })}</p>
      </form>

      {status === "success" && result && createPortal(
        <div className="bk-modal" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) closeSuccess(); }}>
          <div ref={dialogRef} className="bk-modal__card" role="dialog" aria-modal="true" aria-labelledby={`${uid}-done-t`} aria-describedby={`${uid}-done-d`} dir={locale === "ar" ? "rtl" : "ltr"}>
            <button type="button" className="bk-modal__x" onClick={closeSuccess} aria-label={tr("success.close")}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <span className="bk-modal__tick" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg></span>
            <h2 id={`${uid}-done-t`} className="bk-modal__title">{tr("success.title")}</h2>
            {result.reference && <p className="bk-modal__ref">{tr("success.reference", { ref: result.reference })}</p>}
            <p id={`${uid}-done-d`} className="bk-modal__text">{tr("success.text", { name: result.saved.name.split(/\s+/)[0] || result.saved.name })}</p>
            <dl className="bk-modal__sum" aria-label={tr("success.summary")}>
              <div><dt>{tr("summaryRow.route")}</dt><dd><bdi>{result.saved.pickup}</bdi> {locale === "ar" ? "←" : "→"} <bdi>{result.saved.dropoff}</bdi></dd></div>
              <div><dt>{tr("summaryRow.date")}</dt><dd>{formatBookingDate(result.saved.date, locale)}</dd></div>
              {result.saved.tripType === "round_trip" && result.saved.returnDate && <div><dt>{tr("summaryRow.return")}</dt><dd>{formatBookingDate(result.saved.returnDate, locale)}</dd></div>}
              {result.saved.hours && <div><dt>{tr("summaryRow.duration")}</dt><dd>{tr(`fields.durationOptions.${result.saved.hours}`)}</dd></div>}
              <div><dt>{tr("summaryRow.people")}</dt><dd>{result.saved.passengers} / {result.saved.luggage}</dd></div>
              <div><dt>{tr("summaryRow.vehicle")}</dt><dd>{vehicleLabel(result.saved.vehicle, locale)}</dd></div>
              <div><dt>{tr("summaryRow.trip")}</dt><dd>{tripLabel(result.saved.tripType, locale)}</dd></div>
            </dl>
            <a
              href={whatsappHref(result.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="bk__wa bk__wa--lg"
              data-autofocus
            >
              <span aria-hidden="true">{Icon.wa}</span>{tr("success.whatsapp")}
            </a>
            <p className="bk-modal__hint">{tr("success.whatsappHint")}</p>
            <button type="button" className="bk-modal__again" onClick={closeSuccess}>{tr("success.again")}</button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
