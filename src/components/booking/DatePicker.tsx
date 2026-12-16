"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

type Copy = { open: string; prev: string; next: string; close: string; today: string; placeholder: string };

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m: m - 1, d };
};
const addDays = (s: string, n: number) => {
  const { y, m, d } = parse(s);
  const dt = new Date(Date.UTC(y, m, d + n));
  return iso(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
};
const addMonths = (s: string, n: number) => {
  const { y, m, d } = parse(s);
  const last = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate();
  const dt = new Date(Date.UTC(y, m + n, Math.min(d, last)));
  return iso(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
};

/**
 * Calendar popover for one date. Gregorian, week starting Sunday (the Saudi working week), Latin digits on both sites.
 * Keyboard: arrows move by day/week (mirrored in RTL), PageUp/PageDown by month, Home/End to week start/end,
 * Enter/Space picks, Escape closes and returns focus to the field. Past dates (before `min`) cannot be picked.
 * On phones the calendar opens as a bottom sheet.
 */
export function DatePicker({
  id, name, value, min, today, onChange, locale, copy, invalid, describedBy, labelId,
}: {
  id: string;
  name: string;
  value: string;
  /** earliest selectable date, YYYY-MM-DD (undefined before hydration) */
  min?: string;
  /** today's date, YYYY-MM-DD, for the "today" marker and shortcut */
  today?: string;
  onChange: (v: string) => void;
  locale: "en" | "ar";
  copy: Copy;
  invalid?: boolean;
  describedBy?: string;
  labelId: string;
}) {
  const uid = useId();
  const rtl = locale === "ar";
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<string>(value || min || "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const intlLocale = rtl ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB";

  const fmt = useMemo(() => ({
    long: new Intl.DateTimeFormat(intlLocale, { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
    full: new Intl.DateTimeFormat(intlLocale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
    month: new Intl.DateTimeFormat(intlLocale, { month: "long", year: "numeric", timeZone: "UTC" }),
    wd: new Intl.DateTimeFormat(intlLocale, { weekday: "short", timeZone: "UTC" }),
  }), [intlLocale]);
  const asDate = (s: string) => { const { y, m, d } = parse(s); return new Date(Date.UTC(y, m, d, 12)); };

  const clampMin = (s: string) => (min && s < min ? min : s);

  function show() {
    setFocus(clampMin(value || min || today || new Date().toISOString().slice(0, 10)));
    setOpen(true);
  }
  function close(returnFocus = true) {
    setOpen(false);
    if (returnFocus) requestAnimationFrame(() => triggerRef.current?.focus());
  }
  function pick(s: string) {
    if (min && s < min) return;
    onChange(s);
    close();
  }

  // Move keyboard focus to the active day whenever it changes while open.
  useEffect(() => {
    if (!open) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${focus}"]`)?.focus({ preventScroll: true });
  }, [open, focus]);

  // Close on outside click / tap.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!wrapRef.current?.contains(e.target as Node)) close(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const view = parse(focus || min || "2026-01-01");
  const first = new Date(Date.UTC(view.y, view.m, 1));
  const lead = first.getUTCDay(); // 0 = Sunday
  const daysIn = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: daysIn }, (_, i) => iso(view.y, view.m, i + 1))];
  while (cells.length % 7) cells.push(null);
  const weekdays = Array.from({ length: 7 }, (_, i) => fmt.wd.format(new Date(Date.UTC(2026, 1, 1 + i, 12)))); // 1 Feb 2026 = Sunday
  const prevDisabled = !!min && iso(view.y, view.m, 1) <= min;

  function onKey(e: React.KeyboardEvent) {
    const fwd = rtl ? -1 : 1;
    const map: Record<string, () => string> = {
      ArrowRight: () => addDays(focus, fwd),
      ArrowLeft: () => addDays(focus, -fwd),
      ArrowDown: () => addDays(focus, 7),
      ArrowUp: () => addDays(focus, -7),
      PageDown: () => addMonths(focus, 1),
      PageUp: () => addMonths(focus, -1),
      Home: () => addDays(focus, -asDate(focus).getUTCDay()),
      End: () => addDays(focus, 6 - asDate(focus).getUTCDay()),
    };
    if (map[e.key]) {
      e.preventDefault();
      setFocus(clampMin(map[e.key]()));
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      // Keep the popover simple: Tab leaves it and closes it.
      setOpen(false);
    }
  }

  return (
    <div className="dp" ref={wrapRef}>
      <button
        ref={triggerRef}
        id={id}
        name={name}
        type="button"
        className={`dp__trigger${value ? "" : " is-empty"}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? `${uid}-pop` : undefined}
        aria-labelledby={`${labelId} ${id}`}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); show(); } }}
      >
        <svg className="dp__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        <span className="dp__value">{value ? fmt.long.format(asDate(value)) : copy.placeholder}</span>
      </button>
      {open && (
        <>
          <div className="dp__scrim" aria-hidden="true" onClick={() => close(false)} />
          <div id={`${uid}-pop`} className="dp__pop" role="dialog" aria-modal="false" aria-label={copy.open} onKeyDown={onKey}>
            <div className="dp__head">
              <button type="button" className="dp__nav" onClick={() => setFocus(clampMin(addMonths(focus, -1)))} disabled={prevDisabled} aria-label={copy.prev}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={rtl ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <p className="dp__month" aria-live="polite">{fmt.month.format(asDate(iso(view.y, view.m, 1)))}</p>
              <button type="button" className="dp__nav" onClick={() => setFocus(addMonths(focus, 1))} aria-label={copy.next}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={rtl ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
            <div className="dp__grid" role="grid" ref={gridRef} aria-label={fmt.month.format(asDate(iso(view.y, view.m, 1)))}>
              <div role="row" className="dp__row">
                {weekdays.map((w) => <span key={w} role="columnheader" className="dp__wd">{w}</span>)}
              </div>
              {Array.from({ length: cells.length / 7 }, (_, r) => (
                <div role="row" className="dp__row" key={r}>
                  {cells.slice(r * 7, r * 7 + 7).map((c, i) => {
                    if (!c) return <span key={`e${i}`} role="gridcell" className="dp__empty" />;
                    const disabled = !!min && c < min;
                    const selected = c === value;
                    return (
                      <span role="gridcell" key={c} aria-selected={selected || undefined}>
                        <button
                          type="button"
                          data-day={c}
                          className={`dp__day${selected ? " is-selected" : ""}${c === today ? " is-today" : ""}`}
                          tabIndex={c === focus ? 0 : -1}
                          disabled={disabled}
                          aria-label={fmt.full.format(asDate(c))}
                          aria-current={c === today ? "date" : undefined}
                          onClick={() => pick(c)}
                        >
                          {parse(c).d}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="dp__foot">
              {today && (!min || today >= min) && <button type="button" className="dp__link" onClick={() => pick(today)}>{copy.today}</button>}
              <button type="button" className="dp__link" onClick={() => close()}>{copy.close}</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
