import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Search Console read 14 Dec 2026 (28 days to 11 Dec, query report): these route pages collect "how far / how many
 * hours / by car" queries, but their titles did not show the distance, so the result had nothing to click for.
 * Titles (and two descriptions that lacked a figure) now lead with the distance that is ALREADY stated and sourced in
 * each page's body; no new figures are introduced here. Queries, impressions and positions per page:
 *  - riyadh-to-jeddah / jeddah-to-riyadh: السفر من الرياض إلى جدة بالسيارة 11 (29.3), riyadh to jeddah by car 8 (11.8),
 *    كم تبعد الرياض عن جده 8 (41.5), riyadh to jeddah by road 5 (9.6), من جدة إلى الرياض كم ساعة بالسياره 4 (14.0)
 *  - jeddah-to-dammam: من جدة إلى الدمام كم ساعة بالسياره 9 (31.3)
 *  - jeddah-to-al-baha: كم تبعد الباحة عن جدة 8 (30.9), كم ساعة من جدة للباحه بالسياره 6 (36.0)
 *  - jeddah-to-yanbu: كم ساعه من جده الى ينبع 7 (31.7), من جدة إلى ينبع كم ساعة 5 (40.2)
 *  - dammam-to-kuwait-city: dammam to kuwait time on car 7 (9.7), من الدمام إلى الكويت بالسيارة 7 (27.0)
 *  - riyadh-to-manama: السفر من الرياض إلى البحرين بالسيارة 7 (32.6), من الرياض إلى البحرين كم ساعة 4 (42.5)
 *  - tabuk-to-amman: من تبوك للاردن كم ساعة 8 (34.6), من تبوك الى الاردن 7 (36.7), من تبوك الى عمان 6 (41.8)
 */
const U = "2026-12-14";
const I = "services/intercity-transfers";

type Fields = { title: string; description?: string };
const patches: Record<string, Record<Locale, Fields>> = {
  [`${I}/riyadh-to-jeddah`]: {
    en: { title: "Riyadh to Jeddah by Car: 955 km with a Driver" },
    ar: { title: "من الرياض إلى جدة بالسيارة: 955 كم مع سائق" },
  },
  [`${I}/jeddah-to-riyadh`]: {
    en: { title: "Jeddah to Riyadh by Car: 950 km with a Driver" },
    ar: { title: "من جدة إلى الرياض كم ساعة؟ نحو 950 كم مع سائق" },
  },
  [`${I}/jeddah-to-dammam`]: {
    en: {
      title: "Jeddah to Dammam by Car: 1,360 km, 13 Hours",
      description: "Jeddah to Dammam is about 1,350 to 1,365 km by road, roughly 13 hours of driving. GMC, Staria or sedan with a driver, one way or return. Quote on WhatsApp.",
    },
    ar: {
      title: "من جدة إلى الدمام كم ساعة؟ نحو 13 ساعة بالسيارة",
      description: "المسافة من جدة إلى الدمام نحو 1350 إلى 1365 كم بالطريق، قرابة 13 ساعة قيادة. جمس أو ستاريا أو سيدان مع سائق، ذهابًا فقط أو ذهابًا وعودة. عرض السعر على واتساب.",
    },
  },
  [`${I}/jeddah-to-al-baha`]: {
    en: { title: "Jeddah to Al Baha by Car: 390 km with a Driver" },
    ar: { title: "كم تبعد الباحة عن جدة؟ نحو 390 كم بسيارة مع سائق" },
  },
  [`${I}/jeddah-to-yanbu`]: {
    en: {
      title: "Jeddah to Yanbu by Car: 324 km, About 3 Hours",
      description: "Jeddah Airport to Yanbu is about 324 km, just over 3 hours by Google Maps; Al Balad to Yanbu about 343 km. Private car with a driver, either direction. Quote on WhatsApp.",
    },
    ar: {
      title: "من جدة إلى ينبع كم ساعة؟ نحو 3 ساعات و324 كم",
      description: "من مطار جدة إلى ينبع نحو 324 كم وما يزيد قليلًا على 3 ساعات بحسب خرائط جوجل، ومن البلد نحو 343 كم. سيارة خاصة مع سائق بالاتجاهين. عرض السعر على واتساب.",
    },
  },
  [`${I}/dammam-to-kuwait-city`]: {
    en: { title: "Dammam to Kuwait by Car: 422 km, About 4 h 30" },
    ar: { title: "من الدمام إلى الكويت بالسيارة: 422 كم و4.5 ساعات" },
  },
  [`${I}/riyadh-to-manama`]: {
    en: { title: "Riyadh to Bahrain by Car: 469 km via Causeway" },
    ar: { title: "من الرياض إلى البحرين بالسيارة: 469 كم عبر الجسر" },
  },
  [`${I}/tabuk-to-amman`]: {
    en: { title: "Tabuk to Amman by Car: 450 km via Halat Ammar" },
    ar: { title: "من تبوك إلى الأردن (عمّان) كم ساعة؟ نحو 450 كم" },
  },
};

export function applyGsc20261214b(pages: ServicePage[]) {
  for (const [path, entry] of Object.entries(patches)) {
    const page = pages.find((p) => p.path === path);
    if (!page) throw new Error(`gsc-2026-12-14b: unknown page ${path}`);
    page.updated = U;
    for (const l of ["en", "ar"] as Locale[]) Object.assign(page.copy[l], entry[l]);
  }
}
