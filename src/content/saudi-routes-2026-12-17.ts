import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Saudi routes phase 6, 17 Dec 2026 (owner request: after cross-border, add routes within Saudi Arabia that people
 * search for).
 *
 * Why these five (Google autocomplete, gl=sa, 17 Dec 2026; none had a page):
 *  - "توصيل من مكة الى جازان", "من مكه الى جازان كم ساعه", "كداد من مكه الى جازان"
 *  - "من الرياض الى جازان سياره", "من الرياض الى جازان كم ساعه سياره", "riyadh to jazan distance"
 *  - "من مكة الى ابها بالسيارة", "من مكه الى ابها كم ساعه بالسياره"
 *  - "من الرياض الى الباحه بالسياره", "من الرياض الى الباحه كم ساعه بالسياره"
 *  - "من جدة الى القصيم سيارة", "من جده الى القصيم كم ساعه سياره"
 * All are long family trips with luggage: the whole-car customer, not a shared-seat one.
 *
 * Facts (approximate, never promised):
 *  - Roads General Authority via Sabq (30 Jul 2026) and Al-Watan (2 Aug 2026): five Riyadh to Jazan routes. Fastest
 *    Riyadh, Al-Rain, Bisha, Abha, Al-Darb, Jazan 1,107 km, about 11 h 35; via Wadi Al-Dawasir, Tathlith and Abha
 *    1,152 km; via Tathlith, Khamis Mushait and Al-Rith 1,198 km; via Taif, Al Baha and Abha 1,440 km; via Taif,
 *    Makkah, Al-Lith and Al-Qunfudhah 1,474 km.
 *  - Roads General Authority via Al-Madina (23 Jul 2026): Riyadh to Al Baha via Bisha about 877 km, about 9 hours;
 *    via Taif about 1,010 km, about 10 hours.
 *  - Khaleej Calculators: Makkah to Jazan about 720 km on the coastal road, 6 h 33 to 8 h of driving; Jeddah to
 *    Buraydah about 940 km via Madinah, 8 h 33 to 10 h 27. Rome2Rio: Jeddah to Buraidah 559.7 mi (about 900 km);
 *    Mecca to Abha 378.1 mi (about 608 km), 8 h 16.
 *  - This site's own pages: Taif to Abha 547 km (OpenStreetMap), Jeddah to Al Baha 387 to 394 km (Google Maps),
 *    Abha to Jazan about 200 km.
 * No prices, ratings, licences or permits are claimed.
 */

