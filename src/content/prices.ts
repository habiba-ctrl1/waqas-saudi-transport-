/**
 * "Starting from SAR" prices per vehicle, shown on route, airport and cross-border pages (PriceFrom component).
 *
 * OWNER TO FILL IN. Every value below is `null` on purpose: no price is published until the owner supplies it
 * (SEO-RULES.md section 3: never invent fares). A page shows the price table only for vehicles that have a number;
 * with all three `null`, the table is not rendered in production. In `next dev` the empty slots show "SAR ___"
 * so the placeholders are easy to spot while reviewing.
 *
 * How to fill in: replace `null` with the lowest one-way price in SAR, e.g. `sedan: 450`.
 * The same price is used in English and Arabic. Update `PRICES_UPDATED` when you change any number.
 */
export type PriceVehicle = "sedan" | "gmc" | "staria";
export type PriceRow = Record<PriceVehicle, number | null>;

/** ISO date the prices were last confirmed by the owner. Shown under the table. */
export const PRICES_UPDATED = "2026-12-19";

const empty = (): PriceRow => ({ sedan: null, gmc: null, staria: null });

export const PRICE_FROM: Record<string, PriceRow> = {
  "services/airport-transfers/al-ahsa-airport": empty(),
  "services/airport-transfers/alula-airport": empty(),
  "services/airport-transfers/dammam-airport": empty(),
  "services/airport-transfers/jeddah-airport": empty(),
  "services/airport-transfers/madinah-airport": empty(),
  "services/airport-transfers/qassim-airport": empty(),
  "services/airport-transfers/riyadh-airport": empty(),
  "services/airport-transfers/tabuk-airport": empty(),
  "services/airport-transfers/taif-airport": empty(),
  "services/airport-transfers/yanbu-airport": empty(),
  "services/cross-border-transfers/bahrain": empty(),
  "services/cross-border-transfers/kuwait": empty(),
  "services/cross-border-transfers/qatar": empty(),
  "services/cross-border-transfers/uae": empty(),
  "services/intercity-transfers/abha-to-jeddah": empty(),
  "services/intercity-transfers/jeddah-to-tabuk": empty(),
  "services/intercity-transfers/taif-to-abha": empty(),
  "services/intercity-transfers/abha-to-jazan": empty(),
  "services/intercity-transfers/madinah-to-hail": empty(),
  "services/intercity-transfers/riyadh-to-najran": empty(),
  "services/intercity-transfers/jeddah-to-al-baha": empty(),
  "services/intercity-transfers/al-baha-to-jeddah": empty(),
  "services/intercity-transfers/abha-to-riyadh": empty(),
  "services/intercity-transfers/al-khobar-to-riyadh": empty(),
  "services/intercity-transfers/alula-to-dammam": empty(),
  "services/intercity-transfers/alula-to-jeddah": empty(),
  "services/intercity-transfers/alula-to-madinah": empty(),
  "services/intercity-transfers/alula-to-riyadh": empty(),
  "services/intercity-transfers/dammam-to-al-ahsa": empty(),
  "services/intercity-transfers/dammam-to-bahrain": empty(),
  "services/intercity-transfers/dammam-to-doha": empty(),
  "services/intercity-transfers/al-ahsa-to-doha": empty(),
  "services/intercity-transfers/dammam-to-kuwait-city": empty(),
  "services/intercity-transfers/bahrain-to-dammam": empty(),
  "services/intercity-transfers/bahrain-to-riyadh": empty(),
  "services/intercity-transfers/doha-to-riyadh": empty(),
  "services/intercity-transfers/kuwait-to-dammam": empty(),
  "services/intercity-transfers/doha-to-dammam": empty(),
  "services/intercity-transfers/kuwait-to-riyadh": empty(),
  "services/intercity-transfers/dubai-to-riyadh": empty(),
  "services/intercity-transfers/dammam-to-dubai": empty(),
  "services/intercity-transfers/dammam-to-jeddah": empty(),
  "services/intercity-transfers/dammam-to-makkah": empty(),
  "services/intercity-transfers/makkah-to-dammam": empty(),
  "services/intercity-transfers/dammam-to-yanbu": empty(),
  "services/intercity-transfers/dammam-to-abha": empty(),
  "services/intercity-transfers/jeddah-to-al-ahsa": empty(),
  "services/intercity-transfers/dammam-to-madinah": empty(),
  "services/umrah-transport/madinah-airport-to-makkah": empty(),
  "services/intercity-transfers/madinah-to-taif": empty(),
  "services/intercity-transfers/makkah-to-yanbu": empty(),
  "services/intercity-transfers/hail-to-alula": empty(),
  "services/intercity-transfers/yanbu-to-alula": empty(),
  "services/intercity-transfers/dammam-to-jubail": empty(),
  "services/intercity-transfers/dammam-to-riyadh": { sedan: 650, gmc: 1000, staria: 900 },
  "services/intercity-transfers/jazan-to-jeddah": empty(),
  "services/intercity-transfers/jeddah-to-abha": empty(),
  "services/intercity-transfers/tabuk-to-alula": empty(),
  "services/intercity-transfers/madinah-to-yanbu": empty(),
  "services/intercity-transfers/madinah-to-tabuk": empty(),
  "services/intercity-transfers/jeddah-to-alula": empty(),
  "services/intercity-transfers/jeddah-to-dammam": empty(),
  "services/intercity-transfers/jeddah-to-jazan": empty(),
  "services/intercity-transfers/jeddah-to-madinah": empty(),
  "services/intercity-transfers/jeddah-to-makkah": empty(),
  "services/intercity-transfers/jeddah-to-riyadh": empty(),
  "services/intercity-transfers/jeddah-to-taif": empty(),
  "services/intercity-transfers/jeddah-to-yanbu": empty(),
  "services/intercity-transfers/madinah-to-alula": empty(),
  "services/intercity-transfers/madinah-to-jeddah": empty(),
  "services/intercity-transfers/madinah-to-makkah": empty(),
  "services/intercity-transfers/madinah-to-riyadh": empty(),
  "services/intercity-transfers/makkah-to-jeddah": empty(),
  "services/intercity-transfers/makkah-to-madinah": empty(),
  "services/intercity-transfers/makkah-to-riyadh": empty(),
  "services/intercity-transfers/makkah-to-taif": empty(),
  "services/intercity-transfers/riyadh-to-abha": empty(),
  "services/intercity-transfers/riyadh-to-abu-dhabi": empty(),
  "services/intercity-transfers/riyadh-to-al-ahsa": empty(),
  "services/intercity-transfers/riyadh-to-al-khobar": empty(),
  "services/intercity-transfers/riyadh-to-alula": empty(),
  "services/intercity-transfers/riyadh-to-buraydah": empty(),
  // Owner, 19 Dec 2026: Dammam route starting from sedan 650, GMC 1000, Staria 900 SAR (one way).
  "services/intercity-transfers/riyadh-to-dammam": { sedan: 650, gmc: 1000, staria: 900 },
  "services/intercity-transfers/riyadh-to-doha": empty(),
  "services/intercity-transfers/riyadh-to-dubai": empty(),
  "services/intercity-transfers/riyadh-to-hafar-al-batin": empty(),
  "services/intercity-transfers/riyadh-to-hail": empty(),
  "services/intercity-transfers/riyadh-to-jeddah": empty(),
  "services/intercity-transfers/riyadh-to-jubail": empty(),
  "services/intercity-transfers/riyadh-to-kuwait-city": empty(),
  "services/intercity-transfers/riyadh-to-madinah": empty(),
  "services/intercity-transfers/riyadh-to-makkah": empty(),
  "services/intercity-transfers/riyadh-to-manama": empty(),
  "services/intercity-transfers/riyadh-to-tabuk": empty(),
  "services/intercity-transfers/riyadh-to-taif": empty(),
  "services/intercity-transfers/riyadh-to-yanbu": empty(),
  "services/intercity-transfers/taif-to-jeddah": empty(),
  "services/intercity-transfers/taif-to-makkah": empty(),
  "services/intercity-transfers/yanbu-to-jeddah": empty(),
};

