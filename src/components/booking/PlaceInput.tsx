"use client";

import { useId, useState } from "react";
import { suggestPlaces } from "./places";

/**
 * Free-text location field with suggestions (ARIA combobox, list autocomplete). Any address can be typed;
 * suggestions only speed up common answers (airports, cities, holy sites, stations).
 */
export function PlaceInput({
  id, name, value, onChange, onBlur, locale, placeholder, invalid, describedBy, icon, maxLength = 160,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  locale: "en" | "ar";
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  icon: React.ReactNode;
  maxLength?: number;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const list = open ? suggestPlaces(value, locale) : [];
  const shown = list.length > 0;

  const choose = (v: string) => {
    onChange(v);
    setOpen(false);
    setActive(-1);
  };

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!shown) {
      if (e.key === "ArrowDown" && value) { setOpen(true); setActive(0); e.preventDefault(); }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % list.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? list.length - 1 : a - 1)); }
    else if (e.key === "Enter" && active >= 0) { e.preventDefault(); choose(list[active]); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); setActive(-1); }
  }

  return (
    <div className="pi">
      <span className="pi__icon" aria-hidden="true">{icon}</span>
      <input
        id={id}
        name={name}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={shown}
        aria-controls={`${uid}-list`}
        aria-activedescendant={shown && active >= 0 ? `${uid}-o${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="next"
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => value && setOpen(true)}
        onBlur={() => { setTimeout(() => setOpen(false), 120); onBlur?.(); }}
        onKeyDown={onKey}
      />
      <ul id={`${uid}-list`} role="listbox" className="pi__list" hidden={!shown}>
        {list.map((p, i) => (
          <li
            key={p}
            id={`${uid}-o${i}`}
            role="option"
            aria-selected={i === active}
            className={i === active ? "is-active" : undefined}
            // mousedown keeps focus in the input, so blur does not close the list before the click lands
            onMouseDown={(e) => { e.preventDefault(); choose(p); }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
