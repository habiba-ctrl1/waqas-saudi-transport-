import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Makkah to Dammam, added 14 Dec 2026. Evidence: Search Console 28 days to 11 Dec, "makkah to dammam" 14 impressions
 * at position 60 with no page for this direction (only Dammam to Makkah existed and ranked for it). The return leg is a
 * different trip: no miqat, a pickup from a hotel near the Haram, Zamzam and shopping in the boot, and a family that is
 * tired after Umrah, so it gets its own page rather than a paragraph on the outbound one.
 *
 * Distance: the same road as Dammam to Makkah (growth-2026-12-04.ts, Google Maps, 4 Dec 2026): about 1,279 km via
 * Riyadh on Route 40, about 12 h 47 min of driving before stops. No prices, no seat counts beyond the fleet pages.
 */
const U = "2026-12-14";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const UM = `${S}/umrah-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const MAKKAH_DAMMAM = `${I}/makkah-to-dammam`;

export const makkahToDammam: ServicePage = {
  path: MAKKAH_DAMMAM,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${I}/dammam-to-makkah`, `${I}/makkah-to-riyadh`, `${I}/riyadh-to-dammam`, `${I}/makkah-to-madinah`, `${C}/makkah`, `${C}/dammam`, `${UM}/family-umrah-transport`, SUBURBAN, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Makkah to Dammam",
      title: "Makkah to Dammam by Car: 1,279 km with a Driver",
      description: "Makkah to Dammam is about 1,279 km via Riyadh, close to 13 hours of driving. Private SUV with a driver, hotel to your door after Umrah. Quote on WhatsApp.",
      h1: "Makkah to Dammam by private car: home to the Eastern Province after Umrah",
      eyebrow: "Intercity · Makkah → Dammam",
      answer: "Makkah to Dammam is about 1,279 km by road via Riyadh, close to 13 hours of driving before stops (Google Maps, same road as Dammam to Makkah, December 2026). A private car takes the family from the Makkah hotel to the front door in Dammam, Al Khobar, Dhahran or Jubail with all the bags, in one long day or with a night in Riyadh. The quotation is per vehicle.",
      summary: "The drive home from Makkah to Dammam after Umrah, about 1,279 km via Riyadh, by private SUV with a driver.",
      sections: [
        {
          h: "Why the return trip needs its own plan",
          p: [
            "Going to Makkah, the plan is built around the miqat. Coming home, it is built around a tired family and a heavier car: Zamzam cartons, dates, gifts and the shopping from the last days in Makkah. Tell us roughly how many boxes and suitcases you will have on the way back, not the way out, so the vehicle is chosen for the return load.",
            "The other difference is the start. Pickups near the Haram depend on prayer times and on which roads are open to cars that day, so give the hotel name and agree a time that is clear of the prayer you want to attend before leaving.",
          ],
        },
        {
          h: "The road: east to Riyadh, then on to the Gulf",
          p: [
            "The usual line leaves Makkah towards Taif and As-Sayl al-Kabir, crosses the Najd plateau to Riyadh and continues east on Route 40 to Dammam, about 1,279 km in all. The second half is the same road as [Riyadh to Dammam](services/intercity-transfers/riyadh-to-dammam), and the first half is [Makkah to Riyadh](services/intercity-transfers/makkah-to-riyadh). The driver picks the line on the day based on traffic and road works.",
          ],
        },
        {
          h: "One long day or a night in Riyadh",
          p: [
            "Close to 13 hours of driving becomes 15 hours or more with prayers and meals. Families with small children or elderly parents often stop for a night in Riyadh and finish the trip the next morning; the same car and driver wait for you. Others leave Makkah after Fajr and arrive late the same evening. Say which you prefer, and for a single long day the quotation states how the driver's rest is handled.",
          ],
        },
        {
          h: "Which vehicle for the trip home",
          p: [
            "Because the return load is the larger one, families usually ask for a [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver), whose longer body keeps more boxes behind the last row, or a [GMC Yukon](fleet/gmc-yukon-with-driver). A [Hyundai Staria](fleet/hyundai-staria-with-driver) suits a large family that wants to stay in one vehicle. The quotation confirms the vehicle available for your date.",
          ],
        },
        {
          h: "Booked both ways, or coming home from Madinah",
          p: [
            "If you have not left yet, send the outbound and the return in one enquiry: [Dammam to Makkah](services/intercity-transfers/dammam-to-makkah) on the way out, this page on the way back. If your trip ends with a visit to Madinah, the drive home starts there instead; ask for Madinah to Dammam in the same enquiry, or add [Makkah to Madinah](services/intercity-transfers/makkah-to-madinah) between the two.",
          ],
        },
      ],
      table: {
        h: "Makkah to Dammam: distance and time by road",
        head: ["Leg", "Road distance and time"],
        rows: [
          ["Makkah to Dammam, whole trip via Riyadh", "About 1,279 km, about 12 h 47 min of driving before stops"],
          ["Makkah to Riyadh (first half)", "See Makkah to Riyadh"],
          ["Riyadh to Dammam (second half)", "About 410 km on Route 40"],
          ["Source", "Google Maps, Dammam to Masjid al-Haram on the same road, usual traffic, no stops, read 4 Dec 2026"],
        ],
      },
      checklist: {
        h: "Include this in your Makkah to Dammam enquiry",
        items: [
          "Makkah hotel name and the time you want to leave",
          "Drop-off address in Dammam, Al Khobar, Dhahran or Jubail",
          "One long day, or a night in Riyadh",
          "Adults, children and anyone who needs walking help or a wheelchair",
          "Suitcases, Zamzam cartons and other boxes on the way back",
          "Whether you also need the outbound trip or a Madinah leg",
        ],
      },
      faqs: [
        { q: "How far is Makkah from Dammam by road?", a: "About 1,279 km via Riyadh, close to 13 hours of driving before stops." },
        { q: "Can we stop for the night in Riyadh?", a: "Yes. Ask for it in the enquiry; the same car and driver continue with you the next morning." },
        { q: "Will the car take our Zamzam and shopping boxes?", a: "Tell us how many boxes and suitcases you will have on the way back. The vehicle is chosen for that load and confirmed in the quotation." },
        { q: "Can you pick us up from a hotel next to the Haram?", a: "Yes, from the hotel or as near to it as the traffic arrangements allow that day. Agree a time clear of the prayer you want to attend." },
        { q: "Can you also drive us from Dammam to Makkah?", a: "Yes. Send both directions in one enquiry and they are quoted together; see Dammam to Makkah." },
      ],
    },
    ar: {
      nav: "مكة إلى الدمام",
      title: "من مكة إلى الدمام بالسيارة: 1279 كم مع سائق",
      description: "المسافة من مكة المكرمة إلى الدمام نحو 1279 كم عبر الرياض، قرابة 13 ساعة قيادة. سيارة خاصة مع سائق من فندقك في مكة إلى باب بيتك بعد العمرة. عرض السعر على واتساب.",
      h1: "من مكة المكرمة إلى الدمام بسيارة خاصة: العودة إلى الشرقية بعد العمرة",
      eyebrow: "بين المدن · مكة ← الدمام",
      answer: "المسافة من مكة المكرمة إلى الدمام نحو 1279 كم بالطريق عبر الرياض، أي قرابة 13 ساعة قيادة قبل التوقفات (خرائط جوجل، الطريق نفسه من الدمام إلى مكة، ديسمبر 2026). والسيارة الخاصة تنقل العائلة من فندقها في مكة إلى باب البيت في الدمام أو الخبر أو الظهران أو الجبيل مع كل الحقائب، في يوم طويل واحد أو مع مبيت في الرياض. ويكون عرض السعر للمركبة.",
      summary: "طريق العودة من مكة المكرمة إلى الدمام بعد العمرة، نحو 1279 كم عبر الرياض، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "لماذا تحتاج رحلة العودة خطة خاصة بها",
          p: [
            "في الذهاب إلى مكة تُبنى الخطة حول الميقات. أما في العودة فتُبنى حول عائلة متعبة وسيارة أثقل: كراتين ماء زمزم والتمور والهدايا ومشتريات الأيام الأخيرة في مكة. أخبرنا بعدد الكراتين والحقائب التقريبي في طريق العودة لا في الذهاب، لتُختار المركبة على حمولة العودة.",
            "والفرق الآخر هو نقطة الانطلاق. فالاستلام قرب الحرم يتأثر بأوقات الصلاة وبالطرق المفتوحة للسيارات في ذلك اليوم، فأرسل اسم الفندق واتفق على وقت بعيد عن الصلاة التي تريد أداءها قبل المغادرة.",
          ],
        },
        {
          h: "الطريق: شرقًا إلى الرياض ثم إلى الخليج",
          p: [
            "يخرج الطريق المعتاد من مكة نحو الطائف والسيل الكبير، ويعبر هضبة نجد إلى الرياض، ثم يكمل شرقًا على طريق 40 إلى الدمام، بمجموع نحو 1279 كم. والنصف الثاني هو الطريق نفسه في صفحة [من الرياض إلى الدمام](services/intercity-transfers/riyadh-to-dammam)، والنصف الأول في صفحة [من مكة إلى الرياض](services/intercity-transfers/makkah-to-riyadh). ويختار السائق المسار في يومه بحسب الحركة وأعمال الطرق.",
          ],
        },
        {
          h: "يوم طويل واحد أم مبيت في الرياض",
          p: [
            "قرابة 13 ساعة قيادة تصبح 15 ساعة أو أكثر مع الصلوات والوجبات. لذلك تبيت كثير من العائلات التي معها أطفال صغار أو كبار سن ليلة في الرياض وتكمل صباح اليوم التالي، والسيارة والسائق نفساهما بانتظاركم. ويفضّل آخرون الخروج من مكة بعد الفجر والوصول مساء اليوم نفسه. اذكر ما تفضّله، وفي اليوم الطويل الواحد يوضح عرض السعر كيف تُرتَّب راحة السائق.",
          ],
        },
        {
          h: "أي مركبة لرحلة العودة",
          p: [
            "لأن حمولة العودة هي الأكبر، تطلب العائلات غالبًا [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) لأن هيكلها الأطول يتسع لكراتين أكثر خلف الصف الأخير، أو [جمس يوكن](fleet/gmc-yukon-with-driver). وتناسب [هيونداي ستاريا](fleet/hyundai-staria-with-driver) العائلة الكبيرة التي تريد البقاء في مركبة واحدة. وتُؤكَّد المركبة المتاحة لتاريخك في عرض السعر.",
          ],
        },
        {
          h: "حجز الاتجاهين معًا، أو العودة من المدينة",
          p: [
            "إن لم تسافر بعد فأرسل الذهاب والعودة في طلب واحد: [من الدمام إلى مكة](services/intercity-transfers/dammam-to-makkah) في الذهاب، وهذه الصفحة في العودة. وإن كانت رحلتك تنتهي بزيارة المدينة المنورة فطريق العودة يبدأ منها؛ اطلب من المدينة إلى الدمام في الطلب نفسه، أو أضف [من مكة إلى المدينة](services/intercity-transfers/makkah-to-madinah) بين الرحلتين.",
          ],
        },
      ],
      table: {
        h: "من مكة إلى الدمام: المسافة والزمن بالطريق",
        head: ["المرحلة", "المسافة والزمن بالطريق"],
        rows: [
          ["من مكة إلى الدمام، الرحلة كاملة عبر الرياض", "نحو 1279 كم، قرابة 12 ساعة و47 دقيقة قيادة قبل التوقفات"],
          ["من مكة إلى الرياض (النصف الأول)", "راجع صفحة من مكة إلى الرياض"],
          ["من الرياض إلى الدمام (النصف الثاني)", "نحو 410 كم على طريق 40"],
          ["المصدر", "خرائط جوجل، من الدمام إلى المسجد الحرام على الطريق نفسه، حركة معتادة دون توقف، قراءة 4 ديسمبر 2026"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب مكة إلى الدمام",
        items: [
          "اسم فندقك في مكة ووقت المغادرة الذي تريده",
          "عنوان الوصول في الدمام أو الخبر أو الظهران أو الجبيل",
          "يوم طويل واحد أم مبيت في الرياض",
          "البالغون والأطفال ومن يحتاج مساعدة في المشي أو كرسيًا متحركًا",
          "الحقائب وكراتين زمزم والصناديق الأخرى في طريق العودة",
          "هل تحتاج أيضًا رحلة الذهاب أو مرحلة إلى المدينة",
        ],
      },
      faqs: [
        { q: "كم المسافة من مكة إلى الدمام بالسيارة؟", a: "نحو 1279 كم عبر الرياض، أي قرابة 13 ساعة قيادة قبل التوقفات." },
        { q: "هل يمكننا المبيت ليلة في الرياض؟", a: "نعم. اطلب ذلك في طلبك، وتكمل معكم السيارة والسائق نفساهما صباح اليوم التالي." },
        { q: "هل تتسع السيارة لكراتين زمزم والمشتريات؟", a: "أخبرنا بعدد الكراتين والحقائب في طريق العودة. وتُختار المركبة على هذه الحمولة وتُؤكَّد في عرض السعر." },
        { q: "هل تستلموننا من فندق قرب الحرم؟", a: "نعم، من الفندق أو أقرب نقطة تسمح بها تنظيمات السير في ذلك اليوم. واتفق على وقت بعيد عن الصلاة التي تريد أداءها." },
        { q: "هل توصلوننا أيضًا من الدمام إلى مكة؟", a: "نعم. أرسل الاتجاهين في طلب واحد ويُسعَّران معًا؛ راجع صفحة من الدمام إلى مكة." },
      ],
    },
  },
};

