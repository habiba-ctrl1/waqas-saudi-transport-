import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Doha to Dammam / Al Khobar, 2026-12-20 (inbound Qatar → Eastern Province).
 *
 * Why a page of its own: the Eastern Province is the nearest large Saudi destination from Qatar, and the trip is
 * searched from the Qatar side. On 20 Dec 2026 the SERP for "Doha to Dammam private car with driver" showed dedicated
 * Doha → Dammam pages from Daytrip (doha-qa/dammam-sa, plus a Doha airport variant), Transfeero and taxiserviceksa.com
 * (/routes/doha-dammam). RideSaudi only mentioned this direction in one sentence of dammam-to-doha. The page is written
 * from the arrival side (pickup in Doha or at Hamad International Airport, entry at Salwa, Eastern Province drop-off),
 * so it repeats neither dammam-to-doha (outbound) nor doha-to-riyadh (different destination and road).
 *
 * Distances: Google Maps, fastest suggested route, read 20 Dec 2026 (Al Khobar, Dammam, DMM) and 4 Dec 2026
 * (Al Hofuf, from doha-to-riyadh), border time excluded. Dhahran was left out: Maps placed the "Dhahran" pin south of
 * Al Khobar and returned a shorter figure that would mislead.
 */

const U = "2026-12-20";
const I = "services/intercity-transfers";
const X = "services/cross-border-transfers";
const A = "services/airport-transfers";
const C = "services/city-transport";
const STARIA = "fleet/hyundai-staria-with-driver";
const GMC = "fleet/gmc-yukon-with-driver";
const PATH = `${I}/doha-to-dammam`;

const SRC: Record<Locale, string> = {
  en: "Google Maps, fastest suggested route, checked 20 Dec 2026 (Al Hofuf: 4 Dec 2026); border time not included",
  ar: "خرائط جوجل، أسرع مسار مقترح، تحقق في 20 ديسمبر 2026 (الهفوف: 4 ديسمبر 2026)؛ دون وقت المنفذ",
};

