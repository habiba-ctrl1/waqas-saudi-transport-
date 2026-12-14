import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";
import { CARS, SATHA, heavyPage } from "./heavy/shared";

/**
 * Pass 4, 14 Dec 2026. Search Console query report, 28 days to 11 Dec.
 *
 * 1. Car transport Riyadh to Jeddah (new page). "سطحة من الرياض الى جدة" 20 impressions at position 44, the largest
 *    query with no matching page; related: "نقل سيارات من الرياض إلى مكة" 3, "سطحة بين المدن" 2, "سطحه الرياض" 3.
 *    The service and this corridor are already offered on car-transport-between-cities ("Riyadh to Jeddah and Jeddah to
 *    Riyadh ... the corridors with the most demand") and satha-car-recovery/riyadh. This page adds route detail only:
 *    no prices, no transit times, no new capability. Distances are the car road figures already on the site
 *    (heavy/city-distances.ts: Riyadh–Jeddah ~955 km, Riyadh–Makkah ~871 km).
 *
 * 2. Distance-first titles on three passenger routes, using the figures already in each body:
 *    jeddah-to-makkah 88 km / about 1 h ("jeddah to mecca" 8, "jeddah to makkah" 5, "من جده الى مكه" 2);
 *    jeddah-to-madinah 404 km / about 4 h 07 ("كم ساعه من جده الى المدينه" 2, "جدة الى المدينة" 2);
 *    dammam-to-doha 3.5 to 5 hours before border time ("كم ساعة من الدمام إلى قطر بالسياره" 6, position 26).
 */
const U = "2026-12-14";
const I = "services/intercity-transfers";

export const CARS_RIYADH_JEDDAH = `${CARS}/riyadh-to-jeddah`;