/** Price row for a page, or undefined when the page is not a priced route/airport page. */
export const priceFor = (path: string): PriceRow | undefined => PRICE_FROM[path];

/**
 * Route summary tables say "no fixed fare is published". On a page that now shows owner starting prices, that row
 * would contradict the price cards, so it is rewritten from the same figures. Runs after the registry is built.
 */
export function applyPriceRows(pages: { path: string; copy: Record<"en" | "ar", { table?: { rows: string[][] }; faqs: { q: string; a: string }[] }> }[]) {
  for (const page of pages) {
    const row = PRICE_FROM[page.path];
    if (!row || (row.sedan === null && row.gmc === null && row.staria === null)) continue;
    const parts = (l: "en" | "ar") => {
      const fmt = new Intl.NumberFormat(l === "ar" ? "ar-SA" : "en-US");
      const names = l === "ar" ? { sedan: "سيدان", gmc: "جمس يوكن", staria: "ستاريا" } : { sedan: "sedan", gmc: "GMC Yukon", staria: "Staria" };
      return (["sedan", "gmc", "staria"] as const).filter((v) => row[v] !== null).map((v) => `${names[v]} ${fmt.format(row[v] as number)}`).join(l === "ar" ? "، " : ", ");
    };
    for (const l of ["en", "ar"] as const) {
      const cell = page.copy[l].table?.rows.find((r) => r[0] === (l === "ar" ? "السعر" : "Price"));
      if (!cell) continue;
      cell[1] = l === "ar" ? `يبدأ من: ${parts("ar")} ريال لرحلة باتجاه واحد، ويُؤكَّد السعر النهائي على واتساب` : `From SAR: ${parts("en")}, one way; final price confirmed on WhatsApp`;
    }
    // The "how much does it cost" FAQ said no fare is published: it now gives the same starting prices.
    for (const l of ["en", "ar"] as const) {
      for (const f of page.copy[l].faqs) {
        if (l === "en" ? !/^How much (does|is) a private car/i.test(f.q) : !f.q.startsWith("كم سعر")) continue;
        f.a = l === "ar"
          ? `تبدأ الأسعار لرحلة باتجاه واحد وللسيارة كاملة لا للمقعد من: ${parts("ar")} ريال. ويتحدد السعر النهائي بحسب التاريخ وعنواني الاستلام والتوصيل وأي رحلة عودة أو انتظار، ويصلك على واتساب قبل أن تؤكد.`
          : `Starting prices, one way, for the whole car rather than per seat: ${parts("en")} SAR. The final price depends on the date, the exact addresses and any return or waiting time, and you see it on WhatsApp before you confirm.`;
      }
    }
  }
}