export const dohaToDammam: ServicePage = {
  path: PATH,
  parent: `${X}/qatar`,
  variant: "default",
  service: "crossborder",
  related: [`${I}/dammam-to-doha`, `${I}/doha-to-riyadh`, `${X}/qatar`, `${A}/dammam-airport`, `${C}/al-khobar`, `${C}/dammam`, STARIA, GMC],
  updated: U,
  copy: {
    en: {
      nav: "Doha to Dammam & Khobar",
      title: "Doha to Dammam & Khobar by Private Car: 341 km",
      description: "Private car with driver from Doha or Hamad International Airport to Al Khobar, Dammam or King Fahd Airport via Abu Samra and Salwa, about 340 km. Written quote.",
      h1: "Doha and Hamad airport to Dammam and Al Khobar by private car",
      eyebrow: "Cross-border · Doha → Eastern Province",
      answer: "RideSaudi arranges a private car with a driver from a Doha hotel, home or Hamad International Airport to Al Khobar, Dammam or King Fahd International Airport, leaving Qatar at Abu Samra and entering Saudi Arabia at Salwa. Google Maps gives about 338 km and 3 h 51 min from Hamad airport to Al Khobar, before border time. The car is for your party only and every trip is quoted in writing.",
      summary: "From Doha or Hamad International Airport to Al Khobar, Dammam and DMM airport via Salwa, about 340 km.",
      sections: [
        {
          h: "Pickup in Doha or at Hamad International Airport",
          p: [
            "Tell us where the trip starts: a hotel in West Bay, Lusail or The Pearl, a home address, or Hamad International Airport after you land. For an airport pickup, send the flight number and landing time so the start is planned around the arrival; how the driver meets you is confirmed in the quotation. Qatari exit rules are published by the [Qatar Ministry of Interior](https://portal.moi.gov.qa/).",
          ],
        },
        {
          h: "Abu Samra, Salwa and the road north to the coast",
          p: [
            "The road leaves Doha south-west to Abu Samra, Qatar's only land exit, and enters Saudi Arabia at Salwa. From there it runs north past Al Ahsa, about 274 km from Hamad airport, to the Gulf coast. Queues at the two posts change with the day, the hour and holidays, so we do not estimate a crossing time; if you have a meeting or a flight in the Eastern Province, leave margin. Every passenger needs the right to enter Saudi Arabia (Saudi ID, iqama with a valid re-entry visa, GCC national ID or a visa); check visitor eligibility on the [Saudi visa portal](https://ksavisa.sa/). RideSaudi arranges the road transport only and cannot confirm eligibility.",
          ],
        },
        {
          h: "Drop-off in Al Khobar, Dammam or at King Fahd International Airport",
          p: [
            "Give the exact Saudi address: a Corniche hotel or a home in [Al Khobar](services/city-transport/al-khobar), a compound or office in Dhahran, an address in [Dammam](services/city-transport/dammam), or [King Fahd International Airport](services/airport-transfers/dammam-airport) for an onward flight, about 359 km and 4 h 05 min from Hamad airport by road. Jubail or an Al Ahsa address can be quoted as the destination too.",
          ],
        },
        {
          h: "Going back to Qatar, and weekend round trips",
          p: [
            "If you are travelling both ways, put the return date in the same enquiry and both legs are quoted together; a same-day return or waiting time is quoted separately because the border makes the day hard to predict. If your trip starts on the Saudi side instead, see [Dammam and Al Khobar to Doha](services/intercity-transfers/dammam-to-doha). For Riyadh rather than the coast, see [Doha to Riyadh](services/intercity-transfers/doha-to-riyadh).",
          ],
        },
        {
          h: "Choosing the vehicle",
          p: [
            "A family with several suitcases usually asks for the [Hyundai Staria](fleet/hyundai-staria-with-driver), which takes 7 passengers and 10 or more bags; business travellers often ask for a [GMC Yukon](fleet/gmc-yukon-with-driver) or a premium sedan. Whether a specific vehicle and driver are permitted to cross is confirmed in your quotation, never assumed.",
          ],
        },
      ],
      table: {
        h: "Hamad International Airport to the Eastern Province by road",
        head: ["Route", "Road distance", "Driving time"],
        rows: [
          ["Hamad International Airport to Al Hofuf (Al Ahsa)", "About 274 km", "About 3 h 15 min"],
          ["Hamad International Airport to Al Khobar", "About 338 km", "About 3 h 51 min"],
          ["Hamad International Airport to Dammam", "About 341 km", "About 3 h 55 min"],
          ["Hamad International Airport to King Fahd International Airport (DMM)", "About 359 km", "About 4 h 05 min"],
          ["Source", SRC.en, ""],
        ],
      },
      checklist: {
        h: "Include this in your Doha to Dammam enquiry",
        items: [
          "Doha pickup address, or flight number and landing time at Hamad International Airport",
          "Drop-off address in Al Khobar, Dammam, Dhahran, or your DMM flight time",
          "Passengers, large bags and child seats",
          "Each passenger's nationality and Saudi entry status",
          "Return date to Doha, if you need one",
        ],
      },
      faqs: [
        { q: "How far is Doha from Al Khobar by road?", a: "About 338 km and 3 h 51 min of driving from Hamad International Airport on Google Maps (checked 20 Dec 2026), plus time at Abu Samra and Salwa." },
        { q: "Can you pick me up at Hamad International Airport and drive me to Dammam?", a: "Yes, you can request it. Send your flight number; Dammam is about 341 km from the airport, and the quotation confirms the vehicle and the partner permitted to cross." },
        { q: "Which border posts does the Doha to Dammam road use?", a: "Abu Samra on the Qatari side and Salwa on the Saudi side. It is the only land border between Qatar and Saudi Arabia." },
        { q: "Can I go from Doha straight to King Fahd International Airport for a flight?", a: "Yes. It is about 359 km from Hamad airport. Because the border time cannot be predicted, give your flight time and leave a wide margin." },
        { q: "Can I book Doha to Al Khobar and the return in one enquiry?", a: "Yes. Add the return date and time to the same request and both legs are quoted together." },
      ],
    },
    ar: {
      nav: "من الدوحة إلى الدمام والخبر",
      title: "من الدوحة إلى الدمام والخبر بسيارة خاصة: 341 كم",
      description: "سيارة خاصة مع سائق من الدوحة أو مطار حمد الدولي إلى الخبر أو الدمام أو مطار الملك فهد عبر أبو سمرة وسلوى، نحو 340 كم. عرض سعر مكتوب.",
      h1: "من الدوحة ومطار حمد إلى الدمام والخبر بسيارة خاصة",
      eyebrow: "عبر الحدود · الدوحة ← المنطقة الشرقية",
      answer: "ترتّب RideSaudi سيارة خاصة مع سائق من فندق أو منزل في الدوحة أو من مطار حمد الدولي إلى الخبر أو الدمام أو مطار الملك فهد الدولي، بالخروج من قطر عند أبو سمرة والدخول إلى السعودية عند سلوى. وتذكر خرائط جوجل نحو 338 كم و3 ساعات و51 دقيقة من مطار حمد إلى الخبر قبل وقت المنفذ. السيارة لمجموعتك وحدها، وتُسعَّر كل رحلة بعرض مكتوب.",
      summary: "من الدوحة أو مطار حمد الدولي إلى الخبر والدمام ومطار الملك فهد عبر سلوى، نحو 340 كم.",
      sections: [
        {
          h: "الاستلام من الدوحة أو من مطار حمد الدولي",
          p: [
            "أخبرنا من أين تبدأ الرحلة: فندق في الخليج الغربي أو لوسيل أو اللؤلؤة، أو عنوان منزل، أو مطار حمد الدولي بعد هبوط رحلتك. وعند الاستلام من المطار أرسل رقم الرحلة وموعد الوصول ليُخطَّط الانطلاق على أساسه، ويحدد عرض السعر طريقة لقاء السائق بك. وتنشر [وزارة الداخلية القطرية](https://portal.moi.gov.qa/) شروط الخروج من قطر.",
          ],
        },
        {
          h: "أبو سمرة وسلوى والطريق شمالًا إلى الساحل",
          p: [
            "يخرج الطريق من الدوحة جنوبًا غربًا إلى أبو سمرة، المنفذ البري الوحيد لقطر، ويدخل السعودية عند سلوى، ثم يتجه شمالًا مرورًا بالأحساء على بعد نحو 274 كم من مطار حمد حتى ساحل الخليج. ويتغير الانتظار في المنفذين بحسب اليوم والساعة والإجازات، فلا نقدّر زمنًا للعبور؛ وإن كان لديك اجتماع أو رحلة طيران في المنطقة الشرقية فاترك هامشًا كافيًا. ويحتاج كل راكب إلى حق دخول السعودية (هوية سعودية، أو إقامة مع تأشيرة خروج وعودة سارية، أو هوية خليجية، أو تأشيرة)، وتحقق من أهلية الزائر عبر [منصة التأشيرات السعودية](https://ksavisa.sa/). وتقتصر خدمة RideSaudi على ترتيب النقل البري، ولا يمكنها تأكيد الأهلية.",
          ],
        },
        {
          h: "التوصيل في الخبر أو الدمام أو مطار الملك فهد الدولي",
          p: [
            "أعطنا العنوان الدقيق في السعودية: فندق على الكورنيش أو منزل في [الخبر](services/city-transport/al-khobar)، أو مجمع سكني أو مكتب في الظهران، أو عنوان في [الدمام](services/city-transport/dammam)، أو [مطار الملك فهد الدولي](services/airport-transfers/dammam-airport) لرحلة لاحقة، وهو على بعد نحو 359 كم و4 ساعات و5 دقائق برًّا من مطار حمد. ويمكن تسعير الجبيل أو عنوان في الأحساء وجهةً أيضًا.",
          ],
        },
        {
          h: "العودة إلى قطر ورحلات نهاية الأسبوع",
          p: [
            "إن كنت تسافر في الاتجاهين فاكتب تاريخ العودة في الطلب نفسه ليُسعَّر المساران معًا؛ أما العودة في اليوم نفسه أو وقت الانتظار فيُسعَّران على حدة لأن المنفذ يجعل اليوم صعب التوقع. وإن كانت رحلتك تبدأ من الجانب السعودي فراجع [من الدمام والخبر إلى الدوحة](services/intercity-transfers/dammam-to-doha)، وإن كانت وجهتك الرياض لا الساحل فراجع [من الدوحة إلى الرياض](services/intercity-transfers/doha-to-riyadh).",
          ],
        },
        {
          h: "اختيار السيارة",
          p: [
            "تطلب العائلات التي معها حقائب كثيرة عادةً [هيونداي ستاريا](fleet/hyundai-staria-with-driver) التي تتسع لـ7 ركاب و10 حقائب أو أكثر، ويطلب رجال الأعمال غالبًا [جي إم سي يوكن](fleet/gmc-yukon-with-driver) أو سيدان فاخرة. ويؤكد عرض السعر أن السيارة والسائق المحددين مصرّح لهما بالعبور، ولا يُفترض ذلك مسبقًا.",
          ],
        },
      ],
      table: {
        h: "من مطار حمد الدولي إلى المنطقة الشرقية برًّا",
        head: ["المسار", "المسافة البرية", "مدة القيادة"],
        rows: [
          ["مطار حمد الدولي إلى الهفوف (الأحساء)", "نحو 274 كم", "نحو 3 ساعات و15 دقيقة"],
          ["مطار حمد الدولي إلى الخبر", "نحو 338 كم", "نحو 3 ساعات و51 دقيقة"],
          ["مطار حمد الدولي إلى الدمام", "نحو 341 كم", "نحو 3 ساعات و55 دقيقة"],
          ["مطار حمد الدولي إلى مطار الملك فهد الدولي (DMM)", "نحو 359 كم", "نحو 4 ساعات و5 دقائق"],
          ["المصدر", SRC.ar, ""],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب الدوحة إلى الدمام",
        items: [
          "عنوان الاستلام في الدوحة، أو رقم الرحلة وموعد الهبوط في مطار حمد الدولي",
          "عنوان التوصيل في الخبر أو الدمام أو الظهران، أو موعد رحلتك من مطار الدمام",
          "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال",
          "جنسية كل راكب وحالة دخوله إلى السعودية",
          "تاريخ العودة إلى الدوحة إن احتجت إليها",
        ],
      },
      faqs: [
        { q: "كم تبعد الدوحة عن الخبر برًّا؟", a: "نحو 338 كم و3 ساعات و51 دقيقة قيادة من مطار حمد الدولي بحسب خرائط جوجل (تحقق في 20 ديسمبر 2026)، يضاف إليها وقت منفذي أبو سمرة وسلوى." },
        { q: "هل يمكنكم استلامي من مطار حمد الدولي وإيصالي إلى الدمام؟", a: "نعم، يمكنك طلب ذلك. أرسل رقم رحلتك؛ تبعد الدمام نحو 341 كم عن المطار، ويؤكد عرض السعر السيارة والشريك المصرّح له بالعبور." },
        { q: "ما المنفذان على طريق الدوحة إلى الدمام؟", a: "أبو سمرة في الجانب القطري وسلوى في الجانب السعودي، وهو المنفذ البري الوحيد بين قطر والسعودية." },
        { q: "هل يمكنني الذهاب من الدوحة مباشرة إلى مطار الملك فهد الدولي للحاق برحلة؟", a: "نعم، المسافة نحو 359 كم من مطار حمد. ولأن وقت المنفذ لا يمكن توقعه، أرسل موعد رحلتك واترك هامشًا واسعًا." },
        { q: "هل يمكنني حجز رحلة الدوحة إلى الخبر والعودة في طلب واحد؟", a: "نعم. أضف تاريخ العودة ووقتها إلى الطلب نفسه ليُسعَّر المساران معًا." },
      ],
    },
  },
};

/** Existing pages that now link to the new page from their main content, and the Qatar hub's route list. */
const links: { path: string; section: number; text: Record<Locale, string> }[] = [
  {
    path: `${I}/dammam-to-doha`, section: -1,
    text: {
      en: "Starting in Qatar instead? See [Doha and Hamad airport to Dammam and Al Khobar](services/intercity-transfers/doha-to-dammam).",
      ar: "وإن كانت رحلتك تبدأ من قطر فراجع [من الدوحة ومطار حمد إلى الدمام والخبر](services/intercity-transfers/doha-to-dammam).",
    },
  },
  {
    path: `${I}/doha-to-riyadh`, section: 1,
    text: {
      en: "If the Eastern Province is your destination rather than Riyadh, see [Doha to Dammam and Al Khobar](services/intercity-transfers/doha-to-dammam).",
      ar: "وإن كانت وجهتك المنطقة الشرقية لا الرياض فراجع [من الدوحة إلى الدمام والخبر](services/intercity-transfers/doha-to-dammam).",
    },
  },
  {
    path: `${C}/al-khobar`, section: 0,
    text: {
      en: "Arriving from Qatar by road? See [Doha and Hamad airport to Al Khobar](services/intercity-transfers/doha-to-dammam).",
      ar: "وإن كنت قادمًا من قطر برًّا فراجع [من الدوحة ومطار حمد إلى الخبر](services/intercity-transfers/doha-to-dammam).",
    },
  },
];

const hubItem: Record<Locale, string> = {
  en: "[Doha and Hamad airport to Dammam and Al Khobar](services/intercity-transfers/doha-to-dammam)",
  ar: "[من الدوحة ومطار حمد إلى الدمام والخبر](services/intercity-transfers/doha-to-dammam)",
};

export function applyDohaToDammam(pages: ServicePage[]) {
  const get = (path: string) => {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`cross-border-2026-12-20: unknown page ${path}`);
    return p;
  };
  for (const b of links) {
    const p = get(b.path);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[b.section < 0 ? secs.length + b.section : b.section];
      if (!s) throw new Error(`cross-border-2026-12-20: no section ${b.section} on ${b.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${b.text[l]}`];
    }
    if (!p.related.includes(PATH)) p.related.push(PATH);
  }
  // Qatar hub: join the "Routes to Qatar" list (inbound routes are listed there too).
  const hub = get(`${X}/qatar`);
  for (const l of ["en", "ar"] as Locale[]) {
    const s = hub.copy[l].sections.find((x) => x.list && x.list.some((li) => li.includes("services/intercity-transfers/")));
    if (!s?.list) throw new Error(`cross-border-2026-12-20: no route list on ${X}/qatar/${l}`);
    s.list.push(hubItem[l]);
  }
  if (!hub.related.includes(PATH)) hub.related.push(PATH);
  // Dammam to Doha now has its own return page: one-way arrow, and its FAQ about the reverse trip points here.
  const out = get(`${I}/dammam-to-doha`);
  for (const l of ["en", "ar"] as Locale[]) out.copy[l].eyebrow = out.copy[l].eyebrow.replace("⇄", l === "ar" ? "←" : "→");
  // The cross-border hub lists every inbound route.
  const xh = get(X);
  if (!xh.related.includes(PATH)) xh.related.push(PATH);
}
