import type { Locale } from "@/i18n/routing";
import type { Copy, ServicePage } from "./types";

/**
 * In-Saudi private rides, 20 Dec 2026 (owner request: more private-transport leads inside Saudi Arabia, rides within
 * a city such as Riyadh or Jeddah, and city-to-city pages with topical authority; no generic or duplicate pages).
 *
 * What the data said before writing (GSC sc-domain:ridesaudi.com, 3 months to 18 Dec 2026; DataForSEO via Rampify,
 * Saudi market, read 20 Dec 2026):
 *  - 121 route pages and 22 city pages already exist, so almost every big pair is covered. Of the in-city pages, Riyadh
 *    was the thinnest (about 600 words, references to removed pages) while its searches are among the largest:
 *    "chauffeur service riyadh" 210 a month, "ليموزين الرياض" 210, "سيارة مع سائق الرياض" 110,
 *    "توصيل داخل الرياض" 50, "مشاوير داخل الرياض" 40. GSC: "private chauffeur riyadh" position 16, the AR page 44.9.
 *    So the Riyadh page is rewritten in place (same URL), not cloned into a second Riyadh page.
 *  - Two pairs with steady demand had no page: "jeddah to rabigh" 390 a month (growing through 2026) and Riyadh to
 *    Sakaka in Al Jouf ("riyadh to sakaka distance" 140, "riyadh to sakaka" 90; autocomplete also showed
 *    "من الرياض الى الجوف سياره" on 17 Dec).
 *
 * Facts (approximate, never promised):
 *  - Riyadh: King Khalid International Airport is about 35 km north of central Riyadh, with five passenger terminals;
 *    30 to 50 minutes by car, longer at 7-9 AM and 4-7 PM (House of Saud airport guide, read 20 Dec 2026). Riyadh Metro:
 *    Blue, Yellow and Purple lines opened 1 Dec 2024, Red and Green 15 Dec 2024, Orange 5 Jan 2025; the Yellow line runs
 *    along the airport road to KAFD (Saudi Gazette, 15 Dec 2024; House of Saud).
 *  - Rabigh: about 148 km north of Jeddah airport (Wikipedia, Rabigh); drive about 89.9 mi (about 145 km), about 1 h 30
 *    (Rome2Rio, JED to Rabigh). Miqat al-Juhfah is near Rabigh, about 178 km from Makkah, the Miqat of people from the
 *    Levant, Egypt, Morocco and Africa (Saudipedia). Petro Rabigh: Saudi Aramco and Sumitomo Chemical joint venture
 *    (Wikipedia). Thuwal about 59 mi (about 95 km), about 1 hour from Jeddah (Rome2Rio). KAEC 108 km from JED (own page).
 *  - Sakaka: about 979 km from Riyadh by private car, about 9 h 30, via Qassim and Hail (Daytrip, read 20 Dec 2026);
 *    Riyadh to Hail 624 km (own page). Train: SAR Riyadh to Qurayyat line, stations Riyadh North, Majmaah, Al-Qassim,
 *    Hail, Al-Jouf (Sakaka, opened 7 Nov 2018) and Qurayyat (Wikipedia); Bookaway lists about 7 h 43 by train and
 *    1 h 40 to 1 h 50 by Saudia flight.
 * No prices, ratings, licences, permits or response times are claimed.
 */

const U = "2026-12-20";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;
const UM = `${S}/umrah-transport`;
const CH = `${S}/chauffeur-services`;
const GMC = "fleet/gmc-yukon-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";
const SEDAN = "fleet/sedan-with-driver";

export const JEDDAH_RABIGH = `${I}/jeddah-to-rabigh`;
export const RIYADH_SAKAKA = `${I}/riyadh-to-sakaka`;
export const RIYADH_CITY = `${C}/riyadh`;
const NEW = [JEDDAH_RABIGH, RIYADH_SAKAKA];

