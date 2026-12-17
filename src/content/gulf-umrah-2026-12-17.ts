import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Umrah by road from the Gulf, 17 Dec 2026 (owner request: strengthen cross-border pages and add cross-border routes
 * with good, private-transfer queries first).
 *
 * Why these four pages: families in the UAE, Qatar, Kuwait and Bahrain drive to Makkah for Umrah. Gulf News, dubizzle,
 * The Peninsula (Qatar) and Wego all publish "Umrah by road" guides, and TripAdvisor's Dubai forum has a long
 * "Dubai to Makkah overland" thread. Searchers are whole families with luggage on a 1,300 to 1,900 km trip: the
 * high-value private-car customer, not a shared-seat one. The site already had Gulf to Riyadh and Riyadh to Makkah
 * pages but no Gulf to Makkah page. Taxi Saudi Arabia (the owner's other site, saudi-ride repo) has no Gulf to Makkah
 * route either, so the two sites do not compete here.
 *
 * Distances are the sum of two legs this site already checked on Google Maps, both without border time:
 *  - Dubai International Airport to Riyadh 1,006 km, 11 h; Zayed International Airport (Abu Dhabi) to Riyadh 894 km,
 *    9 h 45 (dubai-to-riyadh, 4 Dec 2026)
 *  - Hamad International Airport to Riyadh 597 km, 6 h 35; to Al Hofuf 274 km, 3 h 15 (doha-to-riyadh, 4 Dec 2026)
 *  - Kuwait International Airport to Riyadh 631 km, 7 h 15 (kuwait-to-riyadh, 4 Dec 2026)
 *  - Bahrain International Airport to Riyadh 474 km, 4 h 55; to Dammam 79 km (bahrain-to-riyadh, 4 Dec 2026)
 *  - Riyadh to Makkah 871 km, 9 h 03 on Route 40, Miqat Qarn al-Manazil at As-Sayl al-Kabir (riyadh-to-makkah, Nov 2026)
 *  - Masjid al-Haram to Qarn al-Manazil about 80 km, 1 h 02 (miqat-transfers, 4 Dec 2026)
 * Cross-checks: Wego (8 Jun 2026, updated 13 Oct 2026) plans about 1,900 km from Dubai, 1,500 from Doha and from
 * Kuwait, 1,450 from Bahrain; GCC citizens need no visa, GCC residents need a Saudi visa, and Umrah appointments are
 * booked on Nusuk. The Peninsula (17 Nov 2024): Doha, Abu Samra, Salwa, Hofuf, Riyadh, Taif, Makkah; at Salwa men and
 * women complete biometrics in separate buildings. dubizzle (updated Nov 2025): a UAE-registered private car needs an
 * RTA certificate and Saudi insurance to cross.
 * No prices, ratings or permits are claimed. Religious rulings are left to the traveller's scholar.
 */

const U = "2026-12-17";
const S = "services";
const I = `${S}/intercity-transfers`;
const X = `${S}/cross-border-transfers`;
const UM = `${S}/umrah-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const DUBAI_MAKKAH = `${I}/dubai-to-makkah`;
export const DOHA_MAKKAH = `${I}/doha-to-makkah`;
export const KUWAIT_MAKKAH = `${I}/kuwait-to-makkah`;
export const BAHRAIN_MAKKAH = `${I}/bahrain-to-makkah`;
const NEW = [DUBAI_MAKKAH, DOHA_MAKKAH, KUWAIT_MAKKAH, BAHRAIN_MAKKAH];

const dubaiToMakkah: ServicePage = {
  path: DUBAI_MAKKAH,
  parent: I,
  variant: "umrah",
  service: "crossborder",
  related: [`${X}/uae`, `${I}/dubai-to-riyadh`, `${I}/riyadh-to-makkah`, `${UM}/miqat-transfers`, `${I}/makkah-to-madinah`, `${UM}/family-umrah-transport`, DOHA_MAKKAH, GMC, SUBURBAN],
  updated: U,
  copy: {
    en: {
      nav: "Dubai to Makkah",
      title: "Dubai to Makkah by Car for Umrah: About 1,880 km",
      description: "Umrah by road from Dubai or Abu Dhabi to Makkah in a private car with a driver: about 1,880 km via Ghuwaifat, Riyadh and the Qarn al-Manazil Miqat. Family SUVs.",
      h1: "Dubai to Makkah by private car for Umrah",
      eyebrow: "Cross-border Umrah · UAE → Makkah",
      answer: "Dubai to Makkah is about 1,880 km by road and about 20 hours of driving before border time: about 1,006 km from Dubai airport to Riyadh via Ghuwaifat and Al Batha, then 871 km on Route 40 to Makkah. RideSaudi arranges one private car with a driver for your family, usually over two days with a night in Riyadh, with a stop at the Miqat of Qarn al-Manazil to enter Ihram.",
      summary: "Umrah by road from Dubai or Abu Dhabi to Makkah, about 1,880 km, with a night in Riyadh and the Miqat stop.",
      sections: [
        {
          h: "Why UAE families drive to Umrah",
          p: [
            "A family of five or six with Umrah luggage pays for five or six flights and still needs cars at both ends. By road, one vehicle takes everyone from the door in Dubai or Abu Dhabi to the hotel in Makkah. Travellers who take their own car must arrange an RTA certificate and Saudi insurance for it, as dubizzle's Umrah-by-car guide explains; with a driver, the vehicle's crossing arrangements are confirmed in the quotation and you only handle the passengers' documents.",
          ],
        },
        {
          h: "Two days on the road",
          p: [
            "Day one runs from Dubai to Riyadh: about 1,006 km and 11 hours from Dubai airport, crossing at Ghuwaifat (UAE) and Al Batha (Saudi Arabia), as on [Dubai to Riyadh](services/intercity-transfers/dubai-to-riyadh). Starting in Abu Dhabi saves about 110 km. Day two is the 871 km from Riyadh to Makkah on Route 40, as on [Riyadh to Makkah](services/intercity-transfers/riyadh-to-makkah). Some families drive straight through with a relay of drivers; the quotation sets out which plan is used.",
          ],
        },
        {
          h: "Ihram at Qarn al-Manazil",
          p: [
            "Pilgrims coming from Riyadh usually enter Ihram at Qarn al-Manazil, at As-Sayl al-Kabir near Taif, about 80 km and an hour before the Haram. Tell us how long your group needs so the stop is in the timing. Confirm the Miqat and the rites with your scholar; RideSaudi does not give religious rulings. For Ihram from Makkah on a later Umrah, see [Miqat transfers](services/umrah-transport/miqat-transfers).",
          ],
        },
        {
          h: "Entry, Umrah booking and the return",
          p: [
            "GCC nationals enter Saudi Arabia with their national ID; UAE residents need a Saudi visa, which they check on the [Saudi visa portal](https://ksavisa.sa/), and UAE exit rules are on [UAE ICP](https://icp.gov.ae/). Umrah appointments are booked on Nusuk. RideSaudi provides transport only and does not issue visas or permits. Many families return via Madinah: add [Makkah to Madinah](services/intercity-transfers/makkah-to-madinah) and the drive home to the same quotation.",
          ],
        },
      ],
      table: {
        h: "Dubai and Abu Dhabi to Makkah by road",
        head: ["Leg", "Road distance", "Driving time"],
        rows: [
          ["Dubai International Airport to Riyadh", "About 1,006 km", "About 11 h"],
          ["Zayed International Airport (Abu Dhabi) to Riyadh", "About 894 km", "About 9 h 45 min"],
          ["Riyadh to Makkah (Route 40)", "About 871 km", "About 9 h"],
          ["Dubai to Makkah in total", "About 1,880 km", "About 20 h"],
          ["Source", "Google Maps, two legs checked Nov and Dec 2026, border time not included; Wego plans about 1,900 km", ""],
        ],
      },
      checklist: {
        h: "Include this in your Dubai to Makkah enquiry",
        items: [
          "Pickup in Dubai or Abu Dhabi, and the Makkah hotel",
          "Travel date, and two days or straight through",
          "Passengers, children's ages, child seats and suitcases",
          "Each passenger's nationality and Saudi entry status",
          "Whether the return goes via Madinah",
        ],
      },
      faqs: [
        { q: "How long is the drive from Dubai to Makkah?", a: "About 1,880 km and 20 hours of driving before border time, adding the Dubai to Riyadh and Riyadh to Makkah legs on Google Maps. Most families split it with a night in Riyadh." },
        { q: "Where do we enter Ihram when driving from the UAE?", a: "Most pilgrims on this road enter Ihram at Qarn al-Manazil, at As-Sayl al-Kabir near Taif, about an hour before Makkah. Confirm the Miqat with your scholar and tell us how long the stop should be." },
        { q: "Can the Umrah trip from Dubai start in Abu Dhabi?", a: "Yes. A pickup at an Abu Dhabi address or Zayed International Airport saves about 110 km compared with Dubai." },
        { q: "Is the car from Dubai to Makkah only for our family?", a: "Yes. One vehicle and driver for your party only. RideSaudi does not sell shared seats or combine separate bookings." },
        { q: "Can you bring us back to Dubai after Umrah?", a: "Yes. Send the return date, and whether you go via Madinah, and both legs are quoted together." },
      ],
    },
    ar: {
      nav: "من دبي إلى مكة",
      title: "من دبي إلى مكة بالسيارة للعمرة: نحو 1880 كم",
      description: "عمرة برًا من دبي أو أبوظبي إلى مكة بسيارة خاصة مع سائق: نحو 1880 كم عبر الغويفات والرياض وميقات قرن المنازل. سيارات عائلية واسعة.",
      h1: "من دبي إلى مكة المكرمة بسيارة خاصة للعمرة",
      eyebrow: "عمرة برية · الإمارات ← مكة",
      answer: "تبلغ المسافة من دبي إلى مكة نحو 1880 كم برًا، قرابة 20 ساعة قيادة قبل وقت الحدود: نحو 1006 كم من مطار دبي إلى الرياض عبر الغويفات والبطحاء، ثم 871 كم على الطريق 40 إلى مكة. ترتب RideSaudi سيارة خاصة واحدة مع سائق لعائلتك، غالبًا على يومين مع مبيت في الرياض، وتوقف عند ميقات قرن المنازل للإحرام.",
      summary: "العمرة برًا من دبي أو أبوظبي إلى مكة، نحو 1880 كم، مع مبيت في الرياض والتوقف عند الميقات.",
      sections: [
        {
          h: "لماذا تسافر العائلات من الإمارات برًا للعمرة",
          p: [
            "عائلة من خمسة أو ستة أفراد مع أمتعة العمرة تدفع ثمن خمس أو ست تذاكر طيران وتحتاج سيارات في الطرفين. أما برًا فسيارة واحدة تنقل الجميع من باب البيت في دبي أو أبوظبي إلى الفندق في مكة. ومن يأخذ سيارته الخاصة يحتاج شهادة من هيئة الطرق والمواصلات وتأمينًا سعوديًا لها، كما يوضح دليل دوبيزل للعمرة بالسيارة؛ أما مع السائق فترتيبات عبور المركبة تُؤكَّد في عرض السعر، وتبقى عليك وثائق الركاب فقط.",
          ],
        },
        {
          h: "يومان على الطريق",
          p: [
            "اليوم الأول من دبي إلى الرياض: نحو 1006 كم و11 ساعة من مطار دبي، عبر منفذ الغويفات الإماراتي ومنفذ البطحاء السعودي، كما في صفحة [من دبي إلى الرياض](services/intercity-transfers/dubai-to-riyadh). والانطلاق من أبوظبي يوفر نحو 110 كم. واليوم الثاني 871 كم من الرياض إلى مكة على الطريق 40، كما في صفحة [من الرياض إلى مكة](services/intercity-transfers/riyadh-to-makkah). وبعض العائلات تواصل دون مبيت بتناوب السائقين، ويحدد عرض السعر الخطة المعتمدة.",
          ],
        },
        {
          h: "الإحرام من قرن المنازل",
          p: [
            "يحرم القادمون من الرياض عادة من ميقات قرن المنازل في السيل الكبير قرب الطائف، على بعد نحو 80 كم وساعة من الحرم. أخبرنا بالوقت الذي تحتاجه مجموعتك ليُحسب التوقف في التوقيت. وتأكد من الميقات والمناسك مع من تثق بعلمه، فـ RideSaudi لا تصدر فتاوى. وللإحرام من مكة في عمرة لاحقة راجع [التوصيل إلى الميقات](services/umrah-transport/miqat-transfers).",
          ],
        },
        {
          h: "الدخول وحجز العمرة والعودة",
          p: [
            "يدخل مواطنو دول الخليج السعودية بالهوية الوطنية، ويحتاج المقيمون في الإمارات تأشيرة سعودية يتحققون منها في [منصة التأشيرات السعودية](https://ksavisa.sa/)، وقواعد الخروج من الإمارات لدى [الهيئة الاتحادية للهوية والجنسية](https://icp.gov.ae/). وتُحجز مواعيد العمرة عبر تطبيق نسك. وتقدم RideSaudi النقل فقط ولا تصدر تأشيرات أو تصاريح. وتعود عائلات كثيرة عبر المدينة المنورة: أضف [من مكة إلى المدينة](services/intercity-transfers/makkah-to-madinah) وطريق العودة إلى العرض نفسه.",
          ],
        },
      ],
      table: {
        h: "من دبي وأبوظبي إلى مكة برًا",
        head: ["المرحلة", "المسافة", "مدة القيادة"],
        rows: [
          ["مطار دبي الدولي إلى الرياض", "نحو 1006 كم", "نحو 11 ساعة"],
          ["مطار زايد الدولي في أبوظبي إلى الرياض", "نحو 894 كم", "نحو 9 ساعات و45 دقيقة"],
          ["الرياض إلى مكة (الطريق 40)", "نحو 871 كم", "نحو 9 ساعات"],
          ["من دبي إلى مكة إجمالًا", "نحو 1880 كم", "نحو 20 ساعة"],
          ["المصدر", "خرائط جوجل، مرحلتان فُحصتا في نوفمبر وديسمبر 2026 دون وقت الحدود؛ ويقدّرها موقع ويغو بنحو 1900 كم", ""],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل في طلب رحلة دبي إلى مكة",
        items: [
          "مكان الاستلام في دبي أو أبوظبي، وفندقك في مكة",
          "تاريخ السفر، وهل الرحلة على يومين أم متواصلة",
          "عدد الركاب وأعمار الأطفال ومقاعدهم وعدد الحقائب",
          "جنسية كل راكب ووضع دخوله إلى السعودية",
          "هل تكون العودة عبر المدينة المنورة",
        ],
      },
      faqs: [
        { q: "كم تستغرق الرحلة بالسيارة من دبي إلى مكة؟", a: "نحو 1880 كم و20 ساعة قيادة قبل وقت الحدود، بجمع مرحلتي دبي إلى الرياض والرياض إلى مكة على خرائط جوجل. وتقسمها أغلب العائلات بمبيت في الرياض." },
        { q: "من أين نحرم إذا سافرنا من الإمارات بالسيارة؟", a: "يحرم أغلب المعتمرين على هذا الطريق من قرن المنازل في السيل الكبير قرب الطائف، قبل مكة بنحو ساعة. تأكد من الميقات مع من تثق بعلمه، وأخبرنا بمدة التوقف." },
        { q: "هل يمكن أن تبدأ رحلة العمرة من أبوظبي بدل دبي؟", a: "نعم. الاستلام من عنوان في أبوظبي أو من مطار زايد الدولي يوفر نحو 110 كم مقارنة بدبي." },
        { q: "هل السيارة من دبي إلى مكة لعائلتنا فقط؟", a: "نعم. مركبة وسائق لمجموعتك فقط، ولا تبيع RideSaudi مقاعد مشتركة ولا تجمع حجوزات منفصلة." },
        { q: "هل توصلوننا إلى دبي بعد العمرة؟", a: "نعم. أرسل تاريخ العودة وهل تمر بالمدينة المنورة، ويُسعَّر الاتجاهان معًا." },
      ],
    },
  },
};

const dohaToMakkah: ServicePage = {
  path: DOHA_MAKKAH,
  parent: I,
  variant: "umrah",
  service: "crossborder",
  related: [`${X}/qatar`, `${I}/doha-to-riyadh`, `${I}/riyadh-to-makkah`, `${UM}/miqat-transfers`, `${I}/makkah-to-madinah`, `${UM}/family-umrah-transport`, BAHRAIN_MAKKAH, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Doha to Makkah",
      title: "Doha to Makkah by Car for Umrah via Salwa",
      description: "Umrah by road from Doha to Makkah in a private car with a driver: about 1,470 km via Abu Samra, Salwa, Al Hofuf and Riyadh, with the Miqat stop. For Qatar families.",
      h1: "Doha to Makkah by private car for Umrah, via Salwa",
      eyebrow: "Cross-border Umrah · Qatar → Makkah",
      answer: "Doha to Makkah is about 1,470 km by road and about 15 hours 40 minutes of driving before border time: about 597 km from Hamad International Airport to Riyadh via Abu Samra and Salwa, then 871 km to Makkah. RideSaudi arranges one private car with a driver for your family, with breaks in Al Hofuf and Riyadh and a stop at the Miqat of Qarn al-Manazil.",
      summary: "Umrah by road from Doha to Makkah, about 1,470 km via Salwa, Al Hofuf and Riyadh, with the Miqat stop.",
      sections: [
        {
          h: "The road from Qatar to Makkah",
          p: [
            "You leave Qatar at Abu Samra and enter Saudi Arabia at Salwa, then drive through Al Hofuf in Al Ahsa, about 274 km from Hamad airport, to Riyadh and on past Taif to Makkah. The Peninsula's guide for Qatar pilgrims describes the same road and suggests leaving before dawn to cross in the cool of the morning. The first leg is on [Doha to Riyadh](services/intercity-transfers/doha-to-riyadh).",
          ],
        },
        {
          h: "At the Salwa crossing",
          p: [
            "The Peninsula reports that at Salwa men and women complete their biometric checks in separate buildings, so families should keep each person's passport or ID to hand. Saudi car insurance is bought at the border for a private Qatari car; with a driver, the vehicle's crossing arrangements are confirmed in the quotation. Queues are longest at the start of school holidays and Eid.",
          ],
        },
        {
          h: "One long day or two",
          p: [
            "Fifteen to sixteen hours of driving plus prayers, meals and the border make a very long single day. Many families stay a night in Riyadh, or in Taif before the final 80 km to the Miqat and Makkah. The quotation sets out the plan, the breaks and whether a relay of drivers is used. Ihram is usually entered at Qarn al-Manazil at As-Sayl al-Kabir; confirm it with your scholar.",
          ],
        },
        {
          h: "Documents and Nusuk",
          p: [
            "Qatari nationals and other GCC citizens enter with their national ID; Qatar residents need a Saudi visa, checked on the [Saudi visa portal](https://ksavisa.sa/), and Qatar exit rules are with the [Qatar Ministry of Interior](https://portal.moi.gov.qa/). Umrah appointments are booked on Nusuk. RideSaudi provides transport only.",
          ],
        },
      ],
      table: {
        h: "Doha to Makkah by road",
        head: ["Leg", "Road distance", "Driving time"],
        rows: [
          ["Hamad International Airport to Al Hofuf", "About 274 km", "About 3 h 15 min"],
          ["Hamad International Airport to Riyadh", "About 597 km", "About 6 h 35 min"],
          ["Riyadh to Makkah (Route 40)", "About 871 km", "About 9 h"],
          ["Doha to Makkah in total", "About 1,470 km", "About 15 h 40 min"],
          ["Source", "Google Maps, two legs checked Nov and Dec 2026, border time not included; Wego plans about 1,500 km", ""],
        ],
      },
      checklist: {
        h: "Include this in your Doha to Makkah enquiry",
        items: [
          "Pickup address in Doha, or Hamad airport flight",
          "Makkah hotel and travel date",
          "One day or a night in Riyadh or Taif",
          "Passengers, children, suitcases and wheelchairs",
          "Each passenger's nationality and Saudi entry status",
        ],
      },
      faqs: [
        { q: "How far is Makkah from Doha by road?", a: "About 1,470 km, adding Hamad airport to Riyadh (597 km) and Riyadh to Makkah (871 km) on Google Maps. Wego's planning table rounds it to about 1,500 km." },
        { q: "Which border do we cross from Qatar to Saudi Arabia?", a: "Abu Samra on the Qatari side and Salwa on the Saudi side. The Peninsula reports that men and women do their biometrics in separate buildings at Salwa." },
        { q: "Can we stop in Al Hofuf on the way from Doha to Makkah?", a: "Yes. Al Hofuf is about 274 km from Hamad airport and is the usual first break after the border." },
        { q: "Is the Doha to Makkah car shared with other pilgrims?", a: "No. The vehicle is reserved for your party only; RideSaudi does not sell seats." },
      ],
    },
    ar: {
      nav: "من الدوحة إلى مكة",
      title: "من الدوحة إلى مكة بالسيارة للعمرة عبر سلوى",
      description: "عمرة برًا من الدوحة إلى مكة بسيارة خاصة مع سائق: نحو 1470 كم عبر أبو سمرة وسلوى والهفوف والرياض، مع التوقف عند الميقات. لعائلات قطر.",
      h1: "من الدوحة إلى مكة المكرمة بسيارة خاصة للعمرة عبر سلوى",
      eyebrow: "عمرة برية · قطر ← مكة",
      answer: "تبلغ المسافة من الدوحة إلى مكة نحو 1470 كم برًا، قرابة 15 ساعة و40 دقيقة قيادة قبل وقت الحدود: نحو 597 كم من مطار حمد الدولي إلى الرياض عبر أبو سمرة وسلوى، ثم 871 كم إلى مكة. ترتب RideSaudi سيارة خاصة واحدة مع سائق لعائلتك، مع استراحات في الهفوف والرياض وتوقف عند ميقات قرن المنازل.",
      summary: "العمرة برًا من الدوحة إلى مكة، نحو 1470 كم عبر سلوى والهفوف والرياض، مع التوقف عند الميقات.",
      sections: [
        {
          h: "الطريق من قطر إلى مكة",
          p: [
            "تغادر قطر من منفذ أبو سمرة وتدخل السعودية من منفذ سلوى، ثم تمر بالهفوف في الأحساء على بعد نحو 274 كم من مطار حمد، فالرياض، ثم الطائف فمكة. ويصف دليل صحيفة البينة القطرية للمعتمرين الطريق نفسه، وينصح بالانطلاق قبل الفجر لعبور الحدود في برودة الصباح. والمرحلة الأولى في صفحة [من الدوحة إلى الرياض](services/intercity-transfers/doha-to-riyadh).",
          ],
        },
        {
          h: "عند منفذ سلوى",
          p: [
            "تذكر الصحيفة أن الرجال والنساء في سلوى يُنهون البصمات في مبنيين منفصلين، فليحمل كل فرد جوازه أو هويته في متناول اليد. ويُشترى التأمين السعودي عند الحدود للسيارة القطرية الخاصة؛ أما مع السائق فترتيبات عبور المركبة تُؤكَّد في عرض السعر. والطوابير أطول في بداية الإجازات المدرسية والأعياد.",
          ],
        },
        {
          h: "يوم طويل أم يومان",
          p: [
            "خمس عشرة إلى ست عشرة ساعة قيادة مع الصلوات والوجبات والحدود تجعل اليوم الواحد طويلًا جدًا. وتبيت عائلات كثيرة ليلة في الرياض، أو في الطائف قبل آخر 80 كم إلى الميقات ومكة. ويحدد عرض السعر الخطة والاستراحات وهل يتناوب سائقان. ويكون الإحرام عادة من قرن المنازل في السيل الكبير، فتأكد منه مع من تثق بعلمه.",
          ],
        },
        {
          h: "الوثائق وتطبيق نسك",
          p: [
            "يدخل القطريون وسائر مواطني الخليج بالهوية الوطنية، ويحتاج المقيمون في قطر تأشيرة سعودية يتحققون منها في [منصة التأشيرات السعودية](https://ksavisa.sa/)، وقواعد الخروج من قطر لدى [وزارة الداخلية القطرية](https://portal.moi.gov.qa/). وتُحجز مواعيد العمرة عبر تطبيق نسك. وتقدم RideSaudi النقل فقط.",
          ],
        },
      ],
      table: {
        h: "من الدوحة إلى مكة برًا",
        head: ["المرحلة", "المسافة", "مدة القيادة"],
        rows: [
          ["مطار حمد الدولي إلى الهفوف", "نحو 274 كم", "نحو 3 ساعات و15 دقيقة"],
          ["مطار حمد الدولي إلى الرياض", "نحو 597 كم", "نحو 6 ساعات و35 دقيقة"],
          ["الرياض إلى مكة (الطريق 40)", "نحو 871 كم", "نحو 9 ساعات"],
          ["من الدوحة إلى مكة إجمالًا", "نحو 1470 كم", "نحو 15 ساعة و40 دقيقة"],
          ["المصدر", "خرائط جوجل، مرحلتان فُحصتا في نوفمبر وديسمبر 2026 دون وقت الحدود؛ ويقدّرها موقع ويغو بنحو 1500 كم", ""],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل في طلب رحلة الدوحة إلى مكة",
        items: [
          "عنوان الاستلام في الدوحة، أو رحلتك إلى مطار حمد",
          "فندقك في مكة وتاريخ السفر",
          "يوم واحد أم مبيت في الرياض أو الطائف",
          "عدد الركاب والأطفال والحقائب والكراسي المتحركة",
          "جنسية كل راكب ووضع دخوله إلى السعودية",
        ],
      },
      faqs: [
        { q: "كم تبعد مكة عن الدوحة برًا؟", a: "نحو 1470 كم، بجمع مطار حمد إلى الرياض (597 كم) والرياض إلى مكة (871 كم) على خرائط جوجل. ويقرّبها جدول ويغو إلى نحو 1500 كم." },
        { q: "من أي منفذ نعبر من قطر إلى السعودية؟", a: "منفذ أبو سمرة من الجانب القطري ومنفذ سلوى من الجانب السعودي. وتذكر صحيفة البينة أن الرجال والنساء يُنهون البصمات في مبنيين منفصلين في سلوى." },
        { q: "هل يمكن التوقف في الهفوف في الطريق من الدوحة إلى مكة؟", a: "نعم. تبعد الهفوف نحو 274 كم عن مطار حمد، وهي الاستراحة الأولى المعتادة بعد الحدود." },
        { q: "هل سيارة الدوحة إلى مكة مشتركة مع معتمرين آخرين؟", a: "لا. المركبة محجوزة لمجموعتك فقط، ولا تبيع RideSaudi مقاعد." },
      ],
    },
  },
};

const kuwaitToMakkah: ServicePage = {
  path: KUWAIT_MAKKAH,
  parent: I,
  variant: "umrah",
  service: "crossborder",
  related: [`${X}/kuwait`, `${I}/kuwait-to-riyadh`, `${I}/riyadh-to-makkah`, `${UM}/miqat-transfers`, `${I}/makkah-to-madinah`, `${UM}/group-umrah-transport`, DUBAI_MAKKAH, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Kuwait to Makkah",
      title: "Kuwait to Makkah by Private Car for Umrah",
      description: "Umrah by road from Kuwait to Makkah in a private car with a driver: about 1,500 km via Al Nuwaiseeb, Al Khafji and Riyadh, with the Miqat stop. Family SUVs and vans.",
      h1: "Kuwait to Makkah by private car for Umrah",
      eyebrow: "Cross-border Umrah · Kuwait → Makkah",
      answer: "Kuwait to Makkah is about 1,500 km by road and about 16 hours 20 minutes of driving before border time: about 631 km from Kuwait International Airport to Riyadh, crossing at Al Nuwaiseeb and Al Khafji, then 871 km on Route 40 to Makkah. RideSaudi arranges one private car with a driver for your family or group, with a night in Riyadh if you want it and a stop at the Miqat of Qarn al-Manazil.",
      summary: "Umrah by road from Kuwait to Makkah, about 1,500 km via Al Khafji and Riyadh, with the Miqat stop.",
      sections: [
        {
          h: "The route south from Kuwait",
          p: [
            "From Kuwait City the road runs south to the border at Al Nuwaiseeb (Kuwait) and Al Khafji (Saudi Arabia), then inland to Riyadh, about 631 km from Kuwait airport, as on [Kuwait to Riyadh](services/intercity-transfers/kuwait-to-riyadh). From Riyadh it is 871 km on Route 40 past Taif to Makkah. Wego's table for road pilgrims puts Kuwait to Makkah at about 1,500 km, which matches.",
          ],
        },
        {
          h: "Planning the stops",
          p: [
            "With the border, prayers and meals, the trip is close to 20 hours door to door if driven in one go. Most families split it with a night in Riyadh and arrive in Makkah fresh the next afternoon. Ihram is usually entered at Qarn al-Manazil at As-Sayl al-Kabir near Taif, about an hour before the Haram; confirm it with your scholar and tell us how long the stop should take.",
          ],
        },
        {
          h: "Larger families and groups",
          p: [
            "Kuwaiti families often travel together across generations. A [GMC Yukon](fleet/gmc-yukon-with-driver) takes up to about seven passengers with luggage, and a [Hyundai Staria](fleet/hyundai-staria-with-driver) suits a bigger group; two vehicles can travel together on one quotation. For wheelchairs or elderly travellers, say so in the enquiry so the vehicle and stops fit.",
          ],
        },
        {
          h: "Documents",
          p: [
            "Kuwaiti nationals and other GCC citizens enter Saudi Arabia with their national ID; Kuwait residents need a Saudi visa, checked on the [Saudi visa portal](https://ksavisa.sa/). Kuwait exit rules are with the [Kuwait Ministry of Interior](https://www.moi.gov.kw/). Umrah appointments are booked on Nusuk. RideSaudi provides transport only.",
          ],
        },
      ],
      table: {
        h: "Kuwait to Makkah by road",
        head: ["Leg", "Road distance", "Driving time"],
        rows: [
          ["Kuwait International Airport to Riyadh", "About 631 km", "About 7 h 15 min"],
          ["Riyadh to Makkah (Route 40)", "About 871 km", "About 9 h"],
          ["Kuwait to Makkah in total", "About 1,500 km", "About 16 h 20 min"],
          ["Border", "Al Nuwaiseeb (Kuwait) / Al Khafji (Saudi Arabia)", ""],
          ["Source", "Google Maps, two legs checked Nov and Dec 2026, border time not included; Wego plans about 1,500 km", ""],
        ],
      },
      checklist: {
        h: "Include this in your Kuwait to Makkah enquiry",
        items: [
          "Pickup address in Kuwait, and the Makkah hotel",
          "Travel date and whether you want a night in Riyadh",
          "Passengers, elderly travellers or wheelchairs, and luggage",
          "Each passenger's nationality and Saudi entry status",
          "Return date, and whether it goes via Madinah",
        ],
      },
      faqs: [
        { q: "How many hours is Kuwait to Makkah by car?", a: "About 16 hours 20 minutes of driving for about 1,500 km, before border time, prayers and meals. Close to 20 hours door to door in one go, so most families stop a night in Riyadh." },
        { q: "Which border crossing is used from Kuwait to Saudi Arabia?", a: "Al Nuwaiseeb on the Kuwaiti side and Al Khafji on the Saudi side." },
        { q: "Can two families from Kuwait travel to Makkah together?", a: "Yes. Two vehicles can travel together on one quotation, or a larger group fits in a van." },
        { q: "Is the Kuwait to Makkah trip a shared bus?", a: "No. It is a private vehicle with a driver for your party only. RideSaudi does not run buses or sell seats." },
      ],
    },
    ar: {
      nav: "من الكويت إلى مكة",
      title: "من الكويت إلى مكة بسيارة خاصة للعمرة",
      description: "عمرة برًا من الكويت إلى مكة بسيارة خاصة مع سائق: نحو 1500 كم عبر النويصيب والخفجي والرياض، مع التوقف عند الميقات. سيارات عائلية وفانات.",
      h1: "من الكويت إلى مكة المكرمة بسيارة خاصة للعمرة",
      eyebrow: "عمرة برية · الكويت ← مكة",
      answer: "تبلغ المسافة من الكويت إلى مكة نحو 1500 كم برًا، قرابة 16 ساعة و20 دقيقة قيادة قبل وقت الحدود: نحو 631 كم من مطار الكويت الدولي إلى الرياض عبر منفذي النويصيب والخفجي، ثم 871 كم على الطريق 40 إلى مكة. ترتب RideSaudi سيارة خاصة واحدة مع سائق لعائلتك أو مجموعتك، مع مبيت في الرياض إن رغبت وتوقف عند ميقات قرن المنازل.",
      summary: "العمرة برًا من الكويت إلى مكة، نحو 1500 كم عبر الخفجي والرياض، مع التوقف عند الميقات.",
      sections: [
        {
          h: "الطريق جنوبًا من الكويت",
          p: [
            "من مدينة الكويت يتجه الطريق جنوبًا إلى منفذ النويصيب الكويتي ومنفذ الخفجي السعودي، ثم إلى الداخل حتى الرياض، على بعد نحو 631 كم من مطار الكويت، كما في صفحة [من الكويت إلى الرياض](services/intercity-transfers/kuwait-to-riyadh). ومن الرياض 871 كم على الطريق 40 مرورًا بالطائف إلى مكة. ويقدّر جدول ويغو للمعتمرين برًا المسافة من الكويت إلى مكة بنحو 1500 كم، وهو ما يطابق ذلك.",
          ],
        },
        {
          h: "تخطيط التوقفات",
          p: [
            "مع الحدود والصلوات والوجبات تقترب الرحلة من 20 ساعة من الباب إلى الباب إن قُطعت مرة واحدة. وتقسمها أغلب العائلات بمبيت في الرياض لتصل مكة مرتاحة عصر اليوم التالي. ويكون الإحرام عادة من قرن المنازل في السيل الكبير قرب الطائف، قبل الحرم بنحو ساعة؛ تأكد منه مع من تثق بعلمه وأخبرنا بمدة التوقف.",
          ],
        },
        {
          h: "العائلات الكبيرة والمجموعات",
          p: [
            "كثيرًا ما تسافر العائلات الكويتية بأجيالها معًا. وتتسع [جي إم سي يوكن](fleet/gmc-yukon-with-driver) لنحو سبعة ركاب مع الأمتعة، وتناسب [هيونداي ستاريا](fleet/hyundai-staria-with-driver) المجموعة الأكبر، ويمكن أن تسير مركبتان معًا في عرض سعر واحد. وإن كان معكم كرسي متحرك أو كبار في السن فاذكر ذلك في الطلب لتناسبكم المركبة والتوقفات.",
          ],
        },
        {
          h: "الوثائق",
          p: [
            "يدخل الكويتيون وسائر مواطني الخليج السعودية بالهوية الوطنية، ويحتاج المقيمون في الكويت تأشيرة سعودية يتحققون منها في [منصة التأشيرات السعودية](https://ksavisa.sa/)، وقواعد الخروج من الكويت لدى [وزارة الداخلية الكويتية](https://www.moi.gov.kw/). وتُحجز مواعيد العمرة عبر تطبيق نسك. وتقدم RideSaudi النقل فقط.",
          ],
        },
      ],
      table: {
        h: "من الكويت إلى مكة برًا",
        head: ["المرحلة", "المسافة", "مدة القيادة"],
        rows: [
          ["مطار الكويت الدولي إلى الرياض", "نحو 631 كم", "نحو 7 ساعات و15 دقيقة"],
          ["الرياض إلى مكة (الطريق 40)", "نحو 871 كم", "نحو 9 ساعات"],
          ["من الكويت إلى مكة إجمالًا", "نحو 1500 كم", "نحو 16 ساعة و20 دقيقة"],
          ["المنفذ", "النويصيب (الكويت) / الخفجي (السعودية)", ""],
          ["المصدر", "خرائط جوجل، مرحلتان فُحصتا في نوفمبر وديسمبر 2026 دون وقت الحدود؛ ويقدّرها موقع ويغو بنحو 1500 كم", ""],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل في طلب رحلة الكويت إلى مكة",
        items: [
          "عنوان الاستلام في الكويت، وفندقك في مكة",
          "تاريخ السفر وهل تريد المبيت في الرياض",
          "عدد الركاب وكبار السن أو الكراسي المتحركة والأمتعة",
          "جنسية كل راكب ووضع دخوله إلى السعودية",
          "تاريخ العودة وهل تمر بالمدينة المنورة",
        ],
      },
      faqs: [
        { q: "كم ساعة من الكويت إلى مكة بالسيارة؟", a: "نحو 16 ساعة و20 دقيقة قيادة لمسافة نحو 1500 كم، قبل وقت الحدود والصلوات والوجبات. وتقترب من 20 ساعة من الباب إلى الباب مرة واحدة، لذلك تبيت أغلب العائلات ليلة في الرياض." },
        { q: "ما المنفذ المستخدم من الكويت إلى السعودية؟", a: "منفذ النويصيب من الجانب الكويتي ومنفذ الخفجي من الجانب السعودي." },
        { q: "هل يمكن لعائلتين من الكويت السفر إلى مكة معًا؟", a: "نعم. يمكن أن تسير مركبتان معًا في عرض سعر واحد، أو تركب المجموعة الأكبر فانًا واحدًا." },
        { q: "هل رحلة الكويت إلى مكة حافلة مشتركة؟", a: "لا. هي مركبة خاصة مع سائق لمجموعتك فقط، ولا تشغّل RideSaudi حافلات ولا تبيع مقاعد." },
      ],
    },
  },
};

const bahrainToMakkah: ServicePage = {
  path: BAHRAIN_MAKKAH,
  parent: I,
  variant: "umrah",
  service: "crossborder",
  related: [`${X}/bahrain`, `${I}/bahrain-to-riyadh`, `${I}/riyadh-to-makkah`, `${UM}/miqat-transfers`, `${I}/makkah-to-madinah`, `${UM}/family-umrah-transport`, DOHA_MAKKAH, GMC, SUBURBAN],
  updated: U,
  copy: {
    en: {
      nav: "Bahrain to Makkah",
      title: "Bahrain to Makkah by Car over the Causeway",
      description: "Umrah by road from Bahrain to Makkah in a private car with a driver: about 1,345 km over the King Fahd Causeway, via Dammam and Riyadh, with the Miqat stop.",
      h1: "Bahrain to Makkah by private car for Umrah, over the King Fahd Causeway",
      eyebrow: "Cross-border Umrah · Bahrain → Makkah",
      answer: "Bahrain to Makkah is about 1,345 km by road and about 14 hours of driving before causeway time: about 474 km from Bahrain International Airport to Riyadh over the King Fahd Causeway, then 871 km on Route 40 to Makkah. It is the shortest road Umrah from the Gulf. RideSaudi arranges one private car with a driver for your party, with a stop at the Miqat of Qarn al-Manazil.",
      summary: "Umrah by road from Bahrain to Makkah, about 1,345 km over the King Fahd Causeway and via Riyadh.",
      sections: [
        {
          h: "The shortest Gulf road to Makkah",
          p: [
            "From Manama or Bahrain International Airport the road crosses the King Fahd Causeway to the Eastern Province, reaches Dammam after about 79 km and Riyadh after about 474 km, as on [Bahrain to Riyadh](services/intercity-transfers/bahrain-to-riyadh), then runs 871 km on Route 40 to Makkah. At about 1,345 km it is shorter than the trip from Doha, Kuwait or Dubai.",
          ],
        },
        {
          h: "The causeway queue",
          p: [
            "The causeway is the one part of the day you cannot plan to the minute: weekend evenings, Eid and the start of school holidays bring long queues. Leaving early in the morning midweek is usually smoothest. Notices are on the [King Fahd Causeway Authority](https://kfca.sa/) site.",
          ],
        },
        {
          h: "One day, with an early start",
          p: [
            "Fourteen hours of driving plus the causeway, prayers and meals can be done in one long day with an early start, or split with a night in Riyadh. Ihram is usually entered at Qarn al-Manazil at As-Sayl al-Kabir, about an hour before the Haram; confirm it with your scholar and tell us how long the stop should take.",
          ],
        },
        {
          h: "Documents",
          p: [
            "Bahraini nationals and other GCC citizens enter Saudi Arabia with their national ID; Bahrain residents need a Saudi visa, checked on the [Saudi visa portal](https://ksavisa.sa/). Umrah appointments are booked on Nusuk. RideSaudi provides transport only and does not issue visas or permits.",
          ],
        },
      ],
      table: {
        h: "Bahrain to Makkah by road",
        head: ["Leg", "Road distance", "Driving time"],
        rows: [
          ["Bahrain International Airport to Dammam", "About 79 km", "About 1 h 15 min"],
          ["Bahrain International Airport to Riyadh", "About 474 km", "About 4 h 55 min"],
          ["Riyadh to Makkah (Route 40)", "About 871 km", "About 9 h"],
          ["Bahrain to Makkah in total", "About 1,345 km", "About 14 h"],
          ["Source", "Google Maps, two legs checked Nov and Dec 2026, causeway time not included; Wego plans about 1,450 km", ""],
        ],
      },
      checklist: {
        h: "Include this in your Bahrain to Makkah enquiry",
        items: [
          "Pickup address in Bahrain, or Bahrain airport flight",
          "Makkah hotel and travel date",
          "One long day or a night in Riyadh",
          "Passengers, children and suitcases",
          "Each passenger's nationality and Saudi entry status",
        ],
      },
      faqs: [
        { q: "How far is Makkah from Bahrain by road?", a: "About 1,345 km from Bahrain International Airport, adding the 474 km to Riyadh and the 871 km from Riyadh to Makkah on Google Maps, before causeway time." },
        { q: "Can we drive from Bahrain to Makkah in one day?", a: "Yes, with an early start: about 14 hours of driving plus the causeway, prayers and meals. A night in Riyadh makes it easier for children and older travellers." },
        { q: "When is the King Fahd Causeway quietest for an Umrah trip?", a: "Usually early on a weekday morning. Weekend evenings, Eid and the start of school holidays bring the longest queues." },
        { q: "Is the Bahrain to Makkah car private?", a: "Yes. The vehicle and driver are for your party only; RideSaudi does not sell shared seats." },
      ],
    },
    ar: {
      nav: "من البحرين إلى مكة",
      title: "من البحرين إلى مكة بالسيارة عبر جسر الملك فهد",
      description: "عمرة برًا من البحرين إلى مكة بسيارة خاصة مع سائق: نحو 1345 كم عبر جسر الملك فهد والدمام والرياض، مع التوقف عند الميقات.",
      h1: "من البحرين إلى مكة المكرمة بسيارة خاصة للعمرة عبر جسر الملك فهد",
      eyebrow: "عمرة برية · البحرين ← مكة",
      answer: "تبلغ المسافة من البحرين إلى مكة نحو 1345 كم برًا، قرابة 14 ساعة قيادة قبل وقت الجسر: نحو 474 كم من مطار البحرين الدولي إلى الرياض عبر جسر الملك فهد، ثم 871 كم على الطريق 40 إلى مكة. وهي أقصر طريق بري للعمرة من الخليج. ترتب RideSaudi سيارة خاصة واحدة مع سائق لمجموعتك، مع توقف عند ميقات قرن المنازل.",
      summary: "العمرة برًا من البحرين إلى مكة، نحو 1345 كم عبر جسر الملك فهد والرياض.",
      sections: [
        {
          h: "أقصر طريق خليجي إلى مكة",
          p: [
            "من المنامة أو مطار البحرين الدولي يعبر الطريق جسر الملك فهد إلى المنطقة الشرقية، فيصل الدمام بعد نحو 79 كم والرياض بعد نحو 474 كم، كما في صفحة [من البحرين إلى الرياض](services/intercity-transfers/bahrain-to-riyadh)، ثم 871 كم على الطريق 40 إلى مكة. وبنحو 1345 كم هي أقصر من الرحلة من الدوحة أو الكويت أو دبي.",
          ],
        },
        {
          h: "طابور الجسر",
          p: [
            "الجسر هو الجزء الوحيد من اليوم الذي لا يمكن تخطيطه بالدقيقة: مساء نهاية الأسبوع والأعياد وبداية الإجازات المدرسية تشهد طوابير طويلة. والانطلاق صباحًا في منتصف الأسبوع أيسر عادة. والإعلانات على موقع [المؤسسة العامة لجسر الملك فهد](https://kfca.sa/).",
          ],
        },
        {
          h: "يوم واحد مع انطلاق مبكر",
          p: [
            "أربع عشرة ساعة قيادة مع الجسر والصلوات والوجبات يمكن قطعها في يوم طويل مع انطلاق مبكر، أو تقسيمها بمبيت في الرياض. ويكون الإحرام عادة من قرن المنازل في السيل الكبير، قبل الحرم بنحو ساعة؛ تأكد منه مع من تثق بعلمه وأخبرنا بمدة التوقف.",
          ],
        },
        {
          h: "الوثائق المطلوبة",
          p: [
            "يدخل البحرينيون وسائر مواطني الخليج السعودية بالهوية الوطنية، ويحتاج المقيمون في البحرين تأشيرة سعودية يتحققون منها في [منصة التأشيرات السعودية](https://ksavisa.sa/). وتُحجز مواعيد العمرة عبر تطبيق نسك. وتقدم RideSaudi النقل فقط ولا تصدر تأشيرات أو تصاريح.",
          ],
        },
      ],
      table: {
        h: "من البحرين إلى مكة برًا",
        head: ["المرحلة", "المسافة", "مدة القيادة"],
        rows: [
          ["مطار البحرين الدولي إلى الدمام", "نحو 79 كم", "نحو ساعة و15 دقيقة"],
          ["مطار البحرين الدولي إلى الرياض", "نحو 474 كم", "نحو 4 ساعات و55 دقيقة"],
          ["الرياض إلى مكة (الطريق 40)", "نحو 871 كم", "نحو 9 ساعات"],
          ["من البحرين إلى مكة إجمالًا", "نحو 1345 كم", "نحو 14 ساعة"],
          ["المصدر", "خرائط جوجل، مرحلتان فُحصتا في نوفمبر وديسمبر 2026 دون وقت الجسر؛ ويقدّرها موقع ويغو بنحو 1450 كم", ""],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل في طلب رحلة البحرين إلى مكة",
        items: [
          "عنوان الاستلام في البحرين، أو رحلتك إلى مطار البحرين",
          "فندقك في مكة وتاريخ السفر",
          "يوم واحد طويل أم مبيت في الرياض",
          "عدد الركاب والأطفال والحقائب",
          "جنسية كل راكب ووضع دخوله إلى السعودية",
        ],
      },
      faqs: [
        { q: "كم تبعد مكة عن البحرين برًا؟", a: "نحو 1345 كم من مطار البحرين الدولي، بجمع 474 كم إلى الرياض و871 كم من الرياض إلى مكة على خرائط جوجل، قبل وقت الجسر." },
        { q: "هل يمكن السفر من البحرين إلى مكة في يوم واحد؟", a: "نعم مع انطلاق مبكر: نحو 14 ساعة قيادة إضافة إلى الجسر والصلوات والوجبات. والمبيت في الرياض أيسر للأطفال وكبار السن." },
        { q: "متى يكون جسر الملك فهد أهدأ لرحلة العمرة؟", a: "عادة في الصباح الباكر من أيام الأسبوع. ومساء نهاية الأسبوع والأعياد وبداية الإجازات المدرسية تشهد أطول الطوابير." },
        { q: "هل سيارة البحرين إلى مكة خاصة؟", a: "نعم. المركبة والسائق لمجموعتك فقط، ولا تبيع RideSaudi مقاعد مشتركة." },
      ],
    },
  },
};

export const gulfUmrahPages: ServicePage[] = [dubaiToMakkah, dohaToMakkah, kuwaitToMakkah, bahrainToMakkah];

type L = Record<Locale, string>;
/** Sentences added to the last paragraph of an existing page's last section, so readers and Google reach the new pages. */
const links: { path: string; text: L }[] = [
  {
    path: `${X}/uae`,
    text: {
      en: "Going on to Umrah? See [Dubai to Makkah by private car](services/intercity-transfers/dubai-to-makkah).",
      ar: "متجه إلى العمرة؟ راجع [من دبي إلى مكة بسيارة خاصة](services/intercity-transfers/dubai-to-makkah).",
    },
  },
  {
    path: `${I}/dubai-to-riyadh`,
    text: {
      en: "If Riyadh is the first night of an Umrah trip, the whole road is on [Dubai to Makkah](services/intercity-transfers/dubai-to-makkah).",
      ar: "وإن كانت الرياض أول ليلة في رحلة عمرة فالطريق كاملًا في صفحة [من دبي إلى مكة](services/intercity-transfers/dubai-to-makkah).",
    },
  },
  {
    path: `${X}/qatar`,
    text: {
      en: "For Umrah by road, see [Doha to Makkah via Salwa](services/intercity-transfers/doha-to-makkah).",
      ar: "وللعمرة برًا راجع [من الدوحة إلى مكة عبر سلوى](services/intercity-transfers/doha-to-makkah).",
    },
  },
  {
    path: `${I}/doha-to-riyadh`,
    text: {
      en: "Continuing to Makkah for Umrah? See [Doha to Makkah](services/intercity-transfers/doha-to-makkah).",
      ar: "تكمل إلى مكة للعمرة؟ راجع [من الدوحة إلى مكة](services/intercity-transfers/doha-to-makkah).",
    },
  },
  {
    path: `${X}/kuwait`,
    text: {
      en: "For Umrah by road, see [Kuwait to Makkah by private car](services/intercity-transfers/kuwait-to-makkah).",
      ar: "وللعمرة برًا راجع [من الكويت إلى مكة بسيارة خاصة](services/intercity-transfers/kuwait-to-makkah).",
    },
  },
  {
    path: `${I}/kuwait-to-riyadh`,
    text: {
      en: "Continuing to Makkah for Umrah? See [Kuwait to Makkah](services/intercity-transfers/kuwait-to-makkah).",
      ar: "تكمل إلى مكة للعمرة؟ راجع [من الكويت إلى مكة](services/intercity-transfers/kuwait-to-makkah).",
    },
  },
  {
    path: `${X}/bahrain`,
    text: {
      en: "For Umrah by road, see [Bahrain to Makkah over the causeway](services/intercity-transfers/bahrain-to-makkah).",
      ar: "وللعمرة برًا راجع [من البحرين إلى مكة عبر الجسر](services/intercity-transfers/bahrain-to-makkah).",
    },
  },
  {
    path: `${I}/bahrain-to-riyadh`,
    text: {
      en: "Continuing to Makkah for Umrah? See [Bahrain to Makkah](services/intercity-transfers/bahrain-to-makkah).",
      ar: "تكمل إلى مكة للعمرة؟ راجع [من البحرين إلى مكة](services/intercity-transfers/bahrain-to-makkah).",
    },
  },
  {
    path: `${I}/riyadh-to-makkah`,
    text: {
      en: "Families driving from the Gulf use this road for the last day: see [Dubai](services/intercity-transfers/dubai-to-makkah), [Doha](services/intercity-transfers/doha-to-makkah), [Kuwait](services/intercity-transfers/kuwait-to-makkah) and [Bahrain](services/intercity-transfers/bahrain-to-makkah) to Makkah.",
      ar: "وتستخدم العائلات القادمة من الخليج هذا الطريق في اليوم الأخير: راجع الرحلات إلى مكة من [دبي](services/intercity-transfers/dubai-to-makkah) و[الدوحة](services/intercity-transfers/doha-to-makkah) و[الكويت](services/intercity-transfers/kuwait-to-makkah) و[البحرين](services/intercity-transfers/bahrain-to-makkah).",
    },
  },
  {
    path: "services/cross-border-transfers",
    text: {
      en: "For Umrah by road from the Gulf, see [Dubai](services/intercity-transfers/dubai-to-makkah), [Doha](services/intercity-transfers/doha-to-makkah), [Kuwait](services/intercity-transfers/kuwait-to-makkah) and [Bahrain](services/intercity-transfers/bahrain-to-makkah) to Makkah.",
      ar: "وللعمرة برًا من الخليج راجع الرحلات إلى مكة من [دبي](services/intercity-transfers/dubai-to-makkah) و[الدوحة](services/intercity-transfers/doha-to-makkah) و[الكويت](services/intercity-transfers/kuwait-to-makkah) و[البحرين](services/intercity-transfers/bahrain-to-makkah).",
    },
  },
  {
    path: UM,
    text: {
      en: "Coming by road from the Gulf? See [Dubai](services/intercity-transfers/dubai-to-makkah), [Doha](services/intercity-transfers/doha-to-makkah), [Kuwait](services/intercity-transfers/kuwait-to-makkah) and [Bahrain](services/intercity-transfers/bahrain-to-makkah) to Makkah.",
      ar: "قادم برًا من الخليج؟ راجع الرحلات إلى مكة من [دبي](services/intercity-transfers/dubai-to-makkah) و[الدوحة](services/intercity-transfers/doha-to-makkah) و[الكويت](services/intercity-transfers/kuwait-to-makkah) و[البحرين](services/intercity-transfers/bahrain-to-makkah).",
    },
  },
];

export function applyGulfUmrah(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`gulf-umrah-2026-12-17: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[secs.length - 1];
      if (!s) throw new Error(`gulf-umrah-2026-12-17: no section on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const target of NEW) if (a.text.en.includes(target) && !p.related.includes(target)) p.related.push(target);
  }
}
