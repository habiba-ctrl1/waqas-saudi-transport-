import type { Locale } from "@/i18n/routing";
import type { Copy, ServicePage } from "./types";

/**
 * Search Console pass, 14 Dec 2026 (GSC 28 days to 11 Dec: 78 clicks, 6.3K impressions; see reports/GSC-DIAGNOSIS.md).
 *
 * Three route pages earn impressions for "how far / how many hours / by road" queries but their titles and snippets
 * did not answer the question, so they sat behind pages that do (avg position 8 for the AlUla pages that state the
 * distance, 13-43 for these):
 *
 *  - riyadh-to-hafar-al-batin: "كم المسافة من الرياض الى حفر الباطن" (9 impr, pos 33), "كم ساعة من الرياض الى حفر
 *    الباطن بالسيارة" (6, pos 30), "من الحفر الى الرياض" (3, pos 38). AR page 83 impr at pos 31. The page said it does
 *    not publish a distance. Figure now published: about 500 km, around 6 hours of driving (Rome2Rio road route 507.7 km /
 *    6 h 08; Arabic distance sites about 497 km; Wikipedia gives 430 km straight-line, which is NOT used). Checked 14 Dec 2026.
 *  - riyadh-to-tabuk: "من تبوك إلى الرياض كم ساعة بالسياره" (4, pos 38), AR page pos 42.5. The body already states
 *    1,273 km / 13 h 33 (Google Maps, enrich-batch5.ts); only the title and snippet change.
 *  - riyadh-to-amman: "riyadh to amman by road" (5, pos 6.6), "riyadh to jordan by road" (9, pos 13), "riyadh to amman
 *    by car" (4, pos 7.8): EN page 40 impr at pos 8.2 with 0 clicks. The body already states 1,440 km / about 14 h 30;
 *    only the title and snippet change.
 *
 * One page serves both directions on each pair (the pages already cover the return leg), so no reverse page is added.
 */
const U = "2026-12-14";
const I = "services/intercity-transfers";

type Patch = Partial<Pick<Copy, "title" | "description" | "answer">> & {
  /** Exact substring replacements in sections and FAQ answers. Every one must match. */
  replace?: [string, string][];
  addFaqs?: Copy["faqs"];
};