const carsRiyadhJeddah: ServicePage = {
  ...heavyPage(
    CARS_RIYADH_JEDDAH,
    CARS,
    "car_transport",
    [CARS, `${SATHA}/riyadh`, `${SATHA}/jeddah`, SATHA, `${I}/riyadh-to-jeddah`],
    {
      nav: "Car Transport Riyadh to Jeddah",
      title: "Car Transport Riyadh to Jeddah by Satha: 955 km",
      description: "Ship your car from Riyadh to Jeddah, or Jeddah to Riyadh, on a satha or car carrier: about 955 km you do not have to drive. Running or not. Quote on WhatsApp.",
      h1: "Car transport from Riyadh to Jeddah by satha or car carrier",
      eyebrow: "Car transport · Riyadh ↔ Jeddah",
      answer: "Car transport from Riyadh to Jeddah moves your car about 955 km across the Kingdom on a satha or a multi-car carrier, so you can fly or travel separately and the car arrives without the kilometres. It works for running and non-running cars and in both directions, Jeddah to Riyadh included. RideSaudi quotes per car, with the pickup window and expected delivery window for your date.",
      summary: "Shipping a car between Riyadh and Jeddah, about 955 km, on a satha or car carrier, in either direction.",
      sections: [
        {
          h: "Why people ship a car on this road",
          p: [
            "Riyadh to Jeddah is the longest of the busy domestic corridors: about 955 km on Route 40, close to ten hours at the wheel before stops. Families moving between the two cities usually fly and send the car; buyers who found a car in the other city send it rather than fly out and drive it back; companies move pool cars between branches.",
            "A car that runs but is not fit for a full day on the highway, or one that does not start at all, also goes this way rather than being driven.",
          ],
        },
        {
          h: "Satha or multi-car carrier for 955 km",
          p: [
            "A dedicated satha carries one car for the whole trip: it suits a car that must leave today, a non-running car, or a fixed date. A multi-car carrier shares the trip with other cars on the same corridor, so the pickup window depends on its schedule, and for a car that can wait a few days it is usually the more economical choice. For a classic or high-value car, ask for an enclosed carrier and book early. The general options are explained on [car transport between cities](services/recovery-heavy-transport/car-transport-between-cities).",
          ],
        },
        {
          h: "Pickup in Riyadh, delivery in Jeddah",
          p: [
            "Give the exact pickup pin in Riyadh: a home, a showroom, a workshop or a seller's address. Someone hands over one key and agrees the photos and condition with the driver. In Jeddah, name the person who will receive the car and check it; it can be a relative, a colleague or the dealer. If you need the car collected urgently after a breakdown in Riyadh, see [satha in Riyadh](services/recovery-heavy-transport/satha-car-recovery/riyadh); for collection in Jeddah, see [satha in Jeddah](services/recovery-heavy-transport/satha-car-recovery/jeddah).",
          ],
        },
        {
          h: "Jeddah to Riyadh, and Makkah or Taif",
          p: [
            "The same service runs from Jeddah to Riyadh: send the direction in the request. Makkah lies on the same road, about 871 km from Riyadh, and cars to Makkah or Taif are arranged on request. If you would rather travel with your family by road than fly, see [Riyadh to Jeddah by private car with a driver](services/intercity-transfers/riyadh-to-jeddah).",
          ],
        },
      ],
      table: {
        h: "Riyadh ↔ Jeddah car transport at a glance",
        head: ["Item", "Detail"],
        rows: [
          ["Road distance", "About 955 km by car on Route 40 (Google Maps / routing data, Nov 2026)"],
          ["Ways to ship", "Dedicated satha, open multi-car carrier, enclosed carrier on request"],
          ["Cars", "Running and non-running"],
          ["Directions", "Riyadh to Jeddah and Jeddah to Riyadh; Makkah and Taif on request"],
          ["Quotation", "Per car, with pickup and expected delivery windows for your date"],
        ],
      },
      checklist: {
        h: "Send this with your request",
        items: [
          "Pickup pin in Riyadh and delivery address in Jeddah (or the reverse)",
          "Make, model and whether the car runs",
          "Your date, and whether it is urgent or flexible",
          "Name and number of the person at each end",
          "Registration (istimara) copy",
          "Any faults: alarm, brakes, starting problems",
        ],
      },
      faqs: [
        { q: "How far is it from Riyadh to Jeddah for car transport?", a: "About 955 km by road on Route 40. The truck's route and time can differ from a car's; the quote states the delivery window." },
        { q: "Can you move a car that does not run from Riyadh to Jeddah?", a: "Yes. A non-running car is winched onto a satha. Say so in the request so the right equipment is there at both ends." },
        { q: "Is a carrier cheaper than a satha on this route?", a: "Usually, if your date is flexible, because a carrier shares the trip with other cars. A dedicated satha for one car costs more but leaves on your date." },
        { q: "Do you also ship from Jeddah to Riyadh?", a: "Yes. Send the direction and date; both directions are quoted per car." },
        { q: "Can I ship the car while I fly?", a: "Yes. Arrange pickup in Riyadh before you leave and give us the name of the person who will receive it in Jeddah." },
      ],
    },
    {
      nav: "سطحة من الرياض إلى جدة",
      title: "سطحة من الرياض إلى جدة: نقل سيارتك 955 كم",
      description: "انقل سيارتك من الرياض إلى جدة أو من جدة إلى الرياض على سطحة أو ناقلة سيارات: نحو 955 كم دون أن تقودها. تعمل أو معطلة. عرض السعر على واتساب.",
      h1: "سطحة ونقل سيارات من الرياض إلى جدة",
      eyebrow: "نقل سيارات · الرياض ↔ جدة",
      answer: "نقل السيارة من الرياض إلى جدة يعني شحنها نحو 955 كم عبر المملكة على سطحة أو ناقلة سيارات، فتسافر أنت بالطائرة أو بطريقتك وتصل السيارة دون أن تقطع المسافة بنفسها. الخدمة للسيارات التي تعمل والمعطلة، وبالاتجاهين بما فيها من جدة إلى الرياض. وتسعّر RideSaudi لكل سيارة مع نافذة الاستلام ونافذة التسليم المتوقعة لتاريخك.",
      summary: "شحن السيارة بين الرياض وجدة، نحو 955 كم، على سطحة أو ناقلة سيارات، بالاتجاهين.",
      sections: [
        {
          h: "لماذا تُشحن السيارة على هذا الطريق",
          p: [
            "الرياض إلى جدة أطول المسارات الداخلية المزدحمة: نحو 955 كم على طريق 40، أي قرابة عشر ساعات قيادة قبل التوقفات. لذلك تسافر العائلات المنتقلة بين المدينتين بالطائرة وترسل السيارة، ويرسل المشتري السيارة التي وجدها في المدينة الأخرى بدل أن يطير ويعود بها، وتنقل الشركات سياراتها بين الفروع.",
            "وكذلك السيارة التي تعمل لكنها لا تتحمل يومًا كاملًا على الطريق السريع، أو التي لا تشتغل أصلًا، تُشحن ولا تُقاد.",
          ],
        },
        {
          h: "سطحة أم ناقلة لعدة سيارات لمسافة 955 كم",
          p: [
            "السطحة المخصصة تحمل سيارة واحدة طوال الرحلة، وتناسب السيارة التي يجب أن تخرج اليوم أو المعطلة أو صاحب التاريخ المحدد. أما الناقلة لعدة سيارات فتتشارك الرحلة مع سيارات أخرى على المسار نفسه، فيتبع موعد الاستلام جدولها، وهي غالبًا الأوفر للسيارة التي تحتمل الانتظار أيامًا قليلة. وللسيارة الكلاسيكية أو الثمينة اطلب ناقلة مغلقة واحجز مبكرًا. والخيارات العامة مشروحة في صفحة [نقل السيارات بين المدن](services/recovery-heavy-transport/car-transport-between-cities).",
          ],
        },
        {
          h: "الاستلام في الرياض والتسليم في جدة",
          p: [
            "أرسل موقع الاستلام في الرياض بدقة: بيت أو معرض أو ورشة أو عنوان البائع. ويسلّم أحدهم مفتاحًا واحدًا ويتفق مع السائق على الصور وحالة السيارة. وفي جدة سمِّ الشخص الذي سيستلم السيارة ويفحصها، قريبًا كان أو زميلًا أو المعرض. وإن احتجت سحب السيارة عاجلًا بعد عطل في الرياض فراجع [سطحة الرياض](services/recovery-heavy-transport/satha-car-recovery/riyadh)، وللاستلام في جدة راجع [سطحة جدة](services/recovery-heavy-transport/satha-car-recovery/jeddah).",
          ],
        },
        {
          h: "من جدة إلى الرياض، ومكة أو الطائف",
          p: [
            "الخدمة نفسها متاحة من جدة إلى الرياض، فاذكر الاتجاه في الطلب. وتقع مكة على الطريق نفسه، نحو 871 كم من الرياض، ونرتب نقل السيارات إلى مكة أو الطائف عند الطلب. وإن كنت تفضل السفر مع عائلتك بالطريق بدل الطيران فراجع [من الرياض إلى جدة بسيارة خاصة مع سائق](services/intercity-transfers/riyadh-to-jeddah).",
          ],
        },
      ],
      table: {
        h: "نقل السيارات بين الرياض وجدة باختصار",
        head: ["البند", "التفاصيل"],
        rows: [
          ["المسافة بالطريق", "نحو 955 كم بالسيارة على طريق 40 (خرائط جوجل وبيانات التوجيه، نوفمبر 2026)"],
          ["طرق الشحن", "سطحة مخصصة، أو ناقلة مكشوفة لعدة سيارات، أو ناقلة مغلقة عند الطلب"],
          ["السيارات", "التي تعمل والمعطلة"],
          ["الاتجاهات", "من الرياض إلى جدة ومن جدة إلى الرياض، ومكة والطائف عند الطلب"],
          ["عرض السعر", "لكل سيارة، مع نافذتي الاستلام والتسليم المتوقعتين لتاريخك"],
        ],
      },
      checklist: {
        h: "أرسل هذا مع طلبك",
        items: [
          "موقع الاستلام في الرياض وعنوان التسليم في جدة (أو العكس)",
          "نوع السيارة وموديلها وهل تعمل",
          "التاريخ، وهل الطلب عاجل أم مرن",
          "اسم ورقم الشخص عند كل طرف",
          "صورة الاستمارة",
          "أي أعطال: الإنذار، الفرامل، صعوبة التشغيل",
        ],
      },
      faqs: [
        { q: "كم المسافة من الرياض إلى جدة لنقل السيارة؟", a: "نحو 955 كم بالطريق على طريق 40. وقد يختلف مسار الشاحنة وزمنها عن السيارة، ويذكر عرض السعر نافذة التسليم." },
        { q: "هل تنقلون سيارة معطلة من الرياض إلى جدة؟", a: "نعم. السيارة المعطلة تُسحب بالونش إلى السطحة. اذكر ذلك في الطلب حتى تتوفر المعدات المناسبة عند الطرفين." },
        { q: "هل الناقلة أرخص من السطحة على هذا الطريق؟", a: "غالبًا إذا كان تاريخك مرنًا، لأن الناقلة تتشارك الرحلة مع سيارات أخرى. أما السطحة المخصصة لسيارة واحدة فتكلف أكثر لكنها تخرج في تاريخك." },
        { q: "هل تنقلون أيضًا من جدة إلى الرياض؟", a: "نعم. أرسل الاتجاه والتاريخ، والاتجاهان يُسعَّران لكل سيارة." },
        { q: "هل يمكن شحن السيارة وأنا مسافر بالطائرة؟", a: "نعم. رتّب الاستلام في الرياض قبل سفرك وأعطنا اسم من سيستلمها في جدة." },
      ],
    },
  ),
  updated: U,
};

