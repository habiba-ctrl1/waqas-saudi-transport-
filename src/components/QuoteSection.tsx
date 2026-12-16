import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { BookingForm } from "./booking/BookingForm";
import { ContactRow } from "./ContactCta";

/** Doubles as the final CTA: "Plan your journey with RideSaudi" + the quote request. */
export async function QuoteSection({ locale, defaultService, topic, prefill, vehicle }: { locale: Locale; defaultService?: string; topic?: string; prefill?: { pickup: string; dropoff: string }; vehicle?: string }) {
  const t = await getTranslations("cta");
  const f = await getTranslations("form");
  const q = await getTranslations("quickQuote");
  const c = await getTranslations("contact");
  const ft = await getTranslations("footer");
  return (
    <section id="quote" className="section section--dusk" aria-labelledby="quote-h">
      <div className="wrap quote">
        <div className="quote__intro">
          <p className="eyebrow eyebrow--light">{f("eyebrow")}</p>
          <h2 id="quote-h">{t("title")}</h2>
          <p className="lede">{t("text")}</p>
          {/* Reply promise (owner-supplied 2026-11-23). The "not a confirmed booking" notice sits once, by the submit button. */}
          <p className="quote__notice">{q("reply")}</p>
          <p className="quote__legal"><Link href="/terms-and-conditions">{ft("terms")}</Link> · <Link href="/privacy-policy">{ft("privacy")}</Link></p>
          <div className="quote__contact">
            <p className="quote__contact-title">{c("quoteAlt")}</p>
            <ContactRow locale={locale} topic={topic} variant="ghost" />
            <p className="quote__more"><Link href="/contact">{c("allOptions")}</Link></p>
          </div>
        </div>
        {/* Rendered on the server too (no Suspense / search params), so the form is in the HTML before JS loads. */}
        <BookingForm locale={locale} service={defaultService} prefill={prefill} vehicle={vehicle} />
      </div>
    </section>
  );
}
