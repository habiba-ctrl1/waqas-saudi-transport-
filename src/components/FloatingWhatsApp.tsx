"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./Icons";
import { track } from "@/lib/analytics";

type Props = {
  href: string;
  label: string;
  aria: string;
  locale: string;
  bar: { quote: string; whatsapp: string; aria: string };
};

/**
 * Site-wide quick contact.
 *  - Phones (< 700px): a bottom bar with "Get a quote" (primary) and WhatsApp.
 *  - Larger screens: the floating WhatsApp button.
 * Both hide while the quote form is on screen, so they never cover form fields or the submit button.
 * There is no call button: RideSaudi takes WhatsApp and email only.
 */
export function FloatingWhatsApp({ href, label, aria, locale, bar }: Props) {
  const [hidden, setHidden] = useState(false);
  // Partner registration pages: the bar leads to the application form (#apply), never to the customer quote form.
  const partner = (usePathname() ?? "").includes("partner-registration");
  const target = partner ? "apply" : "quote";

  useEffect(() => {
    const els = [document.getElementById("quick-quote"), document.getElementById(target)].filter((x): x is HTMLElement => !!x);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    // Hide once a quote form reaches the top 65% of the screen. A ratio threshold would fail on
    // phones, where the section is taller than the screen and 15% of it never fits in view.
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
      setHidden(visible.size > 0);
    }, { rootMargin: "0px 0px -35% 0px", threshold: 0 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [target]);

  // Route and heavy transport pages carry their own pre-filled message (route, date, passengers, vehicle, or
  // vehicle/weight/locations): the bar and floating button reuse it, so a tap on a phone keeps the route.
  const applyHeavyMessage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = document.querySelector<HTMLAnchorElement>("main a[data-wa-heavy], main a[data-wa-route], main a[data-partner-wa]")?.href ?? href;
  };

  // Pages without a quote section (contact, legal) send the visitor to the homepage form.
  const quoteHref = partner ? "#apply" : `/${locale}/#quote`;
  const onQuote = (e: React.MouseEvent<HTMLAnchorElement>) => {
    track(partner ? "partner_cta_click" : "quote_cta_click", { location: "sticky_bar", language: locale });
    // The above-the-fold quick form first (it is the shortest path to a quote), then the full form.
    const el = (!partner && document.getElementById("quick-quote")) || document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // Go straight to the form: on phones the section intro sits a full screen above it.
    (el.querySelector("form") ?? el).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${el.id}`);
    // Move focus into the form so keyboard and screen-reader users land in the right place.
    el.querySelector<HTMLElement>("select, input")?.focus({ preventScroll: true });
  };

  return (
    <>
      <a
        href={href} onClick={applyHeavyMessage}
        target="_blank"
        rel="noopener noreferrer"
        className={`wa-float${hidden ? " wa-float--hidden" : ""}`}
        aria-label={aria}
        title={label}
        tabIndex={hidden ? -1 : 0}
      >
        <WhatsAppIcon className="wa-float__icon" />
        <span className="wa-float__label">{label}</span>
      </a>
      <nav className={`sticky-bar${hidden ? " sticky-bar--hidden" : ""}`} aria-label={bar.aria} aria-hidden={hidden || undefined}>
        <a href={quoteHref} className="sticky-bar__quote" onClick={onQuote} tabIndex={hidden ? -1 : 0}>{partner ? (locale === "ar" ? "قدّم طلبك" : "Apply now") : bar.quote}</a>
        <a href={href} onClick={applyHeavyMessage} className="sticky-bar__wa" target="_blank" rel="noopener noreferrer" aria-label={aria} tabIndex={hidden ? -1 : 0}>
          <WhatsAppIcon className="sticky-bar__icon" />
          <span>{bar.whatsapp}</span>
        </a>
      </nav>
    </>
  );
}