const U = "2026-12-17";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;
const UM = `${S}/umrah-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";
const TAHOE = "fleet/chevrolet-tahoe-with-driver";
const SEDAN = "fleet/sedan-with-driver";

export const RIYADH_JAZAN = `${I}/riyadh-to-jazan`;
export const MAKKAH_JAZAN = `${I}/makkah-to-jazan`;
export const MAKKAH_ABHA = `${I}/makkah-to-abha`;
export const RIYADH_BAHA = `${I}/riyadh-to-al-baha`;
export const JEDDAH_QASSIM = `${I}/jeddah-to-buraydah`;
const NEW = [RIYADH_JAZAN, MAKKAH_JAZAN, MAKKAH_ABHA, RIYADH_BAHA, JEDDAH_QASSIM];

const riyadhJazan: ServicePage = {
  path: RIYADH_JAZAN,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${C}/jazan`, `${I}/riyadh-to-abha`, `${I}/abha-to-jazan`, `${I}/riyadh-to-najran`, `${C}/riyadh`, `${C}/abha`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Riyadh to Jazan",
      title: "Riyadh to Jazan by Car: 1,107 km with a Driver",
      description: "Private car with a driver from Riyadh to Jazan: 1,107 km on the fastest road via Bisha and Abha, about 11.5 hours. One day or two with a night in Abha. Request a quotation.",
      h1: "Riyadh to Jazan by private car, via Bisha and Abha",
      eyebrow: "Intercity · Riyadh → Jazan",
      answer: "Riyadh to Jazan is 1,107 km on the fastest road, through Al-Rain, Bisha, Abha and Al-Darb, about 11 hours 35 minutes of driving before stops, according to the Roads General Authority (July 2026). RideSaudi arranges one private car with a driver for your family only, as one very long day or two days with a night in Abha, with the price quoted for the whole car before you travel.",
      summary: "A long private road journey from Riyadh to Jazan, usually split with a night in Abha.",
      sections: [
        {
          h: "Five roads, one clear fastest",
          p: [
            "The Roads General Authority lists five road routes between Riyadh and Jazan. The road through Bisha and Abha is both the shortest and the fastest, and it is the one quoted unless you ask for another. The coastal road through Makkah and Al-Qunfudhah only makes sense if you are stopping in Makkah on the way.",
          ],
        },
        {
          h: "One day or two",
          p: [
            "Eleven and a half hours at the wheel is a hard day before prayer, meals and fuel. Most families stop the night in Abha, which is cool in summer, and drive the last 200 km down the mountain to Jazan the next morning, as on [Abha to Jazan](services/intercity-transfers/abha-to-jazan). Ask for it in the enquiry and the quotation covers the overnight and the driver's rest.",
          ],
        },
        {
          h: "Who books this road",
          p: [
            "Families visiting relatives in Jazan for Eid or the school holidays, people moving house with more luggage than a flight allows, and visitors heading on to the Farasan Islands ferry. A flight is faster for one or two people with light bags; the car wins when the whole family and its luggage travel together.",
          ],
        },
        {
          h: "Quotation and the return",
          p: [
            "The car is reserved for your party only, and RideSaudi does not sell shared seats. The quotation names the vehicle, the route and any overnight, and the Jazan to Riyadh return can be requested in the same enquiry.",
          ],
        },
      ],
      table: {
        h: "Riyadh to Jazan: the five official road routes",
        head: ["Route", "Distance", "Driving time"],
        rows: [
          ["Al-Rain, Bisha, Abha, Al-Darb", "1,107 km", "About 11 h 35"],
          ["Wadi Al-Dawasir, Tathlith, Abha, Al-Darb", "1,152 km", "About 12 h"],
          ["Wadi Al-Dawasir, Tathlith, Khamis Mushait, Al-Rith", "1,198 km", "About 13 h"],
          ["Taif, Al Baha, Abha, Al-Darb", "1,440 km", "About 15 h"],
          ["Taif, Makkah, Al-Lith, Al-Qunfudhah", "1,474 km", "About 16 to 17 h"],
        ],
      },
      checklist: {
        h: "Include this in your Riyadh to Jazan enquiry",
        items: ["Direction, date and earliest departure time", "Exact pickup in Riyadh and address in Jazan", "Passengers, children and luggage", "One day, or a night in Abha", "Any stop on the way, such as Khamis Mushait", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Jazan from Riyadh by road?", a: "1,107 km on the fastest road via Bisha and Abha, according to the Roads General Authority. The other four routes run from 1,152 to 1,474 km." },
        { q: "How many hours is Riyadh to Jazan by car?", a: "About 11 hours 35 minutes of driving on the fastest road, before prayer, meal and fuel stops." },
        { q: "Can we stop overnight in Abha on the way to Jazan?", a: "Yes. Abha is on the fastest road, about 200 km before Jazan. Ask for the overnight in the enquiry." },
        { q: "Is the car shared with other passengers?", a: "No. The car is reserved for your party only and is quoted for the whole vehicle." },
        { q: "Can you bring us from Jazan back to Riyadh?", a: "Yes. You can request the return, or a one-way trip in that direction, in the same enquiry." },
      ],
    },
    ar: {
      nav: "الرياض إلى جازان",
      title: "من الرياض إلى جازان بالسيارة: 1107 كم مع سائق",
      description: "سيارة خاصة بسائق من الرياض إلى جازان: 1107 كم على أسرع طريق عبر بيشة وأبها، قرابة 11 ساعة ونصف. يوم واحد أو يومان مع مبيت في أبها. اطلب عرض سعر.",
      h1: "من الرياض إلى جازان بسيارة خاصة عبر بيشة وأبها",
      eyebrow: "بين المدن · من الرياض إلى جازان",
      answer: "تبعد الرياض عن جازان 1107 كم على أسرع طريق، عبر الرين وبيشة وأبها والدرب، بقرابة 11 ساعة و35 دقيقة قيادة قبل التوقفات، بحسب الهيئة العامة للطرق (يوليو 2026). وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، في يوم طويل جدًّا أو يومين مع مبيت في أبها، ويُحسب السعر للسيارة كاملة قبل السفر.",
      summary: "رحلة برية خاصة طويلة من الرياض إلى جازان، تُقسم عادةً بمبيت في أبها.",
      sections: [
        {
          h: "خمسة طرق وأسرعها واضح",
          p: [
            "تذكر الهيئة العامة للطرق خمسة مسارات برية بين الرياض وجازان. والطريق عبر بيشة وأبها هو الأقصر والأسرع معًا، وهو الذي يُبنى عليه عرض السعر ما لم تطلب غيره. أما الطريق الساحلي عبر مكة والقنفذة فلا يناسب إلا من سيتوقف في مكة.",
          ],
        },
        {
          h: "يوم واحد أم يومان",
          p: [
            "إحدى عشرة ساعة ونصف خلف المقود يوم شاق قبل احتساب الصلاة والطعام والوقود. وتبيت أغلب العائلات في أبها، وهي باردة صيفًا، ثم تنزل آخر 200 كم من الجبل إلى جازان صباح اليوم التالي، كما في صفحة [من أبها إلى جازان](services/intercity-transfers/abha-to-jazan). اطلب ذلك في الطلب، ويشمل عرض السعر المبيت وراحة السائق.",
          ],
        },
        {
          h: "من يطلب هذا الطريق",
          p: [
            "العائلات التي تزور أقاربها في جازان في العيد أو الإجازات المدرسية، ومن ينتقل بسكنه ومعه أمتعة أكثر مما يسمح به الطيران، والزوار المتجهون إلى عبّارة جزر فرسان. والطيران أسرع لشخص أو اثنين بحقائب خفيفة، أما السيارة فتتفوق حين تسافر العائلة كلها مع أمتعتها.",
          ],
        },
        {
          h: "عرض السعر والعودة",
          p: [
            "السيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة. ويذكر عرض السعر المركبة والطريق وأي مبيت، ويمكن طلب العودة من جازان إلى الرياض في الطلب نفسه.",
          ],
        },
      ],
      table: {
        h: "من الرياض إلى جازان: المسارات الرسمية الخمسة",
        head: ["المسار", "المسافة", "مدة القيادة"],
        rows: [
          ["الرين، بيشة، أبها، الدرب", "1107 كم", "قرابة 11 ساعة و35 دقيقة"],
          ["وادي الدواسر، تثليث، أبها، الدرب", "1152 كم", "قرابة 12 ساعة"],
          ["وادي الدواسر، تثليث، خميس مشيط، الريث", "1198 كم", "قرابة 13 ساعة"],
          ["الطائف، الباحة، أبها، الدرب", "1440 كم", "قرابة 15 ساعة"],
          ["الطائف، مكة، الليث، القنفذة", "1474 كم", "قرابة 16 إلى 17 ساعة"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب الرياض إلى جازان",
        items: ["الاتجاه والتاريخ وأبكر وقت للانطلاق", "عنوان الاستلام في الرياض والعنوان في جازان بدقة", "الركاب والأطفال والحقائب", "يوم واحد أم مبيت في أبها", "أي توقف في الطريق مثل خميس مشيط", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من الرياض إلى جازان بالسيارة؟", a: "1107 كم على أسرع طريق عبر بيشة وأبها بحسب الهيئة العامة للطرق، والمسارات الأربعة الأخرى بين 1152 و1474 كم." },
        { q: "كم ساعة من الرياض إلى جازان بالسيارة؟", a: "قرابة 11 ساعة و35 دقيقة قيادة على أسرع طريق، قبل توقفات الصلاة والطعام والوقود." },
        { q: "هل يمكن المبيت في أبها في الطريق إلى جازان؟", a: "نعم. أبها على أسرع طريق وقبل جازان بنحو 200 كم. اطلب المبيت في الطلب." },
        { q: "هل السيارة مشتركة مع ركاب آخرين؟", a: "لا. السيارة محجوزة لمجموعتك وحدها، والسعر يُحسب للمركبة كاملة." },
        { q: "هل تعيدوننا من جازان إلى الرياض؟", a: "نعم. يمكنك طلب العودة، أو رحلة باتجاه واحد من جازان، في الطلب نفسه." },
      ],
    },
  },
};

const makkahJazan: ServicePage = {
  path: MAKKAH_JAZAN,
  parent: I,
  variant: "umrah",
  service: "intercity",
  related: [`${C}/jazan`, `${C}/makkah`, `${I}/jeddah-to-jazan`, `${I}/jazan-to-jeddah`, `${UM}/family-umrah-transport`, `${I}/makkah-to-jeddah`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Makkah to Jazan",
      title: "Makkah to Jazan Private Car with Driver",
      description: "Private car with a driver from Makkah to Jazan after Umrah, or Jazan to Makkah: about 720 km on the coast road via Al-Lith and Al-Qunfudhah. Price agreed before you travel.",
      h1: "Makkah to Jazan by private car, down the Red Sea coast",
      eyebrow: "Intercity · Makkah ⇄ Jazan",
      answer: "Makkah to Jazan is about 720 km on the coastal road through Al-Lith, Al-Qunfudhah and Al-Shuqaiq, roughly 6.5 to 8 hours of driving before stops, according to Khaleej Calculators. RideSaudi arranges one private car with a driver for your family only, from your Makkah hotel to your door in Jazan, or the reverse for Umrah, with the price for the whole car agreed in writing before you travel.",
      summary: "A private car between Makkah and Jazan for families travelling to or from Umrah.",
      sections: [
        {
          h: "The road",
          p: [
            "From Makkah the road heads south-west to Al-Lith on the Red Sea, then follows the coast through Al-Qunfudhah and Al-Shuqaiq to Jazan. It is flat and hot most of the year. Breaks for prayer, meals and fuel are part of the day, and an early start avoids arriving late at night.",
          ],
        },
        {
          h: "Umrah from Jazan, and home again",
          p: [
            "Families from the Jazan region book this road in both directions: to Makkah for Umrah, and home after it. Coming north, pilgrims enter Ihram at the Miqat for their road before Makkah; ask your scholar which applies, and the driver stops where you need. A trip that adds Madinah can be quoted as one journey with [family Umrah transport](services/umrah-transport/family-umrah-transport).",
          ],
        },
        {
          h: "A written price instead of a roadside deal",
          p: [
            "Many people search for a kidad driver on this road. RideSaudi works differently: you send the date, passengers and luggage, and you get a written quotation for the whole car before you commit, with the vehicle named. The car is reserved for your party only, and RideSaudi does not sell shared seats.",
          ],
        },
        {
          h: "Vehicles and luggage",
          p: [
            "A sedan suits up to three or four passengers with light bags; a GMC Yukon or similar SUV or a Hyundai Staria suits families with Umrah luggage and Zamzam. Tell us the number of bags so the quotation names the right car.",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Makkah to Jazan enquiry",
        items: ["Direction and date", "Hotel in Makkah and address in Jazan", "Adults, children and elderly passengers", "Number of bags and Zamzam cartons", "Any stop on the way, such as Al-Qunfudhah", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Jazan from Makkah by road?", a: "About 720 km on the coastal road, according to Khaleej Calculators. Treat it as approximate; your exact pickup and address change it." },
        { q: "How many hours is Makkah to Jazan by car?", a: "About 6.5 to 8 hours of driving before prayer, meal and fuel stops." },
        { q: "Can you pick us up in Jazan and take us to Makkah for Umrah?", a: "Yes. You can request the journey in that direction, and the return after Umrah in the same enquiry." },
        { q: "Is the car shared with other passengers?", a: "No. The car is for your party only, and the price is for the whole vehicle." },
        { q: "Can we carry Zamzam in the car?", a: "Yes. Tell us how many cartons and bags so the quotation names a car with enough space." },
      ],
    },
    ar: {
      nav: "مكة إلى جازان",
      title: "توصيل خاص من مكة إلى جازان بسيارة مع سائق",
      description: "سيارة خاصة بسائق من مكة إلى جازان بعد العمرة، أو من جازان إلى مكة: نحو 720 كم على الطريق الساحلي عبر الليث والقنفذة. يُتفق على السعر قبل السفر.",
      h1: "من مكة إلى جازان بسيارة خاصة على ساحل البحر الأحمر",
      eyebrow: "بين المدن · مكة وجازان",
      answer: "تبعد مكة عن جازان نحو 720 كم على الطريق الساحلي عبر الليث والقنفذة والشقيق، بقرابة ست ساعات ونصف إلى ثماني ساعات قيادة قبل التوقفات بحسب حاسبات المسافات. وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، من فندقك في مكة إلى بابك في جازان أو العكس للعمرة، ويُتفق على سعر السيارة كاملة كتابيًا قبل السفر.",
      summary: "سيارة خاصة بين مكة وجازان للعائلات الذاهبة إلى العمرة أو العائدة منها.",
      sections: [
        {
          h: "الطريق",
          p: [
            "يتجه الطريق من مكة جنوبًا غربًا إلى الليث على البحر الأحمر، ثم يتبع الساحل عبر القنفذة والشقيق حتى جازان. وهو طريق مستوٍ وحار أغلب السنة. واستراحات الصلاة والطعام والوقود جزء من اليوم، والانطلاق المبكر يجنّبك الوصول في ساعة متأخرة.",
          ],
        },
        {
          h: "العمرة من جازان والعودة إليها",
          p: [
            "تطلب عائلات منطقة جازان هذا الطريق في الاتجاهين: إلى مكة للعمرة، وإلى البيت بعدها. وفي الطريق شمالًا يحرم المعتمر من ميقات طريقه قبل مكة؛ فاسأل من تثق بعلمه عن الميقات الذي يخصك، ويتوقف السائق حيث تحتاج. ويمكن تسعير رحلة تشمل المدينة المنورة رحلةً واحدة عبر [نقل العمرة للعائلات](services/umrah-transport/family-umrah-transport).",
          ],
        },
        {
          h: "سعر مكتوب بدل الاتفاق على الطريق",
          p: [
            "يبحث كثيرون عن كدّاد على هذا الطريق. أما RideSaudi فتعمل بطريقة مختلفة: ترسل التاريخ والركاب والأمتعة، ويصلك عرض سعر مكتوب للسيارة كاملة مع اسم المركبة قبل أن تلتزم. والسيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة.",
          ],
        },
        {
          h: "المركبات والأمتعة",
          p: [
            "السيارة الصغيرة تناسب ثلاثة أو أربعة ركاب بحقائب خفيفة، أما جمس يوكن أو ما يماثلها أو هيونداي ستاريا فتناسب العائلات مع أمتعة العمرة وماء زمزم. أخبرنا بعدد الحقائب ليذكر عرض السعر السيارة المناسبة.",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب مكة إلى جازان",
        items: ["الاتجاه والتاريخ", "الفندق في مكة والعنوان في جازان", "البالغون والأطفال وكبار السن", "عدد الحقائب وكراتين زمزم", "أي توقف في الطريق مثل القنفذة", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من مكة إلى جازان بالسيارة؟", a: "نحو 720 كم على الطريق الساحلي بحسب حاسبات المسافات، وهو رقم تقريبي يتغير بحسب مكان الاستلام والعنوان." },
        { q: "كم ساعة من مكة إلى جازان بالسيارة؟", a: "قرابة ست ساعات ونصف إلى ثماني ساعات قيادة، قبل توقفات الصلاة والطعام والوقود." },
        { q: "هل تستلموننا من جازان إلى مكة للعمرة؟", a: "نعم. يمكنك طلب الرحلة بهذا الاتجاه، وطلب العودة بعد العمرة في الطلب نفسه." },
        { q: "هل السيارة مشتركة مع ركاب آخرين؟", a: "لا. السيارة لمجموعتك وحدها، والسعر للمركبة كاملة." },
        { q: "هل يمكن حمل ماء زمزم في السيارة؟", a: "نعم. أخبرنا بعدد الكراتين والحقائب ليذكر عرض السعر سيارة تتسع لها." },
      ],
    },
  },
};

const makkahAbha: ServicePage = {
  path: MAKKAH_ABHA,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${C}/abha`, `${C}/makkah`, `${I}/taif-to-abha`, `${I}/jeddah-to-abha`, `${I}/abha-to-jeddah`, `${I}/makkah-to-taif`, `${C}/al-baha`, GMC, TAHOE],
  updated: U,
  copy: {
    en: {
      nav: "Makkah to Abha",
      title: "Makkah to Abha by Car via Taif and Al Baha",
      description: "Private car with a driver from Makkah to Abha after Umrah, through the cool mountain road via Taif and Al Baha: about 610 to 640 km, around 8 hours. Request a quotation.",
      h1: "Makkah to Abha by private car, through the Sarawat mountains",
      eyebrow: "Intercity · Makkah → Abha",
      answer: "Makkah to Abha is about 610 to 640 km by road, roughly 8 hours of driving before stops: Rome2Rio gives about 608 km and 8 hours 16 minutes, and the mountain road via Taif adds up to about 640 km. RideSaudi arranges one private car with a driver for your family only, from your Makkah hotel to Abha, often with a stop or a night in Al Baha on the way.",
      summary: "A private mountain road journey from Makkah to Abha, with Taif and Al Baha on the way.",
      sections: [
        {
          h: "After Umrah, up to the cool south",
          p: [
            "Many families finish Umrah and drive on to Abha, especially in summer, when the Asir highlands are far cooler than Makkah. The usual road climbs to Taif, about 90 km from Makkah, then runs south along the Sarawat mountains through Al Baha to Abha. That last stretch is the same road as [Taif to Abha](services/intercity-transfers/taif-to-abha), about 547 km.",
          ],
        },
        {
          h: "A stop in Al Baha",
          p: [
            "Al Baha sits roughly halfway, with forests and viewpoints, and makes a good lunch stop or overnight. Tell us if you want a night there or a few hours for sightseeing, and the quotation includes the waiting time or the overnight.",
          ],
        },
        {
          h: "Mountain driving and the right car",
          p: [
            "The road has long climbs and curves, and fog is common in the Asir and Al Baha highlands. A GMC Yukon, Chevrolet Tahoe or similar SUV gives elderly passengers and children more room and comfort on the climbs; a sedan suits small parties with light bags.",
          ],
        },
        {
          h: "Quotation and the return",
          p: [
            "The car is reserved for your party only, and RideSaudi does not sell shared seats. The quotation names the vehicle, the route and any stops. The return from Abha to Makkah or to Jeddah airport can be requested in the same enquiry.",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Makkah to Abha enquiry",
        items: ["Date and earliest departure time", "Hotel in Makkah and address in Abha or Khamis Mushait", "Adults, children and elderly passengers", "Bags and Zamzam cartons", "A stop or night in Taif or Al Baha", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Abha from Makkah by road?", a: "About 610 to 640 km. Rome2Rio gives about 608 km; the mountain road via Taif and Al Baha comes to about 640 km." },
        { q: "How many hours is Makkah to Abha by car?", a: "About 8 hours of driving before stops. With prayer, lunch and a break in Al Baha, plan a full day." },
        { q: "Can we stay a night in Al Baha on the way?", a: "Yes. Ask for the overnight in the enquiry and it is included in the quotation." },
        { q: "Can you take us from Abha to Jeddah airport afterwards?", a: "Yes. You can request Abha to Jeddah or to Makkah in the same enquiry." },
        { q: "Which car is best for the mountain road?", a: "A GMC Yukon, Tahoe or similar SUV for families; a sedan for up to three or four passengers with light bags." },
      ],
    },
    ar: {
      nav: "مكة إلى أبها",
      title: "من مكة إلى أبها بالسيارة عبر الطائف والباحة",
      description: "سيارة خاصة بسائق من مكة إلى أبها بعد العمرة، عبر الطريق الجبلي البارد مرورًا بالطائف والباحة: نحو 610 إلى 640 كم، قرابة 8 ساعات. اطلب عرض سعر.",
      h1: "من مكة إلى أبها بسيارة خاصة عبر جبال السروات",
      eyebrow: "بين المدن · من مكة إلى أبها",
      answer: "تبعد مكة عن أبها نحو 610 إلى 640 كم بالطريق، بقرابة 8 ساعات قيادة قبل التوقفات: يقدّرها روم تو ريو بنحو 608 كم و8 ساعات و16 دقيقة، ويصل الطريق الجبلي عبر الطائف إلى نحو 640 كم. وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، من فندقك في مكة إلى أبها، وكثيرًا ما تكون فيها استراحة أو مبيت في الباحة.",
      summary: "رحلة جبلية خاصة من مكة إلى أبها، والطائف والباحة على الطريق.",
      sections: [
        {
          h: "بعد العمرة إلى الجنوب البارد",
          p: [
            "تنهي عائلات كثيرة عمرتها ثم تتجه إلى أبها، خصوصًا في الصيف حين تكون مرتفعات عسير أبرد بكثير من مكة. ويصعد الطريق المعتاد إلى الطائف على بعد نحو 90 كم من مكة، ثم يتجه جنوبًا على جبال السروات عبر الباحة إلى أبها. وهذا الجزء الأخير هو طريق [الطائف إلى أبها](services/intercity-transfers/taif-to-abha) نفسه، بنحو 547 كم.",
          ],
        },
        {
          h: "التوقف في الباحة",
          p: [
            "تقع الباحة في منتصف الطريق تقريبًا، وفيها غابات ومطلات، فهي مناسبة لاستراحة الغداء أو المبيت. أخبرنا إن أردت ليلة فيها أو ساعات للتنزه، ويشمل عرض السعر وقت الانتظار أو المبيت.",
          ],
        },
        {
          h: "القيادة في الجبال والسيارة المناسبة",
          p: [
            "في الطريق صعود طويل ومنعطفات، والضباب شائع في مرتفعات عسير والباحة. وسيارة جمس يوكن أو شفروليه تاهو أو ما يماثلهما تمنح كبار السن والأطفال مساحة وراحة أكبر في الصعود، والسيارة الصغيرة تناسب المجموعات الصغيرة بحقائب خفيفة.",
          ],
        },
        {
          h: "عرض السعر والعودة",
          p: [
            "السيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة. ويذكر عرض السعر المركبة والطريق وأي توقفات. ويمكن طلب العودة من أبها إلى مكة أو إلى مطار جدة في الطلب نفسه.",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب مكة إلى أبها",
        items: ["التاريخ وأبكر وقت للانطلاق", "الفندق في مكة والعنوان في أبها أو خميس مشيط", "البالغون والأطفال وكبار السن", "الحقائب وكراتين زمزم", "استراحة أو مبيت في الطائف أو الباحة", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من مكة إلى أبها بالسيارة؟", a: "نحو 610 إلى 640 كم. يقدّرها روم تو ريو بنحو 608 كم، ويبلغ الطريق الجبلي عبر الطائف والباحة نحو 640 كم." },
        { q: "كم ساعة من مكة إلى أبها بالسيارة؟", a: "قرابة 8 ساعات قيادة قبل التوقفات. ومع الصلاة والغداء والاستراحة في الباحة خطط ليوم كامل." },
        { q: "هل يمكن المبيت ليلة في الباحة في الطريق؟", a: "نعم. اطلب المبيت في الطلب ويُضاف إلى عرض السعر." },
        { q: "هل توصلوننا من أبها إلى مطار جدة بعد ذلك؟", a: "نعم. يمكنك طلب الرحلة من أبها إلى جدة أو إلى مكة في الطلب نفسه." },
        { q: "ما أنسب سيارة للطريق الجبلي؟", a: "جمس يوكن أو تاهو أو ما يماثلهما للعائلات، والسيارة الصغيرة لثلاثة أو أربعة ركاب بحقائب خفيفة." },
      ],
    },
  },
};

const riyadhBaha: ServicePage = {
  path: RIYADH_BAHA,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${C}/al-baha`, `${I}/jeddah-to-al-baha`, `${I}/al-baha-to-jeddah`, `${I}/riyadh-to-abha`, `${I}/riyadh-to-taif`, `${C}/riyadh`, GMC, TAHOE],
  updated: U,
  copy: {
    en: {
      nav: "Riyadh to Al Baha",
      title: "Riyadh to Al Baha by Car: 877 km via Bisha",
      description: "Private car with a driver from Riyadh to Al Baha: 877 km via Bisha, about 9 hours, or 1,010 km via Taif. Summer trips to the Al Baha forests and villages. Request a quotation.",
      h1: "Riyadh to Al Baha by private car, via Bisha or Taif",
      eyebrow: "Intercity · Riyadh → Al Baha",
      answer: "Riyadh to Al Baha is about 877 km by road via Bisha, roughly 9 hours of driving, or about 1,010 km and 10 hours via Taif, according to the Roads General Authority (July 2026). RideSaudi arranges one private car with a driver for your family only, from your Riyadh address to your hotel or village in Al Baha, with the price for the whole car quoted before you travel.",
      summary: "A private road journey from Riyadh to the Al Baha highlands, via Bisha or Taif.",
      sections: [
        {
          h: "Two official roads",
          p: [
            "The Roads General Authority lists two main road routes. The road via Bisha is shorter and faster, at about 877 km and 9 hours. The road via Taif, at about 1,010 km and 10 hours, suits travellers who want a stop in Taif. The quotation is based on the Bisha road unless you ask for Taif.",
          ],
        },
        {
          h: "Why families make the trip",
          p: [
            "Al Baha's forests, terraced villages and cool summer weather make it a favourite summer escape from Riyadh's heat. Families with children and luggage for a week in the mountains often prefer one car door to door over a flight plus a hire car on arrival.",
          ],
        },
        {
          h: "Planning the day",
          p: [
            "Nine hours of driving is a full day with prayer, meals and fuel. Leave early to reach the mountain roads in daylight, as fog is common in the Al Baha highlands. A GMC Yukon, Chevrolet Tahoe or similar SUV is the usual choice for families.",
          ],
        },
        {
          h: "Quotation and the return",
          p: [
            "The car is reserved for your party only, and RideSaudi does not sell shared seats. The return to Riyadh, or onward legs to Abha or to Jeddah, as on [Al Baha to Jeddah](services/intercity-transfers/al-baha-to-jeddah), can be requested in the same enquiry.",
          ],
        },
      ],
      table: {
        h: "Riyadh to Al Baha: the two official road routes",
        head: ["Route", "Distance", "Driving time"],
        rows: [
          ["Via Bisha", "About 877 km", "About 9 h"],
          ["Via Taif", "About 1,010 km", "About 10 h"],
        ],
      },
      checklist: {
        h: "Include this in your Riyadh to Al Baha enquiry",
        items: ["Date and earliest departure time", "Riyadh pickup and hotel or village in Al Baha", "Passengers, children and luggage", "Bisha road or a stop in Taif", "Onward legs to Abha or Jeddah", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Al Baha from Riyadh by road?", a: "About 877 km via Bisha, or about 1,010 km via Taif, according to the Roads General Authority." },
        { q: "How many hours is Riyadh to Al Baha by car?", a: "About 9 hours of driving via Bisha, or about 10 hours via Taif, before stops." },
        { q: "Which road is quicker from Riyadh to Al Baha?", a: "The road via Bisha is shorter and faster. Choose Taif only if you want to stop there." },
        { q: "Can the same car take us on to Abha?", a: "Yes. You can request an onward leg to Abha or Jeddah, quoted with the rest of the trip." },
        { q: "Is the car shared with other passengers?", a: "No. The car is for your party only, and the price is for the whole vehicle." },
      ],
    },
    ar: {
      nav: "الرياض إلى الباحة",
      title: "من الرياض إلى الباحة بالسيارة: 877 كم عبر بيشة",
      description: "سيارة خاصة بسائق من الرياض إلى الباحة: 877 كم عبر بيشة بقرابة 9 ساعات، أو 1010 كم عبر الطائف. رحلات الصيف إلى غابات الباحة وقراها. اطلب عرض سعر.",
      h1: "من الرياض إلى الباحة بسيارة خاصة عبر بيشة أو الطائف",
      eyebrow: "بين المدن · من الرياض إلى الباحة",
      answer: "تبعد الرياض عن الباحة نحو 877 كم بالطريق عبر بيشة بقرابة 9 ساعات قيادة، أو نحو 1010 كم و10 ساعات عبر الطائف، بحسب الهيئة العامة للطرق (يوليو 2026). وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، من عنوانك في الرياض إلى فندقك أو قريتك في الباحة، ويُحسب سعر السيارة كاملة قبل السفر.",
      summary: "رحلة برية خاصة من الرياض إلى مرتفعات الباحة عبر بيشة أو الطائف.",
      sections: [
        {
          h: "طريقان رسميان",
          p: [
            "تذكر الهيئة العامة للطرق مسارين رئيسيين. الطريق عبر بيشة أقصر وأسرع، بنحو 877 كم و9 ساعات. والطريق عبر الطائف، بنحو 1010 كم و10 ساعات، يناسب من يريد التوقف في الطائف. ويُبنى عرض السعر على طريق بيشة ما لم تطلب الطائف.",
          ],
        },
        {
          h: "لماذا تختار العائلات هذه الرحلة",
          p: [
            "غابات الباحة وقراها المدرّجة وجوّها البارد صيفًا تجعلها من أحب وجهات الهروب من حر الرياض. والعائلات التي معها أطفال وأمتعة لأسبوع في الجبال تفضّل غالبًا سيارة واحدة من الباب إلى الباب على الطيران ثم استئجار سيارة عند الوصول.",
          ],
        },
        {
          h: "التخطيط ليوم السفر",
          p: [
            "تسع ساعات من القيادة يوم كامل مع الصلاة والطعام والوقود. وانطلق مبكرًا لتصل إلى الطرق الجبلية نهارًا، فالضباب شائع في مرتفعات الباحة. وسيارة جمس يوكن أو شفروليه تاهو أو ما يماثلهما هي الاختيار المعتاد للعائلات.",
          ],
        },
        {
          h: "عرض السعر والعودة",
          p: [
            "السيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة. ويمكن طلب العودة إلى الرياض، أو متابعة الطريق إلى أبها أو إلى جدة كما في صفحة [من الباحة إلى جدة](services/intercity-transfers/al-baha-to-jeddah)، في الطلب نفسه.",
          ],
        },
      ],
      table: {
        h: "من الرياض إلى الباحة: المساران الرسميان",
        head: ["المسار", "المسافة", "مدة القيادة"],
        rows: [
          ["عبر بيشة", "نحو 877 كم", "قرابة 9 ساعات"],
          ["عبر الطائف", "نحو 1010 كم", "قرابة 10 ساعات"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب الرياض إلى الباحة",
        items: ["التاريخ وأبكر وقت للانطلاق", "عنوان الاستلام في الرياض والفندق أو القرية في الباحة", "الركاب والأطفال والحقائب", "طريق بيشة أم التوقف في الطائف", "متابعة الطريق إلى أبها أو جدة", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من الرياض إلى الباحة بالسيارة؟", a: "نحو 877 كم عبر بيشة، أو نحو 1010 كم عبر الطائف، بحسب الهيئة العامة للطرق." },
        { q: "كم ساعة من الرياض إلى الباحة بالسيارة؟", a: "قرابة 9 ساعات قيادة عبر بيشة، أو قرابة 10 ساعات عبر الطائف، قبل التوقفات." },
        { q: "أي طريق أسرع من الرياض إلى الباحة؟", a: "الطريق عبر بيشة أقصر وأسرع. ولا تختر الطائف إلا إن أردت التوقف فيها." },
        { q: "هل تكمل السيارة نفسها بنا إلى أبها؟", a: "نعم. يمكنك طلب متابعة الطريق إلى أبها أو جدة، وتُسعَّر مع بقية الرحلة." },
        { q: "هل السيارة مشتركة مع ركاب آخرين؟", a: "لا. السيارة لمجموعتك وحدها، والسعر للمركبة كاملة." },
      ],
    },
  },
};

const jeddahQassim: ServicePage = {
  path: JEDDAH_QASSIM,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${C}/buraidah`, `${A}/qassim-airport`, `${I}/riyadh-to-buraydah`, `${I}/jeddah-to-madinah`, `${I}/madinah-to-hail`, `${C}/jeddah`, GMC, SEDAN],
  updated: U,
  copy: {
    en: {
      nav: "Jeddah to Qassim",
      title: "Jeddah to Qassim by Car via Madinah",
      description: "Private car with a driver from Jeddah to Buraydah, Unaizah and the Qassim region: about 900 to 940 km via Madinah, around 9 to 10 hours. Request a quotation.",
      h1: "Jeddah to Buraydah and Qassim by private car, via Madinah",
      eyebrow: "Intercity · Jeddah → Qassim",
      answer: "Jeddah to Buraydah is about 900 to 940 km by road via Madinah: Rome2Rio gives about 900 km and Khaleej Calculators about 940 km, with roughly 8.5 to 10.5 hours of driving before stops. RideSaudi arranges one private car with a driver for your party only, from Jeddah or King Abdulaziz Airport to Buraydah, Unaizah or anywhere in Qassim, with the price for the whole car quoted before you travel.",
      summary: "A private road journey from Jeddah to Buraydah and the Qassim region through Madinah.",
      sections: [
        {
          h: "The road through Madinah",
          p: [
            "The main road runs north from Jeddah to Madinah, about 420 km, then north-east across the plateau to Qassim. Because Madinah is on the way, many families stop to pray at the Prophet's Mosque or stay a night; the first leg is the same road as [Jeddah to Madinah](services/intercity-transfers/jeddah-to-madinah).",
          ],
        },
        {
          h: "Who books this road",
          p: [
            "Families from Qassim returning from Umrah or a Jeddah holiday, students and workers moving between the regions with luggage, and visitors heading to Unaizah or Buraydah for family events. A flight to Qassim airport is quicker for one or two people; the car suits a whole family with bags, or anyone who wants Madinah on the way.",
          ],
        },
        {
          h: "Planning the day",
          p: [
            "With nine or ten hours at the wheel plus prayer and meals, leave early or split the trip with a night in Madinah. Name your exact destination, whether Buraydah, Unaizah, Ar Rass or a village, so the quotation matches the distance.",
          ],
        },
        {
          h: "Quotation and the return",
          p: [
            "The car is reserved for your party only, and RideSaudi does not sell shared seats. The return from Qassim to Jeddah can be requested in the same enquiry, and Qassim to Riyadh is on [Riyadh to Buraydah](services/intercity-transfers/riyadh-to-buraydah).",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Jeddah to Qassim enquiry",
        items: ["Date and earliest departure time", "Pickup in Jeddah or flight number at King Abdulaziz Airport", "Exact destination: Buraydah, Unaizah, Ar Rass or other", "Passengers, children and luggage", "A stop or night in Madinah", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Qassim from Jeddah by road?", a: "About 900 to 940 km from Jeddah to Buraydah via Madinah. Rome2Rio gives about 900 km and Khaleej Calculators about 940 km." },
        { q: "How many hours is Jeddah to Buraydah by car?", a: "About 8.5 to 10.5 hours of driving before stops, depending on the source and your exact address." },
        { q: "Can we stop in Madinah on the way to Qassim?", a: "Yes. Madinah is on the road. Ask for a stop or an overnight in the enquiry." },
        { q: "Do you go to Unaizah and Ar Rass as well as Buraydah?", a: "Yes. Name the town or address in Qassim and the quotation is based on it." },
        { q: "Can you pick us up from Jeddah airport?", a: "Yes. Send the flight number and the driver meets you at King Abdulaziz International Airport." },
      ],
    },
    ar: {
      nav: "جدة إلى القصيم",
      title: "من جدة إلى القصيم بالسيارة عبر المدينة المنورة",
      description: "سيارة خاصة بسائق من جدة إلى بريدة وعنيزة ومنطقة القصيم: نحو 900 إلى 940 كم عبر المدينة المنورة، قرابة 9 إلى 10 ساعات. اطلب عرض سعر.",
      h1: "من جدة إلى بريدة والقصيم بسيارة خاصة عبر المدينة المنورة",
      eyebrow: "بين المدن · من جدة إلى القصيم",
      answer: "تبعد جدة عن بريدة نحو 900 إلى 940 كم بالطريق عبر المدينة المنورة، بقرابة 8 ساعات ونصف إلى 10 ساعات ونصف قيادة قبل التوقفات بحسب حاسبات المسافات. وترتّب RideSaudi سيارة خاصة واحدة بسائق لمجموعتك وحدها، من جدة أو مطار الملك عبدالعزيز إلى بريدة أو عنيزة أو أي مكان في القصيم، ويُحسب سعر السيارة كاملة قبل السفر.",
      summary: "رحلة برية خاصة من جدة إلى بريدة ومنطقة القصيم عبر المدينة المنورة.",
      sections: [
        {
          h: "الطريق عبر المدينة المنورة",
          p: [
            "يتجه الطريق الرئيسي شمالًا من جدة إلى المدينة المنورة بنحو 420 كم، ثم شمالًا شرقًا عبر الهضبة إلى القصيم. ولأن المدينة على الطريق تتوقف عائلات كثيرة للصلاة في المسجد النبوي أو تبيت ليلة؛ والمرحلة الأولى هي طريق [جدة إلى المدينة](services/intercity-transfers/jeddah-to-madinah) نفسه.",
          ],
        },
        {
          h: "من يطلب هذا الطريق",
          p: [
            "عائلات القصيم العائدة من العمرة أو من إجازة في جدة، والطلاب والموظفون المنتقلون بين المنطقتين مع أمتعتهم، والزوار المتجهون إلى عنيزة أو بريدة لمناسبات عائلية. والطيران إلى مطار القصيم أسرع لشخص أو اثنين، أما السيارة فتناسب العائلة كاملة مع حقائبها أو من يريد المرور بالمدينة.",
          ],
        },
        {
          h: "التخطيط ليوم السفر",
          p: [
            "مع تسع أو عشر ساعات خلف المقود إضافة إلى الصلاة والطعام، انطلق مبكرًا أو قسّم الرحلة بمبيت في المدينة المنورة. وحدّد وجهتك بدقة، بريدة أو عنيزة أو الرس أو قرية، ليطابق عرض السعر المسافة.",
          ],
        },
        {
          h: "عرض السعر والعودة",
          p: [
            "السيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة. ويمكن طلب العودة من القصيم إلى جدة في الطلب نفسه، والتنقل من القصيم إلى الرياض في صفحة [الرياض إلى بريدة](services/intercity-transfers/riyadh-to-buraydah).",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب جدة إلى القصيم",
        items: ["التاريخ وأبكر وقت للانطلاق", "الاستلام في جدة أو رقم الرحلة في مطار الملك عبدالعزيز", "الوجهة بدقة: بريدة أو عنيزة أو الرس أو غيرها", "الركاب والأطفال والحقائب", "استراحة أو مبيت في المدينة المنورة", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من جدة إلى القصيم بالسيارة؟", a: "نحو 900 إلى 940 كم من جدة إلى بريدة عبر المدينة المنورة بحسب حاسبات المسافات." },
        { q: "كم ساعة من جدة إلى بريدة بالسيارة؟", a: "قرابة 8 ساعات ونصف إلى 10 ساعات ونصف قيادة قبل التوقفات، بحسب المصدر وعنوانك بالضبط." },
        { q: "هل يمكن التوقف في المدينة المنورة في الطريق إلى القصيم؟", a: "نعم. المدينة على الطريق. اطلب استراحة أو مبيتًا في الطلب." },
        { q: "هل توصلون إلى عنيزة والرس إضافة إلى بريدة؟", a: "نعم. اذكر المدينة أو العنوان في القصيم ويُبنى عليه عرض السعر." },
        { q: "هل تستقبلوننا من مطار جدة؟", a: "نعم. أرسل رقم الرحلة ويستقبلك السائق في مطار الملك عبدالعزيز الدولي." },
      ],
    },
  },
};

export const saudiRoutesPhase6Pages: ServicePage[] = [riyadhJazan, makkahJazan, makkahAbha, riyadhBaha, jeddahQassim];

type L = Record<Locale, string>;
/** Sentences added to the last paragraph of an existing page's last section, so readers and Google reach the new pages. */
const links: { path: string; text: L }[] = [
  {
    path: `${C}/jazan`,
    text: {
      en: "Long-distance trips from Jazan: [Riyadh to Jazan](services/intercity-transfers/riyadh-to-jazan) and [Makkah to Jazan](services/intercity-transfers/makkah-to-jazan).",
      ar: "ومن الرحلات الطويلة إلى جازان: [من الرياض إلى جازان](services/intercity-transfers/riyadh-to-jazan) و[من مكة إلى جازان](services/intercity-transfers/makkah-to-jazan).",
    },
  },
  {
    path: `${I}/riyadh-to-abha`,
    text: {
      en: "Going on to the coast? See [Riyadh to Jazan](services/intercity-transfers/riyadh-to-jazan).",
      ar: "وإن كنت ستكمل إلى الساحل فراجع [من الرياض إلى جازان](services/intercity-transfers/riyadh-to-jazan).",
    },
  },
  {
    path: `${I}/abha-to-jazan`,
    text: {
      en: "Starting in Riyadh? The whole road is on [Riyadh to Jazan](services/intercity-transfers/riyadh-to-jazan).",
      ar: "وإن كانت البداية من الرياض فالطريق كاملًا في صفحة [من الرياض إلى جازان](services/intercity-transfers/riyadh-to-jazan).",
    },
  },
  {
    path: `${I}/jeddah-to-jazan`,
    text: {
      en: "Starting from a Makkah hotel? See [Makkah to Jazan](services/intercity-transfers/makkah-to-jazan).",
      ar: "وإن كان الانطلاق من فندق في مكة فراجع [من مكة إلى جازان](services/intercity-transfers/makkah-to-jazan).",
    },
  },
  {
    path: `${C}/makkah`,
    text: {
      en: "After Umrah, families also drive south: see [Makkah to Abha](services/intercity-transfers/makkah-to-abha) and [Makkah to Jazan](services/intercity-transfers/makkah-to-jazan).",
      ar: "وبعد العمرة تتجه عائلات جنوبًا أيضًا: راجع [من مكة إلى أبها](services/intercity-transfers/makkah-to-abha) و[من مكة إلى جازان](services/intercity-transfers/makkah-to-jazan).",
    },
  },
  {
    path: `${C}/abha`,
    text: {
      en: "From Makkah, see [Makkah to Abha through Taif and Al Baha](services/intercity-transfers/makkah-to-abha).",
      ar: "ومن مكة راجع [من مكة إلى أبها عبر الطائف والباحة](services/intercity-transfers/makkah-to-abha).",
    },
  },
  {
    path: `${I}/taif-to-abha`,
    text: {
      en: "Starting from Makkah? See [Makkah to Abha](services/intercity-transfers/makkah-to-abha).",
      ar: "وإن كانت البداية من مكة فراجع [من مكة إلى أبها](services/intercity-transfers/makkah-to-abha).",
    },
  },
  {
    path: `${C}/al-baha`,
    text: {
      en: "From the capital, see [Riyadh to Al Baha via Bisha](services/intercity-transfers/riyadh-to-al-baha).",
      ar: "ومن العاصمة راجع [من الرياض إلى الباحة عبر بيشة](services/intercity-transfers/riyadh-to-al-baha).",
    },
  },
  {
    path: `${I}/jeddah-to-al-baha`,
    text: {
      en: "Coming from Riyadh instead? See [Riyadh to Al Baha](services/intercity-transfers/riyadh-to-al-baha).",
      ar: "وإن كنت قادمًا من الرياض فراجع [من الرياض إلى الباحة](services/intercity-transfers/riyadh-to-al-baha).",
    },
  },
  {
    path: `${C}/buraidah`,
    text: {
      en: "From the west coast, see [Jeddah to Qassim via Madinah](services/intercity-transfers/jeddah-to-buraydah).",
      ar: "ومن الساحل الغربي راجع [من جدة إلى القصيم عبر المدينة المنورة](services/intercity-transfers/jeddah-to-buraydah).",
    },
  },
  {
    path: `${I}/riyadh-to-buraydah`,
    text: {
      en: "Coming from Jeddah? See [Jeddah to Qassim](services/intercity-transfers/jeddah-to-buraydah).",
      ar: "وإن كنت قادمًا من جدة فراجع [من جدة إلى القصيم](services/intercity-transfers/jeddah-to-buraydah).",
    },
  },
];

export function applySaudiRoutesPhase6(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`saudi-routes-2026-12-17: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[secs.length - 1];
      if (!s) throw new Error(`saudi-routes-2026-12-17: no section on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const target of NEW) if (a.text.en.includes(target) && !p.related.includes(target)) p.related.push(target);
  }
}
