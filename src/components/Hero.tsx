import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { IntentQuoteForm } from "./quote/IntentQuoteForm";
import { ContactRow } from "./ContactCta";

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations("hero");
  const a = await getTranslations("a11y");
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image className="hero__art" src="/images/locations/riyadh.webp" alt={a("heroArt")} fill priority fetchPriority="high" sizes="100vw" style={{ objectFit: "cover" }} />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light">{t("eyebrow")}</p>
          <h1 id="hero-title">{t("title")}</h1>
          <p className="hero__sub">{t("subtitle")}</p>
          <div className="hero__actions">
            <Link href="/#quote" className="btn btn--primary btn--lg">{t("ctaQuote")}</Link>
            <Link href="/#services" className="btn btn--ghost btn--lg">{t("ctaServices")}</Link>
          </div>
          <ContactRow locale={locale} kinds={["whatsapp"]} className="hero__contact" />
        </div>
        <IntentQuoteForm locale={locale} intent="route" tabs={["airport", "route", "chauffeur"]} />
      </div>
    </section>
  );
}
