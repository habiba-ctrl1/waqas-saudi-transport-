import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Search Console read 17 Dec 2026 (3 months, 7 Nov to 15 Dec; 9,723 impressions, 103 clicks, CTR 1.1%).
 * These route pages show at positions 6 to 11 for "how far / how many hours" queries but get almost no clicks, and
 * their titles did not carry the figure or the searcher's own wording. Titles now lead with the distance ALREADY
 * stated in each page body; descriptions keep the figure and add the booking line. Pages changed on 14 Dec are left
 * alone so their change can be measured.
 *
 * Queries (impressions, position): كم تبعد العلا عن حائل 57 (7.1), 48 (8.9), كم تبعد حائل عن العلا 47 (10.4),
 * كم تبعد حايل عن العلا 39 (9.4); كم تبعد العلا عن الرياض 92 (14.5); كم تبعد العلا عن تبوك 73 (8.9);
 * كم تبعد العلا عن ينبع 13 (10.2), yanbu to alula distance 12 (6.3); madinah to hail distance 14 (11.1),
 * كم تبعد المدينه عن حايل 10 (10.4); كم ساعه من العلا للمدينه 14 (7.4); taif to abha distance by road 37 (8.1);
 * abha to jizan distance by road 11 (8.2); dammam to madinah distance by road 14 (9.5).
 * Page rows: ar hail-to-alula 462 impressions (8.0), ar yanbu-to-alula 221 (8.7), ar madinah-to-hail 186 (11.3),
 * ar riyadh-to-alula 102 (14.4), en taif-to-abha 74 (9.5), ar tabuk-to-aqaba 37 + 26 (10.0, 9.2).
 */
const U = "2026-12-17";
const I = "services/intercity-transfers";

