import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { whatsappHref } from "@/config/contact";
import { priceFor, PRICES_UPDATED, type PriceVehicle } from "@/content/prices";
import { WhatsAppIcon } from "./Icons";

const VEHICLES: PriceVehicle[] = ["sedan", "gmc", "staria"];

/**
 * Vehicle price cards on route / airport / cross-border pages. Prices come only from content/prices.ts (owner figures).
 * A vehicle with a price shows "From SAR x" and a "Book on WhatsApp" button; a vehicle without one shows a
 * "Price on WhatsApp" button instead, so every listed page asks for the price rather than hiding the block.
 * Each button opens WhatsApp with the route and vehicle filled in, and carries data-wa-location / data-wa-vehicle /
 * data-wa-priced so components/Analytics.tsx can report which vehicle the click came from.
 */
export async function PriceFrom({ path, locale, topic }: { path: string; locale: Locale; topic: string }) {
  const row = priceFor(path);
  if (!row) return null;
  const priced = VEHICLES.some((v) => row[v] !== null);
  const t = await getTranslations({ locale, namespace: "prices" });
  const fmt = new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US");

  return (
    <section className="section section--white prices" aria-labelledby="prices-h">
      <div className="wrap">
        <h2 id="prices-h" className="table-title">{t(priced ? "title" : "titleAsk")}</h2>
        <ul className="prices__list">
          {VEHICLES.map((v) => {
            const amount = row[v];
            const vehicle = t(`vehicles.${v}`);
            const message = amount !== null ? t("waPriced", { vehicle, route: topic, amount: fmt.format(amount) }) : t("waAsk", { vehicle, route: topic });
            return (
              <li key={v} className="prices__item">
                <span className="prices__vehicle">{vehicle}</span>
                {amount !== null && <span className="prices__amount">{t("from", { amount: fmt.format(amount) })}</span>}
                <a
                  href={whatsappHref(message)}
                  className={`btn btn--sm cta cta--whatsapp prices__wa${amount === null ? " prices__wa--ask" : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-location="price_card"
                  data-wa-vehicle={v}
                  data-wa-priced={amount !== null ? "yes" : "no"}
                >
                  <WhatsAppIcon className="cta__icon" />
                  <span>{t(amount !== null ? "book" : "ask")}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="prices__note">
          {t(priced ? "note" : "noteAsk")}
          {priced && PRICES_UPDATED && <> {t("updated")}: <time dateTime={PRICES_UPDATED}>{PRICES_UPDATED}</time></>}
        </p>
        <a href="#quote" className="btn btn--primary prices__quote">{t("quote")}</a>
      </div>
    </section>
  );
}
