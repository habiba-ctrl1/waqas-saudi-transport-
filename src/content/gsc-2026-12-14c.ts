import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

type Faq = { q: string; a: string };

/**
 * Search Console query read 14 Dec 2026 (28 days to 11 Dec), pass 3. These route pages get "how far / how many hours /
 * by car" queries; titles now lead with the figure ALREADY stated and sourced in each page body:
 *  riyadh-to-madinah 826 km (routing data) · madinah-to-riyadh 823 km, 7 h 50 (Google Maps) · jeddah-to-taif and
 *  taif-to-jeddah 171 km, about 2 h · al-ahsa-to-doha 262 km (Google Maps) · riyadh-to-dammam 410 km, 3 h 55 ·
 *  riyadh-to-makkah 871 km, 9 h 03 · makkah-to-taif 89 km · riyadh-to-hail 624 km (Google Maps) · riyadh-to-abha
 *  880–950 km (public sources) · jeddah-to-abha 620–700 km (public sources).
 * Queries: كم ساعه بين الرياض والمدينه 5, من المدينة إلى الرياض كم ساعة بالسياره 4, من جده الى الطائف 4, jeddah to taif 4,
 * كم تبعد قطر عن الاحساء 4 (pos 9.8), الاحساء الى قطر 4, كم ساعه من الرياض الى الشرقيه 3, الرياض الدمام 4,
 * كم ساعه من الرياض الى مكه بسياره 2, من مكة الى الطائف 3, كم تبعد حائل عن الرياض بالسياره 2, الرياض أبها 8 (pos 26),
 * مدة الرحلة من الرياض الى ابها 3, المسافة بين جدة وابها 2.
 *
 * riyadh-to-al-ahsa had no distance at all ("من الرياض إلى الأحساء بالسياره" 3, pos 22). Added: about 325 km, about
 * 3 to 3.5 hours. Sources read 14 Dec 2026: distancecalculator.himmera.com 323 km / 2 h 56; daytrip.com 328 km / 3 h 30;
 * straight line about 298 km.
 */
const U = "2026-12-14";
const I = "services/intercity-transfers";

type Fields = { title: string; description?: string; addFaqs?: Faq[] };
const patches: Record<string, Record<Locale, Fields>> = {
  [`${I}/riyadh-to-madinah`]: {
    en: { title: "Riyadh to Madinah by Car: 826 km with a Driver" },
    ar: { title: "من الرياض إلى المدينة كم ساعة؟ نحو 826 كم" },
  },
  [`${I}/madinah-to-riyadh`]: {
    en: { title: "Madinah to Riyadh by Car: 823 km, About 8 Hours" },
    ar: { title: "من المدينة إلى الرياض كم ساعة؟ نحو 8 ساعات" },
  },
  [`${I}/jeddah-to-taif`]: {
    en: { title: "Jeddah to Taif by Car: 171 km, About 2 Hours" },
    ar: { title: "من جدة إلى الطائف: 171 كم ونحو ساعتين بالسيارة" },
  },
  [`${I}/taif-to-jeddah`]: {
    en: { title: "Taif to Jeddah by Car: 171 km, About 2 Hours" },
    ar: { title: "من الطائف إلى جدة ومطارها: 171 كم ونحو ساعتين" },
  },
  [`${I}/al-ahsa-to-doha`]: {
    en: { title: "Al Ahsa to Doha by Car: 262 km via Salwa" },
    ar: { title: "كم تبعد قطر عن الأحساء؟ الدوحة 262 كم بالسيارة" },
  },
  [`${I}/riyadh-to-dammam`]: {
    en: { title: "Riyadh to Dammam by Car: 410 km, About 4 Hours" },
    ar: { title: "من الرياض إلى الدمام كم ساعة؟ نحو 4 ساعات" },
  },
  [`${I}/riyadh-to-makkah`]: {
    en: { title: "Riyadh to Makkah by Car: 871 km for Umrah" },
    ar: { title: "من الرياض إلى مكة كم ساعة؟ نحو 9 ساعات بالسيارة" },
  },
  [`${I}/makkah-to-taif`]: {
    en: { title: "Makkah to Taif by Car: 89 km Mountain Road" },
    ar: { title: "من مكة إلى الطائف: 89 كم بسيارة مع سائق" },
  },
  [`${I}/riyadh-to-hail`]: {
    en: { title: "Riyadh to Hail by Car: 624 km with a Driver" },
    ar: { title: "كم تبعد حائل عن الرياض؟ 624 كم بسيارة مع سائق" },
  },
  [`${I}/riyadh-to-abha`]: {
    en: { title: "Riyadh to Abha by Car: 880 to 950 km, Driver" },
    ar: { title: "من الرياض إلى أبها بالسيارة: 880 إلى 950 كم" },
  },
  [`${I}/jeddah-to-abha`]: {
    en: { title: "Jeddah to Abha by Car: 620 to 700 km, Driver" },
    ar: { title: "المسافة بين جدة وأبها: 620 إلى 700 كم بالسيارة" },
  },
  [`${I}/riyadh-to-al-ahsa`]: {
    en: {
      title: "Riyadh to Al Ahsa by Car: About 325 km",
      description: "Riyadh to Al Ahsa (Hofuf) is about 325 km by road, around 3 to 3.5 hours of driving. Private car with a driver, either direction, door to door. Quote on WhatsApp.",
      addFaqs: [
        { q: "How far is Al Ahsa from Riyadh by car?", a: "About 325 km from Riyadh to Hofuf by road, around 3 to 3.5 hours of driving before stops (public route planners, December 2026). The exact figure depends on your two addresses." },
      ],
    },
    ar: {
      title: "من الرياض إلى الأحساء بالسيارة: نحو 325 كم",
      description: "المسافة من الرياض إلى الأحساء (الهفوف) نحو 325 كم بالطريق، قرابة 3 إلى 3 ساعات ونصف قيادة. سيارة خاصة مع سائق بالاتجاهين من الباب إلى الباب. عرض السعر على واتساب.",
      addFaqs: [
        { q: "كم تبعد الأحساء عن الرياض بالسيارة؟", a: "نحو 325 كم من الرياض إلى الهفوف بالطريق، أي قرابة 3 إلى 3 ساعات ونصف قيادة قبل التوقفات (مواقع تخطيط الطرق، ديسمبر 2026). ويتغير الرقم بحسب عنواني الانطلاق والوصول." },
      ],
    },
  },
};

export function applyGsc20261214c(pages: ServicePage[]) {
  for (const [path, entry] of Object.entries(patches)) {
    const page = pages.find((p) => p.path === path);
    if (!page) throw new Error(`gsc-2026-12-14c: unknown page ${path}`);
    page.updated = U;
    for (const l of ["en", "ar"] as Locale[]) {
      const { addFaqs = [], ...fields } = entry[l];
      Object.assign(page.copy[l], fields);
      page.copy[l].faqs = [...page.copy[l].faqs, ...addFaqs];
    }
  }
}