export const pass4Pages: ServicePage[] = [carsRiyadhJeddah];

const titles: Record<string, Record<Locale, { title: string }>> = {
  [`${I}/jeddah-to-makkah`]: {
    en: { title: "Jeddah to Makkah by Car: 88 km, About 1 Hour" },
    ar: { title: "من جدة إلى مكة بسيارة خاصة: 88 كم ونحو ساعة" },
  },
  [`${I}/jeddah-to-madinah`]: {
    en: { title: "Jeddah to Madinah by Car: 404 km, About 4 Hours" },
    ar: { title: "من جدة إلى المدينة كم ساعة؟ نحو 4 ساعات" },
  },
  [`${I}/dammam-to-doha`]: {
    en: { title: "Dammam to Doha by Car: 3.5 to 5 Hours via Salwa" },
    ar: { title: "من الدمام إلى قطر كم ساعة؟ 3.5 إلى 5 ساعات" },
  },
};

/** Links into the new page from the pages that already cover this corridor. */
const links: { path: string; section: number; text: Record<Locale, string> }[] = [
  {
    path: CARS,
    section: 3,
    text: {
      en: "For the busiest corridor in detail, see [car transport from Riyadh to Jeddah](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
      ar: "ولتفاصيل المسار الأكثر طلبًا راجع [سطحة من الرياض إلى جدة](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
    },
  },
  {
    path: `${SATHA}/riyadh`,
    section: 0,
    text: {
      en: "Sending a car to Jeddah? See [car transport Riyadh to Jeddah](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
      ar: "تريد إرسال سيارة إلى جدة؟ راجع [سطحة من الرياض إلى جدة](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
    },
  },
  {
    path: `${SATHA}/jeddah`,
    section: 0,
    text: {
      en: "Receiving a car from Riyadh, or sending one there? See [car transport between Riyadh and Jeddah](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
      ar: "تستلم سيارة من الرياض أو ترسلها إليها؟ راجع [نقل السيارات بين الرياض وجدة](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
    },
  },
  {
    path: `${I}/riyadh-to-jeddah`,
    section: 0,
    text: {
      en: "Moving to Jeddah and flying? Your car can follow by [car transport from Riyadh to Jeddah](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
      ar: "منتقل إلى جدة بالطائرة؟ يمكن أن تلحقك سيارتك عبر [سطحة من الرياض إلى جدة](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
    },
  },
];

export function applyPass4(pages: ServicePage[]) {
  for (const [path, entry] of Object.entries(titles)) {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`pass4: unknown page ${path}`);
    p.updated = U;
    for (const l of ["en", "ar"] as Locale[]) Object.assign(p.copy[l], entry[l]);
  }
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`pass4: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`pass4: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!p.related.includes(CARS_RIYADH_JEDDAH)) p.related.push(CARS_RIYADH_JEDDAH);
  }
}
