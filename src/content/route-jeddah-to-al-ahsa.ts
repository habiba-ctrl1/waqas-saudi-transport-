import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Jeddah to Al Ahsa, added 14 Dec 2026. Evidence: Search Console 28 days to 11 Dec, "كم ساعة من جدة إلى الأحساء بالسياره"
 * 3 impressions at position 18.7, with no page in either direction (Jeddah to Dammam stops short of Al Ahsa, which is
 * its own governorate and the largest oasis in the Kingdom).
 *
 * Distance: distancecalculator.himmera.com, Jeddah to Al Hofuf 1,273 km / 11 h 47, reverse 1,272 km (read 14 Dec 2026).
 * Consistent with our own pages: Jeddah to Riyadh about 950 km + Riyadh to Hofuf about 325 km = about 1,275 km.
 * Published as "about 1,270 km, roughly 12 hours". No prices.
 */
const U = "2026-12-14";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const JEDDAH_AL_AHSA = `${I}/jeddah-to-al-ahsa`;

export const jeddahToAlAhsa: ServicePage = {
  path: JEDDAH_AL_AHSA,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${I}/jeddah-to-riyadh`, `${I}/riyadh-to-al-ahsa`, `${I}/jeddah-to-dammam`, `${I}/al-ahsa-to-doha`, `${C}/al-ahsa`, `${C}/jeddah`, `${S}/airport-transfers/jeddah-airport`, `${S}/airport-transfers/al-ahsa-airport`, GMC, SUBURBAN, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Jeddah to Al Ahsa",
      title: "Jeddah to Al Ahsa by Car: About 1,270 km",
      description: "Jeddah to Al Ahsa (Hofuf) is about 1,270 km by road via Riyadh, roughly 12 hours of driving. Private car with a driver, door to door, either direction. Quote on WhatsApp.",
      h1: "Jeddah to Al Ahsa by private car, across the Kingdom to the oasis",
      eyebrow: "Intercity · Jeddah → Al Ahsa",
      answer: "Jeddah to Al Ahsa is about 1,270 km by road via Riyadh, roughly 12 hours of driving before stops (public route planners, December 2026: 1,273 km Jeddah to Hofuf). A private car takes you from a Jeddah address or King Abdulaziz Airport to Hofuf, Al Mubarraz or anywhere in Al Ahsa, in one long day or with a night in Riyadh. The quotation is per vehicle.",
      summary: "The road from Jeddah to Al Ahsa, about 1,270 km via Riyadh, by private car with a driver.",
      sections: [
        {
          h: "Who makes this trip",
          p: [
            "Families from Al Ahsa who have been in Jeddah or Makkah, people moving between the two coasts for work, and travellers who land at Jeddah and have relatives in Hofuf or Al Mubarraz. Flights link Jeddah and Al Ahsa too; the car makes sense for a family, for a lot of luggage, or when you want to stop in Riyadh on the way.",
          ],
        },
        {
          h: "The road: Riyadh, then south-east to the oasis",
          p: [
            "From Jeddah the road runs east to Riyadh, about 950 km, the same line as [Jeddah to Riyadh](services/intercity-transfers/jeddah-to-riyadh). From Riyadh it continues about 325 km to Hofuf, as on [Riyadh to Al Ahsa](services/intercity-transfers/riyadh-to-al-ahsa). Together that is about 1,270 km. The driver confirms the line on the day based on traffic and road works.",
          ],
        },
        {
          h: "One long day or a night in Riyadh",
          p: [
            "Around 12 hours of driving becomes 14 hours or more with prayers and meals. Families often stop for a night in Riyadh and arrive in Al Ahsa the next morning; the same car and driver wait for you. Others leave Jeddah early and arrive the same evening. Say which you prefer; for a single long day the quotation states how the driver's rest is handled.",
          ],
        },
        {
          h: "Which vehicle",
          p: [
            "Families usually choose a [GMC Yukon](fleet/gmc-yukon-with-driver) or [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver), which carry the most luggage; a [Hyundai Staria](fleet/hyundai-staria-with-driver) keeps a larger group in one vehicle. The quotation confirms the vehicle available for your date.",
          ],
        },
        {
          h: "Arriving in Al Ahsa, or going further",
          p: [
            "Give the exact drop-off: a home in Hofuf or Al Mubarraz, a hotel, or [Al Ahsa airport](services/airport-transfers/al-ahsa-airport). For local trips once you are there, see [Al Ahsa city transport](services/city-transport/al-ahsa). Al Ahsa is also the shortest Saudi start for Qatar: see [Al Ahsa to Doha](services/intercity-transfers/al-ahsa-to-doha). If your destination is Dammam or Al Khobar instead, see [Jeddah to Dammam](services/intercity-transfers/jeddah-to-dammam).",
          ],
        },
      ],
      table: {
        h: "Jeddah to Al Ahsa: distance and time by road",
        head: ["Leg", "Road distance and time"],
        rows: [
          ["Jeddah to Al Ahsa (Hofuf), whole trip", "About 1,270 km, roughly 12 hours of driving before stops"],
          ["Jeddah to Riyadh", "About 950 km"],
          ["Riyadh to Hofuf", "About 325 km"],
          ["Source", "distancecalculator.himmera.com 1,273 km / 11 h 47, read 14 Dec 2026; legs from our route pages"],
        ],
      },
      checklist: {
        h: "Include this in your Jeddah to Al Ahsa enquiry",
        items: [
          "Pickup address in Jeddah, or your flight number at King Abdulaziz Airport",
          "Drop-off in Hofuf, Al Mubarraz or elsewhere in Al Ahsa",
          "One long day, or a night in Riyadh",
          "Adults, children and anyone who needs extra help",
          "Number of suitcases and boxes",
          "Whether you also need the return trip",
        ],
      },
      faqs: [
        { q: "How far is Al Ahsa from Jeddah by road?", a: "About 1,270 km via Riyadh, roughly 12 hours of driving before stops." },
        { q: "Can we stop for the night in Riyadh?", a: "Yes. Ask for it in the enquiry; the same car and driver continue with you the next morning." },
        { q: "Can you pick us up at Jeddah airport?", a: "Yes. Send your flight number and the driver tracks the arrival." },
        { q: "Do you drive Al Ahsa to Jeddah as well?", a: "Yes. Send the direction and date you need; both directions are quoted per vehicle." },
      ],
    },
    ar: {
      nav: "جدة إلى الأحساء",
      title: "من جدة إلى الأحساء كم ساعة؟ نحو 1270 كم",
      description: "المسافة من جدة إلى الأحساء (الهفوف) نحو 1270 كم بالطريق عبر الرياض، قرابة 12 ساعة قيادة. سيارة خاصة مع سائق من الباب إلى الباب بالاتجاهين. عرض السعر على واتساب.",
      h1: "من جدة إلى الأحساء بسيارة خاصة، عبر المملكة إلى الواحة",
      eyebrow: "بين المدن · جدة ← الأحساء",
      answer: "المسافة من جدة إلى الأحساء نحو 1270 كم بالطريق عبر الرياض، أي قرابة 12 ساعة قيادة قبل التوقفات (مواقع تخطيط الطرق، ديسمبر 2026: 1273 كم من جدة إلى الهفوف). والسيارة الخاصة تنقلك من عنوانك في جدة أو مطار الملك عبدالعزيز إلى الهفوف أو المبرز أو أي مكان في الأحساء، في يوم طويل واحد أو مع مبيت في الرياض. ويكون عرض السعر للمركبة.",
      summary: "الطريق من جدة إلى الأحساء، نحو 1270 كم عبر الرياض، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "من يسافر هذا الطريق",
          p: [
            "عائلات من الأحساء كانت في جدة أو مكة، ومن ينتقلون بين الساحلين للعمل، ومن يصلون إلى مطار جدة ولهم أقارب في الهفوف أو المبرز. وتوجد رحلات طيران بين جدة والأحساء أيضًا، أما السيارة فتناسب العائلة، والأمتعة الكثيرة، ومن يريد التوقف في الرياض في الطريق.",
          ],
        },
        {
          h: "الطريق: الرياض ثم جنوب شرق إلى الواحة",
          p: [
            "يتجه الطريق من جدة شرقًا إلى الرياض، نحو 950 كم، وهو الطريق نفسه في صفحة [من جدة إلى الرياض](services/intercity-transfers/jeddah-to-riyadh). ثم يكمل من الرياض نحو 325 كم إلى الهفوف كما في صفحة [من الرياض إلى الأحساء](services/intercity-transfers/riyadh-to-al-ahsa). والمجموع نحو 1270 كم. ويؤكد السائق المسار في يومه بحسب الحركة وأعمال الطرق.",
          ],
        },
        {
          h: "يوم طويل واحد أم مبيت في الرياض",
          p: [
            "قرابة 12 ساعة قيادة تصبح 14 ساعة أو أكثر مع الصلوات والوجبات. لذلك تبيت عائلات كثيرة ليلة في الرياض وتصل الأحساء صباح اليوم التالي، والسيارة والسائق نفساهما بانتظاركم. ويخرج آخرون من جدة مبكرًا ويصلون مساء اليوم نفسه. اذكر ما تفضّله، وفي اليوم الطويل الواحد يوضح عرض السعر كيف تُرتَّب راحة السائق.",
          ],
        },
        {
          h: "أي مركبة",
          p: [
            "تختار العائلات عادة [جمس يوكن](fleet/gmc-yukon-with-driver) أو [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) لأنهما تحملان أكبر قدر من الأمتعة، وتبقي [هيونداي ستاريا](fleet/hyundai-staria-with-driver) المجموعة الأكبر في مركبة واحدة. وتُؤكَّد المركبة المتاحة لتاريخك في عرض السعر.",
          ],
        },
        {
          h: "الوصول إلى الأحساء أو ما بعدها",
          p: [
            "حدّد نقطة الوصول بدقة: بيت في الهفوف أو المبرز، أو فندق، أو [مطار الأحساء](services/airport-transfers/al-ahsa-airport). وللتنقل هناك راجع [التنقل في الأحساء](services/city-transport/al-ahsa). والأحساء أقرب نقطة سعودية إلى قطر، فراجع [من الأحساء إلى الدوحة](services/intercity-transfers/al-ahsa-to-doha). وإن كانت وجهتك الدمام أو الخبر فراجع [من جدة إلى الدمام](services/intercity-transfers/jeddah-to-dammam).",
          ],
        },
      ],
      table: {
        h: "من جدة إلى الأحساء: المسافة والزمن بالطريق",
        head: ["المرحلة", "المسافة والزمن بالطريق"],
        rows: [
          ["من جدة إلى الأحساء (الهفوف)، الرحلة كاملة", "نحو 1270 كم، قرابة 12 ساعة قيادة قبل التوقفات"],
          ["من جدة إلى الرياض", "نحو 950 كم"],
          ["من الرياض إلى الهفوف", "نحو 325 كم"],
          ["المصدر", "distancecalculator.himmera.com: ‏1273 كم و11 ساعة و47 دقيقة، قراءة 14 ديسمبر 2026، والمراحل من صفحات الطرق لدينا"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب جدة إلى الأحساء",
        items: [
          "عنوان الاستلام في جدة، أو رقم رحلتك في مطار الملك عبدالعزيز",
          "نقطة الوصول في الهفوف أو المبرز أو غيرهما في الأحساء",
          "يوم طويل واحد أم مبيت في الرياض",
          "البالغون والأطفال ومن يحتاج مساعدة إضافية",
          "عدد الحقائب والكراتين",
          "هل تحتاج رحلة العودة أيضًا",
        ],
      },
      faqs: [
        { q: "كم تبعد الأحساء عن جدة بالسيارة؟", a: "نحو 1270 كم عبر الرياض، أي قرابة 12 ساعة قيادة قبل التوقفات." },
        { q: "هل يمكننا المبيت ليلة في الرياض؟", a: "نعم. اطلب ذلك في طلبك، وتكمل معكم السيارة والسائق نفساهما صباح اليوم التالي." },
        { q: "هل تستقبلوننا في مطار جدة؟", a: "نعم. أرسل رقم رحلتك ويتابع السائق موعد الوصول." },
        { q: "هل توصلون من الأحساء إلى جدة أيضًا؟", a: "نعم. أرسل الاتجاه والتاريخ، والاتجاهان يُسعَّران للمركبة." },
      ],
    },
  },
};

const links: { path: string; section: number; text: Record<Locale, string> }[] = [
  {
    path: `${I}/jeddah-to-dammam`,
    section: 0,
    text: {
      en: "Going to Hofuf or Al Mubarraz instead? See [Jeddah to Al Ahsa](services/intercity-transfers/jeddah-to-al-ahsa).",
      ar: "وإن كانت وجهتك الهفوف أو المبرز فراجع [من جدة إلى الأحساء](services/intercity-transfers/jeddah-to-al-ahsa).",
    },
  },
  {
    path: `${I}/riyadh-to-al-ahsa`,
    section: 0,
    text: {
      en: "Coming from the west coast? See [Jeddah to Al Ahsa](services/intercity-transfers/jeddah-to-al-ahsa).",
      ar: "قادم من الساحل الغربي؟ راجع [من جدة إلى الأحساء](services/intercity-transfers/jeddah-to-al-ahsa).",
    },
  },
  {
    path: `${S}/city-transport/al-ahsa`,
    section: 0,
    text: {
      en: "Families coming from Jeddah can book the whole road: [Jeddah to Al Ahsa by private car](services/intercity-transfers/jeddah-to-al-ahsa).",
      ar: "ويمكن للقادمين من جدة حجز الطريق كاملًا: [من جدة إلى الأحساء بسيارة خاصة](services/intercity-transfers/jeddah-to-al-ahsa).",
    },
  },
];

export function applyJeddahToAlAhsa(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`jeddah-to-al-ahsa: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`jeddah-to-al-ahsa: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!p.related.includes(JEDDAH_AL_AHSA)) p.related.push(JEDDAH_AL_AHSA);
  }
}