const jeddahRabigh: ServicePage = {
  path: JEDDAH_RABIGH,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${C}/king-abdullah-economic-city`, `${I}/jeddah-to-yanbu`, `${A}/jeddah-airport`, `${C}/jeddah`, `${UM}/miqat-transfers`, `${I}/jeddah-to-makkah`, SEDAN, GMC],
  updated: U,
  copy: {
    en: {
      nav: "Jeddah to Rabigh",
      title: "Jeddah to Rabigh by Car: About 145 km",
      description: "Private car with a driver from Jeddah or JED airport to Rabigh: about 145 km up the Red Sea coast, around 1.5 hours. Rabigh town, Petro Rabigh, Al-Juhfah. Request a quote.",
      h1: "Jeddah to Rabigh by private car, up the Red Sea coast",
      eyebrow: "Intercity · Jeddah ⇄ Rabigh",
      answer: "Rabigh is about 145 km north of Jeddah's King Abdulaziz Airport on the coastal road, around 1 hour 30 minutes of driving (Rome2Rio, December 2026), passing Thuwal and King Abdullah Economic City on the way. RideSaudi arranges one private car with a driver for you only, from the airport, a Jeddah address or a Makkah hotel to the exact gate or address in Rabigh, with the price for the whole car agreed before you travel.",
      summary: "A private car between Jeddah and Rabigh for site visits, family trips and the Al-Juhfah Miqat.",
      sections: [
        {
          h: "Which Rabigh you are going to",
          p: [
            "Rabigh is a town and an industrial area at the same time. The town has homes, the market and government offices; the Petro Rabigh refinery and petrochemical complex, a joint venture of Saudi Aramco and Sumitomo Chemical, has its own gates and contractor camps. Send the gate name or the camp, not only the word Rabigh, because the drop-off point decides the route and the time. Site access passes are arranged by your host company, not by the driver.",
          ],
        },
        {
          h: "The road north from Jeddah",
          p: [
            "The road follows the coast north out of Jeddah. Thuwal, home of KAUST, comes first at about 95 km from the city, then the turn for [King Abdullah Economic City](services/city-transport/king-abdullah-economic-city) at about 108 km from the airport, and Rabigh after that. Each one can be added as a stop in the same booking, which suits a visitor with a meeting in KAEC and a site visit in Rabigh on the same day.",
          ],
        },
        {
          h: "Car or train",
          p: [
            "The Haramain high-speed train does not stop in Rabigh. Its nearest station is KAEC, so a train traveller still needs a car for the last part. A private car is simpler when you carry tools, samples or family luggage, when your shift or meeting has a fixed start, or when the address is a camp the train cannot reach.",
          ],
        },
        {
          h: "Al-Juhfah and Umrah journeys",
          p: [
            "Miqat al-Juhfah lies near Rabigh, about 178 km from Makkah. It is the Miqat for pilgrims coming from the direction of the Levant, Egypt and North Africa who do not pass through Madinah. Families driving south to Makkah on the coast road from Yanbu or Tabuk pass close to it; ask your scholar which Miqat applies to you, and tell us so the driver plans the stop. See [Miqat transfers](services/umrah-transport/miqat-transfers) for the other Miqat stops.",
          ],
        },
        {
          h: "Quotation and the return",
          p: [
            "The car is reserved for your party only, and RideSaudi does not sell shared seats. The quotation names the vehicle, the stops and any waiting time, so a same-day return to Jeddah airport after a site visit can be priced together. Going further north? See [Jeddah to Yanbu](services/intercity-transfers/jeddah-to-yanbu).",
          ],
        },
      ],
      table: {
        h: "Jeddah to Rabigh: stops on the coastal road",
        head: ["Point", "Approx. distance from Jeddah", "Approx. driving time"],
        rows: [
          ["Thuwal (KAUST)", "About 95 km", "About 1 h"],
          ["King Abdullah Economic City", "About 108 km from the airport", "About 1 h 10"],
          ["Rabigh", "About 145 km from the airport", "About 1 h 30"],
        ],
      },
      checklist: {
        h: "Include this in your Jeddah to Rabigh enquiry",
        items: ["Date and pickup time", "Pickup: JED flight, Jeddah address or Makkah hotel", "Exact gate, camp or address in Rabigh", "Passengers and luggage or equipment", "Any stop on the way, such as KAEC or the Miqat", "Same-day return or one way"],
      },
      faqs: [
        { q: "How far is Rabigh from Jeddah airport?", a: "About 145 km by road, around 1 hour 30 minutes of driving before stops." },
        { q: "Can you drop me at a Petro Rabigh gate or camp?", a: "Yes. Send the gate or camp name. Your host arranges the access pass; the driver takes you to the point you give." },
        { q: "Does the Haramain train stop in Rabigh?", a: "No. The nearest station is King Abdullah Economic City, so you still need a car for the last part of the trip." },
        { q: "Can we stop at Al-Juhfah to enter Ihram on the way to Makkah?", a: "Yes. Tell us in the enquiry and the driver plans the stop at the Miqat mosque before continuing to Makkah." },
        { q: "Can the car wait and bring me back to Jeddah the same day?", a: "Yes. Ask for a return with waiting time and it is quoted as one booking." },
      ],
    },
    ar: {
      nav: "جدة إلى رابغ",
      title: "من جدة إلى رابغ بالسيارة: نحو 145 كم",
      description: "سيارة خاصة مع سائق من جدة أو مطار الملك عبدالعزيز إلى رابغ: نحو 145 كم على الطريق الساحلي، قرابة ساعة ونصف. رابغ وبترو رابغ والجحفة. اطلب عرض سعر.",
      h1: "من جدة إلى رابغ بسيارة خاصة على الطريق الساحلي",
      eyebrow: "بين المدن · من جدة إلى رابغ",
      answer: "تقع رابغ شمال مطار الملك عبدالعزيز في جدة بنحو 145 كم على الطريق الساحلي، بقرابة ساعة ونصف قيادة (روم تو ريو، ديسمبر 2026)، ويمر الطريق بثول ومدينة الملك عبدالله الاقتصادية. وترتّب RideSaudi سيارة خاصة واحدة بسائق لك وحدك، من المطار أو من عنوانك في جدة أو من فندقك في مكة إلى البوابة أو العنوان المحدد في رابغ، ويُتفق على سعر السيارة كاملة قبل السفر.",
      summary: "سيارة خاصة بين جدة ورابغ لزيارات المواقع والعائلات وميقات الجحفة.",
      sections: [
        {
          h: "أي رابغ تقصد",
          p: [
            "رابغ مدينة ومنطقة صناعية في آن واحد. ففي المدينة البيوت والسوق والدوائر الحكومية، أما مجمع بترو رابغ للتكرير والبتروكيماويات، وهو مشروع مشترك بين أرامكو السعودية وسوميتومو كيميكال، فله بواباته ومخيمات المقاولين الخاصة به. أرسل اسم البوابة أو المخيم لا كلمة رابغ وحدها، لأن نقطة النزول تحدد الطريق والوقت. وتصاريح دخول المواقع ترتبها الشركة المضيفة لا السائق.",
          ],
        },
        {
          h: "الطريق شمالًا من جدة",
          p: [
            "يتجه الطريق شمالًا مع الساحل خارج جدة. تأتي ثول، حيث جامعة كاوست، أولًا على بعد نحو 95 كم من المدينة، ثم مخرج [مدينة الملك عبدالله الاقتصادية](services/city-transport/king-abdullah-economic-city) على بعد نحو 108 كم من المطار، ثم رابغ بعدها. ويمكن إضافة أي منها توقفًا في الحجز نفسه، وهذا يناسب من لديه اجتماع في المدينة الاقتصادية وزيارة موقع في رابغ في اليوم نفسه.",
          ],
        },
        {
          h: "السيارة أم القطار",
          p: [
            "لا يتوقف قطار الحرمين السريع في رابغ، وأقرب محطة له في مدينة الملك عبدالله الاقتصادية، فيحتاج راكب القطار إلى سيارة لآخر الطريق. والسيارة الخاصة أيسر حين تحمل أدوات أو عينات أو أمتعة عائلية، أو حين يكون لمناوبتك أو اجتماعك موعد ثابت، أو حين يكون العنوان مخيمًا لا يصل إليه القطار.",
          ],
        },
        {
          h: "الجحفة ورحلات العمرة",
          p: [
            "يقع ميقات الجحفة قرب رابغ، على بعد نحو 178 كم من مكة المكرمة، وهو ميقات القادمين من جهة الشام ومصر وشمال أفريقيا ممن لا يمرون بالمدينة المنورة. والعائلات المتجهة جنوبًا إلى مكة على الطريق الساحلي من ينبع أو تبوك تمر بقربه؛ اسأل من تثق بعلمه عن الميقات الذي يلزمك، وأخبرنا ليخطط السائق للتوقف. وراجع [التوصيل إلى المواقيت](services/umrah-transport/miqat-transfers) لبقية المواقيت.",
          ],
        },
        {
          h: "عرض السعر والعودة",
          p: [
            "السيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة. ويذكر عرض السعر المركبة والتوقفات وأي وقت انتظار، فيمكن تسعير العودة إلى مطار جدة في اليوم نفسه بعد زيارة الموقع في الطلب ذاته. وإن كنت ستكمل شمالًا فراجع [من جدة إلى ينبع](services/intercity-transfers/jeddah-to-yanbu).",
          ],
        },
      ],
      table: {
        h: "من جدة إلى رابغ: المحطات على الطريق الساحلي",
        head: ["المحطة", "المسافة التقريبية من جدة", "مدة القيادة التقريبية"],
        rows: [
          ["ثول (كاوست)", "نحو 95 كم", "نحو ساعة"],
          ["مدينة الملك عبدالله الاقتصادية", "نحو 108 كم من المطار", "نحو ساعة و10 دقائق"],
          ["رابغ", "نحو 145 كم من المطار", "نحو ساعة ونصف"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب جدة إلى رابغ",
        items: ["التاريخ ووقت الاستلام", "الاستلام: رحلة الطيران أو العنوان في جدة أو الفندق في مكة", "البوابة أو المخيم أو العنوان في رابغ بدقة", "عدد الركاب والأمتعة أو المعدات", "أي توقف في الطريق مثل المدينة الاقتصادية أو الميقات", "عودة في اليوم نفسه أم اتجاه واحد"],
      },
      faqs: [
        { q: "كم تبعد رابغ عن مطار جدة؟", a: "نحو 145 كم بالطريق، بقرابة ساعة ونصف قيادة قبل التوقفات." },
        { q: "هل توصلونني إلى بوابة أو مخيم بترو رابغ؟", a: "نعم. أرسل اسم البوابة أو المخيم. وترتب الشركة المضيفة تصريح الدخول، ويوصلك السائق إلى النقطة التي تحددها." },
        { q: "هل يتوقف قطار الحرمين في رابغ؟", a: "لا. أقرب محطة في مدينة الملك عبدالله الاقتصادية، فتحتاج إلى سيارة لآخر الطريق." },
        { q: "هل يمكن التوقف في الجحفة للإحرام في الطريق إلى مكة؟", a: "نعم. اذكر ذلك في الطلب ويخطط السائق للتوقف عند مسجد الميقات قبل إكمال الطريق إلى مكة." },
        { q: "هل تنتظرني السيارة وتعيدني إلى جدة في اليوم نفسه؟", a: "نعم. اطلب العودة مع وقت الانتظار وتُسعَّر حجزًا واحدًا." },
      ],
    },
  },
};

const riyadhSakaka: ServicePage = {
  path: RIYADH_SAKAKA,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${I}/riyadh-to-hail`, `${C}/hail`, `${I}/riyadh-to-buraydah`, `${C}/riyadh`, `${I}/riyadh-to-amman`, `${I}/riyadh-to-tabuk`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Riyadh to Sakaka (Al Jouf)",
      title: "Riyadh to Sakaka (Al Jouf) by Car: About 980 km",
      description: "Private car with a driver from Riyadh to Sakaka in Al Jouf: about 980 km via Qassim and Hail, around 9.5 hours. One long day or a night in Hail. Price for the whole car.",
      h1: "Riyadh to Sakaka in Al Jouf by private car, via Qassim and Hail",
      eyebrow: "Intercity · Riyadh ⇄ Al Jouf",
      answer: "Riyadh to Sakaka, the capital of Al Jouf, is about 980 km by road through Qassim and Hail, around 9 hours 30 minutes of driving before stops (Daytrip, December 2026). RideSaudi arranges one private car with a driver for your family only, as one long day or two days with a night in Hail, with the price for the whole car quoted before you travel. The northern train and flights are the alternatives for light travellers.",
      summary: "A long private road trip from Riyadh to Sakaka and Al Jouf, often split with a night in Hail.",
      sections: [
        {
          h: "The road north",
          p: [
            "The usual road leaves Riyadh north-west towards Qassim, continues to Hail, 624 km from Riyadh, and then crosses the Nafud sands for the last stretch to Sakaka. Hail is the natural halfway stop for fuel, a meal or the night, and the [Riyadh to Hail](services/intercity-transfers/riyadh-to-hail) page covers that first leg on its own.",
          ],
        },
        {
          h: "Car, train or flight",
          p: [
            "Saudi Arabia Railways runs the northern line from Riyadh North through Majmaah, Qassim and Hail to its Al-Jouf station in Sakaka, and Saudia flies Riyadh to Al Jouf airport. Both suit one or two people with light bags whose times fit the schedule. The car wins when a family travels with a lot of luggage, when you need door-to-door pickup in a Riyadh district and a drop at a house in Sakaka or Dumat Al-Jandal, or when you want to stop on the way.",
          ],
        },
        {
          h: "One day or two",
          p: [
            "Nine and a half hours of driving becomes a long day once prayer, meals and fuel are added. Families with small children or elderly parents often prefer a night in Hail and an easy morning across the Nafud. Ask for it in the enquiry and the quotation covers the overnight and the driver's rest.",
          ],
        },
        {
          h: "Who books this road",
          p: [
            "Families visiting relatives in Sakaka, Dumat Al-Jandal or Tabarjal for Eid and the school holidays, staff starting a posting in Al Jouf with more luggage than a flight allows, and travellers heading on towards Qurayyat and the Jordan border. For the full road to Jordan, see [Riyadh to Amman](services/intercity-transfers/riyadh-to-amman).",
          ],
        },
        {
          h: "Quotation and the return",
          p: [
            "The car is reserved for your party only, and RideSaudi does not sell shared seats. The quotation names the vehicle, the route and any overnight, and the Sakaka to Riyadh return can be requested in the same enquiry.",
          ],
        },
      ],
      table: {
        h: "Riyadh to Sakaka: ways to travel",
        head: ["Option", "Time", "Best for"],
        rows: [
          ["Private car with a driver", "About 9 h 30 driving, about 980 km", "Families, luggage, door to door, stops"],
          ["Northern train to Al-Jouf station", "About 7 h 45", "One or two travellers with light bags"],
          ["Flight to Al Jouf airport", "About 1 h 45 in the air", "Short stays, light bags"],
        ],
      },
      checklist: {
        h: "Include this in your Riyadh to Sakaka enquiry",
        items: ["Direction, date and earliest departure time", "Riyadh district and the exact address in Al Jouf", "Passengers, children and luggage", "One day, or a night in Hail", "Any stop on the way, such as Buraydah", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Sakaka from Riyadh by car?", a: "About 980 km through Qassim and Hail, around 9 hours 30 minutes of driving before stops." },
        { q: "Can we stop overnight in Hail?", a: "Yes. Hail is 624 km from Riyadh, a little over half the way. Ask for the overnight in the enquiry." },
        { q: "Is there a train from Riyadh to Al Jouf?", a: "Yes. The northern line runs from Riyadh North through Majmaah, Qassim and Hail to the Al-Jouf station in Sakaka. It suits light travellers; the car suits families with luggage." },
        { q: "Can you take us to Dumat Al-Jandal or Qurayyat instead of Sakaka?", a: "Yes. Give the exact town and address, and the route and time are quoted for that destination." },
        { q: "Is the car shared with other passengers?", a: "No. The car is reserved for your party only and is quoted for the whole vehicle." },
      ],
    },
    ar: {
      nav: "الرياض إلى سكاكا (الجوف)",
      title: "من الرياض إلى سكاكا الجوف بالسيارة: نحو 980 كم",
      description: "سيارة خاصة مع سائق من الرياض إلى سكاكا في الجوف: نحو 980 كم عبر القصيم وحائل، قرابة 9 ساعات ونصف. يوم طويل أو مبيت في حائل. السعر للسيارة كاملة.",
      h1: "من الرياض إلى سكاكا في الجوف بسيارة خاصة عبر القصيم وحائل",
      eyebrow: "بين المدن · من الرياض إلى الجوف",
      answer: "تبعد سكاكا، عاصمة منطقة الجوف، عن الرياض نحو 980 كم بالطريق عبر القصيم وحائل، بقرابة 9 ساعات ونصف قيادة قبل التوقفات (دَي تريب، ديسمبر 2026). وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، في يوم طويل أو يومين مع مبيت في حائل، ويُحسب السعر للسيارة كاملة قبل السفر. أما قطار الشمال والطيران فبديلان لمن يسافر بأمتعة خفيفة.",
      summary: "رحلة برية خاصة طويلة من الرياض إلى سكاكا والجوف، تُقسم غالبًا بمبيت في حائل.",
      sections: [
        {
          h: "الطريق شمالًا",
          p: [
            "يخرج الطريق المعتاد من الرياض شمالًا غربًا نحو القصيم، ثم يكمل إلى حائل على بعد 624 كم من الرياض، ثم يعبر رمال النفود في المرحلة الأخيرة إلى سكاكا. وحائل محطة منتصف الطريق الطبيعية للوقود أو الطعام أو المبيت، وتشرح صفحة [من الرياض إلى حائل](services/intercity-transfers/riyadh-to-hail) هذه المرحلة الأولى وحدها.",
          ],
        },
        {
          h: "السيارة أم القطار أم الطائرة",
          p: [
            "تسيّر الخطوط الحديدية السعودية قطار الشمال من محطة الرياض الشمالية عبر المجمعة والقصيم وحائل إلى محطة الجوف في سكاكا، وتطير السعودية من الرياض إلى مطار الجوف. وكلاهما يناسب شخصًا أو اثنين بحقائب خفيفة تناسبهم المواعيد. أما السيارة فتتفوق حين تسافر عائلة بأمتعة كثيرة، أو حين تريد الاستلام من باب بيتك في حي بالرياض والنزول عند بيت في سكاكا أو دومة الجندل، أو حين تريد التوقف في الطريق.",
          ],
        },
        {
          h: "يوم واحد أم يومان",
          p: [
            "تسع ساعات ونصف من القيادة تصبح يومًا طويلًا بعد احتساب الصلاة والطعام والوقود. وتفضّل العائلات التي معها أطفال صغار أو والدان كبيران المبيت في حائل وعبور النفود صباحًا على مهل. اطلب ذلك في الطلب، ويشمل عرض السعر المبيت وراحة السائق.",
          ],
        },
        {
          h: "من يطلب هذا الطريق",
          p: [
            "العائلات التي تزور أقاربها في سكاكا أو دومة الجندل أو طبرجل في العيد والإجازات المدرسية، والموظفون المنتقلون إلى عمل في الجوف ومعهم أمتعة أكثر مما يسمح به الطيران، والمسافرون المكملون نحو القريات وحدود الأردن. وللطريق كاملًا إلى الأردن راجع [من الرياض إلى عمّان](services/intercity-transfers/riyadh-to-amman).",
          ],
        },
        {
          h: "عرض السعر والعودة",
          p: [
            "السيارة محجوزة لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة. ويذكر عرض السعر المركبة والطريق وأي مبيت، ويمكن طلب العودة من سكاكا إلى الرياض في الطلب نفسه.",
          ],
        },
      ],
      table: {
        h: "من الرياض إلى سكاكا: طرق السفر",
        head: ["الخيار", "المدة", "يناسب"],
        rows: [
          ["سيارة خاصة مع سائق", "نحو 9 ساعات ونصف قيادة، نحو 980 كم", "العائلات والأمتعة والاستلام من الباب والتوقفات"],
          ["قطار الشمال إلى محطة الجوف", "نحو 7 ساعات و45 دقيقة", "مسافر أو اثنان بحقائب خفيفة"],
          ["الطيران إلى مطار الجوف", "نحو ساعة و45 دقيقة في الجو", "الإقامات القصيرة والحقائب الخفيفة"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب الرياض إلى سكاكا",
        items: ["الاتجاه والتاريخ وأبكر وقت للانطلاق", "الحي في الرياض والعنوان في الجوف بدقة", "الركاب والأطفال والحقائب", "يوم واحد أم مبيت في حائل", "أي توقف في الطريق مثل بريدة", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من الرياض إلى سكاكا بالسيارة؟", a: "نحو 980 كم عبر القصيم وحائل، بقرابة 9 ساعات ونصف قيادة قبل التوقفات." },
        { q: "هل يمكن المبيت في حائل في الطريق؟", a: "نعم. حائل على بعد 624 كم من الرياض، أي بعد منتصف الطريق بقليل. اطلب المبيت في الطلب." },
        { q: "هل يوجد قطار من الرياض إلى الجوف؟", a: "نعم. يمر قطار الشمال من محطة الرياض الشمالية عبر المجمعة والقصيم وحائل إلى محطة الجوف في سكاكا، وهو يناسب المسافر بأمتعة خفيفة، والسيارة تناسب العائلة مع أمتعتها." },
        { q: "هل توصلوننا إلى دومة الجندل أو القريات بدل سكاكا؟", a: "نعم. حدد المدينة والعنوان بدقة، ويُسعَّر الطريق والوقت لتلك الوجهة." },
        { q: "هل السيارة مشتركة مع ركاب آخرين؟", a: "لا. السيارة محجوزة لمجموعتك وحدها، والسعر يُحسب للمركبة كاملة." },
      ],
    },
  },
};

export const inSaudiPages: ServicePage[] = [jeddahRabigh, riyadhSakaka];

/**
 * New copy for services/city-transport/riyadh (same URL). The old copy pointed to removed pages ("hourly driver",
 * "full-day driver") and gave no airport, metro or in-city booking detail. Links that later passes used to append to
 * this page (VIP Riyadh, Riyadh to Muscat, Riyadh to Amman) are written into the new text.
 */
const riyadhCopy: Record<Locale, Copy> = {
  en: {
    nav: "Riyadh City Transport",
    title: "Car with Driver in Riyadh: by Trip, Hour or Day",
    description: "Private car with a driver in Riyadh for rides across the city: airport, Olaya, KAFD, Diriyah, events and errands, by the trip, the hour or the day. Quote on WhatsApp.",
    h1: "Private car with a driver in Riyadh, for one ride, a few hours or the whole day",
    eyebrow: "City Transport · Riyadh",
    answer: "RideSaudi arranges a private car with a driver inside Riyadh for one ride, a block of hours or a full day: the airport, meetings in Olaya or KAFD, family visits, shopping and evenings out. Riyadh is very spread out, so the car waits for you between stops instead of you hailing a new ride each time. The car is for your party only, and the price is agreed on WhatsApp before you ride.",
    summary: "Rides across Riyadh in a private car with a driver, by trip, by the hour or for the day.",
    sections: [
      {
        h: "Three ways to book a car inside Riyadh",
        p: [
          "A single ride takes you from one address to another, such as home to the airport. A block of hours, which the booking form offers from 2 to 12 hours, keeps the same car and driver with you for meetings, clinic visits or shopping at several places. A full day or several days suits visitors with a programme. For a driver every working day, see the [monthly car with driver](services/chauffeur-services/monthly-car-with-driver).",
        ],
      },
      {
        h: "Riyadh by district",
        p: ["Journeys usually start or end in one of these areas. Giving the district, not only the city, makes the quotation accurate."],
        list: [
          "Olaya and Al Murooj: hotels, offices and shopping around Kingdom Centre and Al Faisaliah",
          "King Abdullah Financial District (KAFD): the northern business district and the end of the metro Yellow line from the airport",
          "Diplomatic Quarter: embassies in the west, with controlled entry, so share visitor details early",
          "Al Malqa, Al Yasmin, Al Narjis and Hittin: northern residential districts and frequent family pickups",
          "Diriyah: At-Turaif and the Bujairi restaurants on the north-west edge (see [Riyadh sightseeing](services/tourism-transport/riyadh-sightseeing))",
          "Al Batha and the old centre: markets and the National Museum, with tight parking",
        ],
      },
      {
        h: "To and from King Khalid International Airport",
        p: [
          "The airport is about 35 km north of central Riyadh and has five passenger terminals, so send the terminal with your flight. The drive to the centre takes about 30 to 50 minutes and longer in the morning and evening rush, roughly 7 to 9 AM and 4 to 7 PM. Pickups planned around your flight are on the [Riyadh airport transfer](services/airport-transfers/riyadh-airport) page.",
        ],
      },
      {
        h: "Metro or private car",
        p: [
          "All six lines of the Riyadh Metro have been opening since December 2024, the last in January 2025, and the Yellow line links the airport terminals with KAFD. The metro is a good choice for one person with a small bag travelling along a line. A private car is simpler for a family with children or luggage, for several stops in different districts, for door-to-door pickup in a residential street, and late at night after an event.",
        ],
      },
      {
        h: "Family rides and errands",
        p: [
          "Many requests are everyday rides: school runs for a week, hospital appointments, a family visit across the city, or shopping with a car that waits outside. The car is reserved for your family only and is never shared. Tell us the number of passengers, children and bags so the vehicle is the right size: a sedan for a small party, a GMC Yukon for a family, a Hyundai Staria for a larger group, with the capacity of the actual car confirmed in the quotation.",
        ],
      },
      {
        h: "Events and evenings out",
        p: [
          "Concerts, matches and Riyadh Season nights end with crowded exits and long taxi queues. Booking a car that waits, or that returns at an agreed time, avoids searching for a ride at midnight. For conferences, delegations and several vehicles, see [event transportation in Riyadh](services/event-transportation/riyadh); for guests who expect a premium car, see [VIP car with driver in Riyadh](luxury-transportation/riyadh).",
        ],
      },
      {
        h: "Beyond the city",
        p: [
          "The same car can take you out of Riyadh. Popular routes are [Riyadh to Dammam](services/intercity-transfers/riyadh-to-dammam), [Riyadh to Makkah](services/intercity-transfers/riyadh-to-makkah) and [Riyadh to Jeddah](services/intercity-transfers/riyadh-to-jeddah). For the longest road trips, see [Riyadh to Amman](services/intercity-transfers/riyadh-to-amman) and, across the Empty Quarter, [Riyadh to Muscat](services/intercity-transfers/riyadh-to-muscat).",
        ],
      },
    ],
    table: {
      h: "Which Riyadh booking fits your day",
      head: ["You need", "Book", "Why"],
      rows: [
        ["Home to the airport, or one meeting", "Single ride", "One fixed price for one journey"],
        ["Meetings or errands in several districts", "Block of hours", "The car waits; no new ride at each stop"],
        ["A visitor's full programme", "Full day or several days", "One driver who learns your plan"],
        ["A driver every working day", "Monthly", "One agreement for the month"],
      ],
    },
    checklist: {
      h: "Include this in your Riyadh enquiry",
      items: ["Pickup district and address", "Date and start time", "Single ride, number of hours or full day", "Each stop, in order, if there are several", "Passengers, children and luggage", "Vehicle preference: sedan, GMC Yukon or Staria"],
    },
    faqs: [
      { q: "Can I book a car with a driver in Riyadh for a few hours?", a: "Yes. The booking form offers blocks from 2 to 12 hours or a full day, and the car waits between your stops." },
      { q: "Is this for short rides inside Riyadh, not only long trips?", a: "Yes. Rides inside the city, such as home to the airport, to a hospital or across districts, can be booked as single rides." },
      { q: "Should I take the metro or a private car from the airport?", a: "The Yellow line suits one person with light luggage going towards KAFD. A family with suitcases or a home address away from a station is usually better served by a car." },
      { q: "Is the car shared with other passengers?", a: "No. The car and driver are reserved for your party only." },
      { q: "Can I book the same car for school runs for a week?", a: "Yes. Send the addresses, the times and the days, and it is quoted as one booking; for a full month see the monthly page." },
      { q: "Is this a limousine service in Riyadh?", a: "In Saudi Arabia 'limousine' usually means a hired car with a driver, and that is what you book here: a sedan, GMC Yukon or Hyundai Staria. Stretch limousines for parties are not offered." },
    ],
  },
  ar: {
    nav: "التنقل في الرياض",
    title: "ليموزين الرياض: سيارة مع سائق بالمشوار أو الساعة",
    description: "سيارة خاصة مع سائق في الرياض لمشاويرك داخل المدينة: المطار والعليا والمركز المالي والدرعية والفعاليات والمشاوير العائلية، بالمشوار أو بالساعة أو لليوم. السعر على واتساب.",
    h1: "سيارة خاصة مع سائق في الرياض لمشوار واحد أو ساعات أو يوم كامل",
    eyebrow: "التنقل داخل المدن · الرياض",
    answer: "ترتّب RideSaudi سيارة خاصة مع سائق داخل الرياض لمشوار واحد أو عدد من الساعات أو يوم كامل: المطار، واجتماعات العليا أو المركز المالي، وزيارات الأهل، والتسوق، والسهرات. والرياض واسعة جدًا، فتنتظرك السيارة بين المشاوير بدل أن تطلب سيارة جديدة كل مرة. والسيارة لمجموعتك وحدك، ويُتفق على السعر عبر واتساب قبل الركوب.",
    summary: "مشاوير داخل الرياض بسيارة خاصة مع سائق، بالمشوار أو بالساعة أو لليوم.",
    sections: [
      {
        h: "ثلاث طرق لحجز سيارة داخل الرياض",
        p: [
          "المشوار الواحد ينقلك من عنوان إلى آخر، مثل البيت إلى المطار. والحجز بالساعات، ويتيح نموذج الطلب من ساعتين إلى 12 ساعة، يبقي السيارة والسائق نفسيهما معك في الاجتماعات أو مواعيد المستشفى أو التسوق في أكثر من مكان. واليوم الكامل أو عدة أيام يناسب الزائر الذي لديه برنامج. ولسائق في كل أيام العمل راجع [سيارة مع سائق خاص بالشهر](services/chauffeur-services/monthly-car-with-driver).",
        ],
      },
      {
        h: "الرياض حسب الأحياء",
        p: ["تبدأ المشاوير أو تنتهي غالبًا في إحدى هذه المناطق، وذكر الحي لا المدينة وحدها يجعل عرض السعر أدق."],
        list: [
          "العليا والمروج: الفنادق والمكاتب والتسوق حول برج المملكة والفيصلية",
          "مركز الملك عبدالله المالي: حي الأعمال الشمالي ونهاية المسار الأصفر للمترو من المطار",
          "الحي الدبلوماسي: السفارات غرب المدينة، والدخول إليه منظم، فأرسل بيانات الزائر مبكرًا",
          "الملقا والياسمين والنرجس وحطين: أحياء سكنية شمالية وكثير من مشاوير العائلات",
          "الدرعية: الطريف ومطاعم البجيري على الطرف الشمالي الغربي (راجع [جولات الرياض السياحية](services/tourism-transport/riyadh-sightseeing))",
          "البطحاء ووسط المدينة القديم: الأسواق والمتحف الوطني، والمواقف فيها ضيقة",
        ],
      },
      {
        h: "من مطار الملك خالد الدولي وإليه",
        p: [
          "يقع المطار على بعد نحو 35 كم شمال وسط الرياض وفيه خمس صالات ركاب، فأرسل رقم الصالة مع رحلتك. ويستغرق الطريق إلى الوسط قرابة 30 إلى 50 دقيقة، وأكثر في زحام الصباح والمساء، تقريبًا من 7 إلى 9 صباحًا ومن 4 إلى 7 مساءً. وتفاصيل الاستقبال المخطط حول رحلتك في صفحة [توصيل مطار الرياض](services/airport-transfers/riyadh-airport).",
        ],
      },
      {
        h: "المترو أم السيارة الخاصة",
        p: [
          "افتُتحت خطوط مترو الرياض الستة تباعًا منذ ديسمبر 2024 وآخرها في يناير 2025، ويربط المسار الأصفر صالات المطار بمركز الملك عبدالله المالي. والمترو خيار جيد لشخص واحد بحقيبة صغيرة يسير على خط واحد. أما السيارة الخاصة فأيسر للعائلة مع الأطفال أو الحقائب، ولعدة مشاوير في أحياء مختلفة، وللاستلام من باب البيت في شارع سكني، وفي آخر الليل بعد الفعاليات.",
        ],
      },
      {
        h: "مشاوير العائلة والمشاوير اليومية",
        p: [
          "كثير من الطلبات مشاوير يومية: توصيل المدارس لأسبوع، ومواعيد المستشفى، وزيارة الأهل في طرف المدينة الآخر، أو التسوق مع سيارة تنتظر عند الباب. والسيارة محجوزة لعائلتك وحدها ولا تُشارَك أبدًا. أخبرنا بعدد الركاب والأطفال والحقائب لتكون السيارة بالحجم المناسب: سيدان للمجموعة الصغيرة، وجمس يوكن للعائلة، وهيونداي ستاريا للمجموعة الأكبر، وتُؤكَّد سعة السيارة الفعلية في عرض السعر.",
        ],
      },
      {
        h: "الفعاليات والسهرات",
        p: [
          "الحفلات والمباريات وليالي موسم الرياض تنتهي بمخارج مزدحمة وطوابير طويلة على سيارات الأجرة. وحجز سيارة تنتظرك، أو تعود في وقت متفق عليه، يغنيك عن البحث عن مشوار في منتصف الليل. وللمؤتمرات والوفود وعدة سيارات راجع [نقل الفعاليات في الرياض](services/event-transportation/riyadh)، ولضيوف يتوقعون سيارة فاخرة راجع [سيارة كبار الشخصيات مع سائق في الرياض](luxury-transportation/riyadh).",
        ],
      },
      {
        h: "خارج المدينة",
        p: [
          "يمكن للسيارة نفسها أن تأخذك خارج الرياض. ومن الطرق المطلوبة [من الرياض إلى الدمام](services/intercity-transfers/riyadh-to-dammam) و[من الرياض إلى مكة](services/intercity-transfers/riyadh-to-makkah) و[من الرياض إلى جدة](services/intercity-transfers/riyadh-to-jeddah). ولأطول الرحلات البرية راجع [من الرياض إلى عمّان](services/intercity-transfers/riyadh-to-amman) وعبر الربع الخالي [من الرياض إلى مسقط](services/intercity-transfers/riyadh-to-muscat).",
        ],
      },
    ],
    table: {
      h: "أي حجز في الرياض يناسب يومك",
      head: ["تحتاج إلى", "احجز", "السبب"],
      rows: [
        ["البيت إلى المطار أو اجتماع واحد", "مشوار واحد", "سعر واحد لرحلة واحدة"],
        ["اجتماعات أو مشاوير في عدة أحياء", "عدد من الساعات", "السيارة تنتظر ولا تطلب مشوارًا جديدًا عند كل توقف"],
        ["برنامج زائر كامل", "يوم كامل أو عدة أيام", "سائق واحد يعرف خطتك"],
        ["سائق في كل أيام العمل", "بالشهر", "اتفاق واحد للشهر"],
      ],
    },
    checklist: {
      h: "ما الذي تضيفه إلى طلبك في الرياض",
      items: ["حي الاستلام والعنوان", "التاريخ ووقت البدء", "مشوار واحد أم عدد الساعات أم يوم كامل", "كل توقف بالترتيب إن كانت هناك عدة مشاوير", "الركاب والأطفال والحقائب", "السيارة المفضلة: سيدان أو جمس يوكن أو ستاريا"],
    },
    faqs: [
      { q: "هل يمكنني حجز سيارة مع سائق في الرياض لعدة ساعات؟", a: "نعم. يتيح نموذج الطلب من ساعتين إلى 12 ساعة أو يومًا كاملًا، وتنتظرك السيارة بين المشاوير." },
      { q: "هل الخدمة للمشاوير داخل الرياض وليست للسفر فقط؟", a: "نعم. يمكن حجز المشاوير داخل المدينة، مثل البيت إلى المطار أو إلى المستشفى أو بين الأحياء، مشوارًا واحدًا." },
      { q: "هل آخذ المترو أم سيارة خاصة من المطار؟", a: "المسار الأصفر يناسب شخصًا بأمتعة خفيفة متجهًا نحو المركز المالي. أما العائلة مع الحقائب أو العنوان البعيد عن المحطات فالسيارة أنسب لها غالبًا." },
      { q: "هل السيارة مشتركة مع ركاب آخرين؟", a: "لا. السيارة والسائق محجوزان لمجموعتك وحدها." },
      { q: "هل يمكن حجز السيارة نفسها لتوصيل المدارس أسبوعًا؟", a: "نعم. أرسل العناوين والأوقات والأيام وتُسعَّر حجزًا واحدًا، ولشهر كامل راجع صفحة السائق الشهري." },
      { q: "هل هذه خدمة ليموزين في الرياض؟", a: "كلمة ليموزين في السعودية تعني غالبًا سيارة مستأجرة مع سائق، وهذا ما تحجزه هنا: سيدان أو جمس يوكن أو هيونداي ستاريا. ولا نقدم سيارات الليموزين الطويلة للحفلات." },
    ],
  },
};

type L = Record<Locale, string>;
/** Sentences added to the last paragraph of an existing page's last section, so readers and Google reach the new pages. */
const links: { path: string; text: L }[] = [
  {
    path: `${C}/king-abdullah-economic-city`,
    text: {
      en: "Further up the coast, see [Jeddah to Rabigh](services/intercity-transfers/jeddah-to-rabigh) for Rabigh town, Petro Rabigh and the Al-Juhfah Miqat.",
      ar: "وأبعد على الساحل راجع [من جدة إلى رابغ](services/intercity-transfers/jeddah-to-rabigh) لمدينة رابغ وبترو رابغ وميقات الجحفة.",
    },
  },
  {
    path: `${I}/jeddah-to-yanbu`,
    text: {
      en: "Only going as far as Rabigh? See [Jeddah to Rabigh](services/intercity-transfers/jeddah-to-rabigh).",
      ar: "وإن كانت وجهتك رابغ فقط فراجع [من جدة إلى رابغ](services/intercity-transfers/jeddah-to-rabigh).",
    },
  },
  {
    path: `${UM}/miqat-transfers`,
    text: {
      en: "For the Al-Juhfah Miqat near Rabigh on the coast road, see [Jeddah to Rabigh](services/intercity-transfers/jeddah-to-rabigh).",
      ar: "ولميقات الجحفة قرب رابغ على الطريق الساحلي راجع [من جدة إلى رابغ](services/intercity-transfers/jeddah-to-rabigh).",
    },
  },
  {
    path: `${I}/riyadh-to-hail`,
    text: {
      en: "Going on across the Nafud to Al Jouf? See [Riyadh to Sakaka](services/intercity-transfers/riyadh-to-sakaka).",
      ar: "وإن كنت ستكمل عبر النفود إلى الجوف فراجع [من الرياض إلى سكاكا](services/intercity-transfers/riyadh-to-sakaka).",
    },
  },
  {
    path: `${C}/hail`,
    text: {
      en: "North of Hail, the road continues to Al Jouf: see [Riyadh to Sakaka](services/intercity-transfers/riyadh-to-sakaka).",
      ar: "وشمال حائل يكمل الطريق إلى الجوف: راجع [من الرياض إلى سكاكا](services/intercity-transfers/riyadh-to-sakaka).",
    },
  },
  {
    path: `${I}/riyadh-to-amman`,
    text: {
      en: "Stopping in Al Jouf instead? See [Riyadh to Sakaka](services/intercity-transfers/riyadh-to-sakaka).",
      ar: "وإن كانت وجهتك الجوف فراجع [من الرياض إلى سكاكا](services/intercity-transfers/riyadh-to-sakaka).",
    },
  },
];

export function applyInSaudi(pages: ServicePage[]) {
  const riyadh = pages.find((p) => p.path === RIYADH_CITY);
  if (!riyadh) throw new Error("in-saudi-2026-12-20: Riyadh city page not found");
  riyadh.copy = riyadhCopy;
  riyadh.updated = U;
  for (const extra of [`${CH}/monthly-car-with-driver`, `${S}/event-transportation/riyadh`, RIYADH_SAKAKA, SEDAN, GMC, STARIA])
    if (!riyadh.related.includes(extra)) riyadh.related.push(extra);

  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`in-saudi-2026-12-20: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[secs.length - 1];
      if (!s) throw new Error(`in-saudi-2026-12-20: no section on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const target of NEW) if (a.text.en.includes(target) && !p.related.includes(target)) p.related.push(target);
  }
}