/** Reciprocal links so the new page is reachable from the pages Google already crawls in this cluster. */
const links: { path: string; section: number; text: Record<Locale, string> }[] = [
  {
    path: `${I}/dammam-to-makkah`,
    section: 0,
    text: {
      en: "For the drive home, see [Makkah to Dammam](services/intercity-transfers/makkah-to-dammam), planned around the heavier return load.",
      ar: "ولطريق العودة راجع [من مكة إلى الدمام](services/intercity-transfers/makkah-to-dammam)، المخطط على حمولة العودة الأثقل.",
    },
  },
  {
    path: `${C}/makkah`,
    section: 0,
    text: {
      en: "Families from the Eastern Province can book the whole road home: [Makkah to Dammam by private car](services/intercity-transfers/makkah-to-dammam).",
      ar: "ويمكن لعائلات المنطقة الشرقية حجز طريق العودة كاملًا: [من مكة إلى الدمام بسيارة خاصة](services/intercity-transfers/makkah-to-dammam).",
    },
  },
  {
    path: `${C}/dammam`,
    section: 0,
    text: {
      en: "Coming back from Umrah? See [Makkah to Dammam](services/intercity-transfers/makkah-to-dammam).",
      ar: "عائد من العمرة؟ راجع [من مكة إلى الدمام](services/intercity-transfers/makkah-to-dammam).",
    },
  },
];

export function applyMakkahToDammam(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`makkah-to-dammam: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`makkah-to-dammam: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!p.related.includes(MAKKAH_DAMMAM)) p.related.push(MAKKAH_DAMMAM);
  }
}