const patches: Record<string, Record<Locale, Patch>> = {
  [`${I}/riyadh-to-hafar-al-batin`]: {
    en: {
      title: "Riyadh to Hafar Al Batin by Car: About 500 km",
      description: "Riyadh to Hafar Al Batin is about 500 km by road, around 6 hours of driving. Private car with a driver, either direction, or on to Kuwait. Quote on WhatsApp.",
      answer: "Riyadh to Hafar Al Batin is about 500 km by road, around 6 hours of driving before stops. A private transfer is a pre-booked car with a driver for that journey, in either direction, to Hafar Al Batin near the Kuwait border. It is used for business, family visits and onward travel. RideSaudi quotes each journey individually and confirms availability first.",
      replace: [
        ["We do not publish a distance or driving time on this page because none has been verified for it; the quotation gives the planned schedule. Treat it as a full day of travel with at least one rest stop.", "Public route planners put the road at about 500 km and around 6 hours of driving, north through open desert. With a rest stop, plan most of a day; the quotation gives the exact schedule."],
        ["It is a long drive. The planned schedule comes in your quotation, not on this page.", "Around 6 hours of driving for about 500 km, before rest stops. Your quotation gives the planned schedule."],
      ],
      addFaqs: [{ q: "How far is Hafar Al Batin from Riyadh?", a: "About 500 km by road. The straight-line distance is shorter, about 430 km, which is why some sites quote a lower figure." }],
    },
    ar: {
      title: "من الرياض إلى حفر الباطن كم ساعة؟ نحو 500 كم",
      description: "المسافة من الرياض إلى حفر الباطن نحو 500 كم بالطريق، قرابة 6 ساعات قيادة. سيارة خاصة مع سائق بالاتجاهين أو حتى الكويت. عرض السعر على واتساب.",
      answer: "المسافة من الرياض إلى حفر الباطن نحو 500 كم بالطريق، أي قرابة 6 ساعات قيادة قبل التوقفات. والتوصيل الخاص هو سيارة بسائق وبحجز مسبق لهذه الرحلة بالاتجاهين، إلى حفر الباطن قرب حدود الكويت. ويُستخدم للأعمال وزيارة الأهل والسفر المتصل. تُسعِّر RideSaudi كل رحلة على حدة وتؤكد الإتاحة أولًا.",
      replace: [
        ["ولا ننشر في هذه الصفحة مسافة أو زمن قيادة لأننا لم نتحقق منهما لها؛ فعرض السعر يعطي الجدول المخطط. تعامل معها على أنها يوم سفر كامل بمحطة راحة واحدة على الأقل.", "وتقدّر مخططات الطرق العامة المسافة بنحو 500 كم وقرابة 6 ساعات قيادة، شمالًا عبر صحراء مفتوحة. ومع محطة راحة خطط لمعظم اليوم؛ ويعطيك عرض السعر الجدول الدقيق."],
        ["إنها قيادة طويلة. ويأتي الجدول المخطط في عرض السعر لا في هذه الصفحة.", "قرابة 6 ساعات قيادة لمسافة نحو 500 كم، دون احتساب محطات الراحة. ويعطيك عرض السعر الجدول المخطط."],
      ],
      addFaqs: [{ q: "كم تبعد حفر الباطن عن الرياض؟", a: "نحو 500 كم بالطريق. أما المسافة المستقيمة فأقصر، نحو 430 كم، ولذلك تذكر بعض المواقع رقمًا أقل." }],
    },
  },
  [`${I}/riyadh-to-tabuk`]: {
    en: {
      title: "Riyadh to Tabuk by Car: 1,273 km with a Driver",
      description: "Riyadh to Tabuk is about 1,273 km by road, some 13 hours 30 of driving, usually split over two days. Private car with a driver, either direction. Quote on WhatsApp.",
    },
    ar: {
      title: "من الرياض إلى تبوك كم ساعة؟ 1273 كم مع سائق",
      description: "المسافة من الرياض إلى تبوك نحو 1273 كم بالطريق، قرابة 13 ساعة ونصف قيادة، وتُقسَّم غالبًا على يومين. سيارة خاصة مع سائق بالاتجاهين. عرض السعر على واتساب.",
    },
  },
  [`${I}/riyadh-to-amman`]: {
    en: {
      title: "Riyadh to Amman by Road: 1,440 km Private Car",
      description: "Riyadh to Amman by road is about 1,440 km, some 14 hours 30 of driving via the Al-Haditha crossing, before border time. Private car with a driver. Quote on WhatsApp.",
    },
    ar: {
      title: "من الرياض إلى عمّان بالسيارة: 1440 كم مع سائق",
      description: "المسافة من الرياض إلى عمّان بالسيارة نحو 1440 كم، قرابة 14 ساعة ونصف قيادة عبر منفذ الحديثة قبل وقت الحدود. سيارة خاصة مع سائق. عرض السعر على واتساب.",
    },
  },
};

export function applyGsc20261214(pages: ServicePage[]) {
  for (const [path, entry] of Object.entries(patches)) {
    const page = pages.find((p) => p.path === path);
    if (!page) throw new Error(`gsc-2026-12-14: unknown page ${path}`);
    page.updated = U;
    for (const l of ["en", "ar"] as Locale[]) {
      const { replace = [], addFaqs = [], ...fields } = entry[l];
      const c = page.copy[l];
      Object.assign(c, fields);
      for (const [from, to] of replace) {
        let hit = false;
        const sub = (s: string) => (s.includes(from) ? ((hit = true), s.replace(from, to)) : s);
        c.sections = c.sections.map((s) => ({ ...s, p: s.p.map(sub) }));
        c.faqs = c.faqs.map((f) => ({ ...f, a: sub(f.a) }));
        if (!hit) throw new Error(`gsc-2026-12-14: text not found on ${path}/${l}: ${from}`);
      }
      c.faqs = [...c.faqs, ...addFaqs];
    }
  }
}