type Fields = { title: string; description: string };
export const gsc20261217Patches: Record<string, Partial<Record<Locale, Fields>>> = {
  [`${I}/hail-to-alula`]: {
    en: {
      title: "Hail to AlUla Distance: 428 km, About 5 Hours",
      description: "AlUla is about 428 km from Hail on Route 70, around 5 hours 11 minutes before stops. Private car with a driver, the usual second day of Riyadh to AlUla. Quote on WhatsApp.",
    },
    ar: {
      title: "كم تبعد العلا عن حائل؟ 428 كم ونحو 5 ساعات",
      description: "تبعد العلا عن حائل نحو 428 كم على طريق 70، قرابة 5 ساعات و11 دقيقة قبل التوقفات. سيارة خاصة مع سائق، وهو اليوم الثاني المعتاد من الرياض إلى العلا. عرض السعر على واتساب.",
    },
  },
  [`${I}/yanbu-to-alula`]: {
    en: {
      title: "Yanbu to AlUla Distance: 359 km by Car",
      description: "AlUla is about 359 km from Yanbu on Route 328, around 4 hours 39 minutes before stops, from the Red Sea coast to the desert. Private car with a driver. Quote on WhatsApp.",
    },
    ar: {
      title: "كم تبعد العلا عن ينبع؟ 359 كم بالسيارة",
      description: "تبعد العلا عن ينبع نحو 359 كم على طريق 328، قرابة 4 ساعات و39 دقيقة قبل التوقفات، من ساحل البحر الأحمر إلى الصحراء. سيارة خاصة مع سائق، وعرض السعر على واتساب.",
    },
  },
  [`${I}/riyadh-to-alula`]: {
    en: {
      title: "Riyadh to AlUla by Car: 1,041 km, 11 h 14 min",
      description: "AlUla is about 1,041 km from Riyadh by road, 11 hours 14 minutes of driving. Private car with a driver in one long day, or split with a night in Hail. Quote on WhatsApp.",
    },
    ar: {
      title: "كم تبعد العلا عن الرياض؟ 1,041 كم بالسيارة",
      description: "تبعد العلا عن الرياض نحو 1,041 كم بالطريق، قرابة 11 ساعة و14 دقيقة قيادة. سيارة خاصة مع سائق في يوم طويل واحد أو مع مبيت في حائل. عرض السعر على واتساب.",
    },
  },
  [`${I}/tabuk-to-alula`]: {
    en: {
      title: "Tabuk to AlUla Distance: 298 km by Car",
      description: "AlUla is about 298 km from Tabuk on Route 375, around 3 hours 29 minutes, with Hegra and the Tayma road. Private car with a driver, either direction. Quote on WhatsApp.",
    },
    ar: {
      title: "كم تبعد العلا عن تبوك؟ 298 كم بالسيارة",
      description: "تبعد العلا عن تبوك نحو 298 كم عبر طريق 375، قرابة 3 ساعات و29 دقيقة، مع الحجر ومطار العلا وطريق تيماء. سيارة خاصة مع سائق بالاتجاهين، وعرض السعر على واتساب.",
    },
  },
  [`${I}/madinah-to-hail`]: {
    en: {
      title: "Madinah to Hail Distance: 427 km by Car",
      description: "Hail is about 427 km from Madinah, 4 hours 40 minutes before stops. Private SUV with a driver from your hotel or the airport, for Jubbah and family visits. Quote on WhatsApp.",
    },
    ar: {
      title: "كم تبعد حائل عن المدينة؟ 427 كم بالسيارة",
      description: "تبعد حائل عن المدينة المنورة نحو 427 كم، قرابة 4 ساعات و40 دقيقة قبل التوقفات. سيارة دفع رباعي خاصة مع سائق من فندقك أو المطار، لجبّة وزيارة الأهل. عرض السعر على واتساب.",
    },
  },
  [`${I}/alula-to-madinah`]: {
    en: {
      title: "AlUla to Madinah by Car: 337 km, Under 4 Hours",
      description: "AlUla to Madinah is about 337 km, under four hours by car. Private car with a driver from your AlUla resort or AlUla airport to your Madinah hotel, for your party only.",
    },
    ar: {
      title: "من العلا إلى المدينة كم ساعة؟ 337 كم بالسيارة",
      description: "من العلا إلى المدينة المنورة نحو 337 كم في أقل من أربع ساعات بالسيارة. سيارة خاصة مع سائق من منتجعك أو مطار العلا إلى فندقك في المدينة، لك ولمرافقيك فقط.",
    },
  },
  [`${I}/taif-to-abha`]: {
    en: {
      title: "Taif to Abha by Road: 547 km, 6 h 20 min",
      description: "Taif to Abha by road is about 547 km through the Sarawat mountains, 6 hours 20 minutes before stops, with a break in Al Baha. Private SUV with a driver. Quote on WhatsApp.",
    },
  },
  [`${I}/abha-to-jazan`]: {
    en: {
      title: "Abha to Jazan by Road: 200 km, 2 h 25 min",
      description: "Abha to Jazan (Jizan) by road is about 200 km, 2 hours 25 minutes from the Asir highlands down to the coast. Private car with a driver, Farasan ferry tips. Quote on WhatsApp.",
    },
  },
  [`${I}/dammam-to-madinah`]: {
    en: {
      title: "Dammam to Madinah by Road: 1,227 km, 12 Hours",
      description: "Dammam or Al Khobar to Madinah by road is about 1,227 km via Al Qassim, around 12 hours before stops. Private car with a driver: GMC, Suburban or Staria. Quote on WhatsApp.",
    },
  },
  [`${I}/tabuk-to-aqaba`]: {
    en: {
      title: "Tabuk to Aqaba by Car: 280 km to Al-Durra",
      description: "Tabuk to Aqaba by car: about 280 km to the Al-Durra coast crossing, then about 30 km to Aqaba, plus border time. Private car with a driver, both ways. Request a quote.",
    },
    ar: {
      title: "من تبوك إلى العقبة: 280 كم حتى منفذ الدرة",
      description: "من تبوك إلى العقبة بالسيارة: نحو 280 كم حتى منفذ الدرة الساحلي ثم نحو 30 كم إلى العقبة، إضافة إلى وقت المنفذ. سيارة خاصة بسائق بالاتجاهين. اطلب عرض سعر.",
    },
  },
};

export function applyGsc20261217(pages: ServicePage[]) {
  for (const [path, entry] of Object.entries(gsc20261217Patches)) {
    const page = pages.find((p) => p.path === path);
    if (!page) throw new Error(`gsc-2026-12-17: unknown page ${path}`);
    page.updated = U;
    for (const l of ["en", "ar"] as Locale[]) {
      const fields = entry[l];
      if (fields) Object.assign(page.copy[l], fields);
    }
  }
}
