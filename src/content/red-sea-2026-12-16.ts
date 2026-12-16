import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Red Sea coast cluster, 16 Dec 2026 (owner request: Red Sea, Umluj and the smaller north-west towns).
 *
 * Why these four pages: the north-west is where the site already ranks. In Search Console (28 days to 11 Dec) the AlUla
 * pages and guides hold about 2,500 of 6,322 impressions at positions 8 to 11, with Hail, Yanbu and Jeddah to AlUla in
 * the top 12. Umluj and the Red Sea resorts sit on the same coast and the same AlUla circuit, the travellers are
 * high-value (resort guests, families on an Umrah + beach trip) and the only route pages we found for them are
 * Daytrip's Jeddah to Umluj and Madinah to Umluj listings. Each page answers its own question with its own facts;
 * none is a city-name swap of another page.
 *
 * Sources, read 16 Dec 2026:
 *  - Red Sea International Airport (RSI/OERS): Wikipedia (stored copy Nov 2026): opened 21 Sep 2023, Hanak, Tabuk
 *    Province; Saudia to Jeddah and Riyadh, flydubai to Dubai, Qatar Airways to Doha; about 20 km from the lagoons and
 *    islands of The Red Sea destination.
 *  - rsiairport.sa (arrivals): resort land transfers pre-booked at least 48 hours ahead; car + speed boat to Nujuma and
 *    The St. Regis Red Sea, about 90 minutes in all; Fly Red Sea seaplanes about 30 minutes, booked 7 days ahead.
 *  - Four Seasons Shura Island: 22 km, 25 minutes from RSI; island linked by a 1.2 km bridge; resort's own electric fleet.
 *  - Six Senses Southern Dunes: RSI 45 minutes, Al Wajh airport 1 hour, Yanbu airport 2 hours, AlUla airport 4.5 hours,
 *    Jeddah airport 5 hours, by private car.
 *  - The National (15 Jun 2026): Umluj about an hour from the Red Sea resorts; Umluj to AlUla about four and a half hours
 *    on Route 8888 and Route 328, past Al Ais; return option on Route 8776 and Route 5 through the Prince Mohammed bin
 *    Salman Royal Reserve, slightly longer.
 *  - Google Maps (site notes in gsc-growth.ts, 24 Nov 2026): Umluj to AlUla Old Town 3 h 59; Al Wajh 2 h 57.
 *  - Discover Saudi: Umluj about 150 km north of Yanbu. Our Yanbu airport page: Umluj about 145 km, 1 h 33 (Google Maps).
 *  - Daytrip: Jeddah to Umluj 491 km, 5 h 10; Madinah to Umluj 291 km, 3 h 50.
 *    Rome2Rio: Jeddah to Umluj about 535 km, 6 h 11; Madinah to Umluj about 351 km, 5 h 47.
 *    Our own pages: Jeddah to Yanbu 324 km; Madinah to Yanbu 246 km (Route 60).
 * No Red Sea airport page here on purpose: the owner's other site, Taxi Saudi Arabia (saudi-ride repo), already has a
 * Red Sea International Airport page and RSI-to-resort routes. A second page on this site would compete with it for the
 * same searches. Umluj, its town and its road routes are not covered there, so this site owns those.
 * No prices, ratings, fleet counts or resort partnerships are claimed. Resorts run their own transfers inside the
 * destination, and the pages say so.
 */
const U = "2026-12-16";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;
const T = `${S}/tourism-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const TAHOE = "fleet/chevrolet-tahoe-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const UMLUJ = `${C}/umluj`;
export const MADINAH_UMLUJ = `${I}/madinah-to-umluj`;
export const JEDDAH_UMLUJ = `${I}/jeddah-to-umluj`;
export const ALULA_UMLUJ = `${I}/alula-to-umluj`;
const NEW = [UMLUJ, MADINAH_UMLUJ, JEDDAH_UMLUJ, ALULA_UMLUJ];

const umluj: ServicePage = {
  path: UMLUJ,
  parent: C,
  variant: "default",
  service: "chauffeur",
  related: [`${A}/yanbu-airport`, ALULA_UMLUJ, MADINAH_UMLUJ, JEDDAH_UMLUJ, `${I}/umluj-to-aqaba`, `${C}/yanbu`, `${C}/tabuk`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Umluj",
      title: "Umluj Private Car with Driver: Red Sea Coast",
      description: "Private car with a driver in Umluj: Yanbu airport and Red Sea airport runs, the harbour for island trips, and long drives to AlUla, Madinah and Jeddah.",
      h1: "Umluj private car with driver on the Red Sea coast",
      eyebrow: "City transport · Umluj",
      answer: "Umluj is a small town on the Red Sea coast about 150 km north of Yanbu, known for its offshore islands and clear water and close to the new Red Sea resorts. It has no commercial airport, so most visitors arrive by road from Yanbu airport (about 145 km, an hour and a half) or Red Sea International Airport. RideSaudi arranges a private car with a driver for those airport runs and for longer trips to AlUla, Madinah and Jeddah.",
      summary: "A private car with a driver in and around Umluj: airport runs, the harbour, and long trips to AlUla, Madinah and Jeddah.",
      sections: [
        {
          h: "Why people come to Umluj",
          p: [
            "Umluj sits on the coast of Tabuk Province between Yanbu and Al Wajh. Its offshore islands, white sand and reefs earned it the nickname the Maldives of Saudi Arabia, and Saudi families have driven here for beach weekends for years. Since The Red Sea destination opened to the north, Umluj is also the nearest ordinary town for resort guests who want a meal out, a boat trip from the harbour or a day away from the resort.",
            "Business visitors come too: staff and contractors working on the Red Sea projects often stay in or pass through Umluj.",
          ],
        },
        {
          h: "Getting to Umluj: which airport",
          p: [
            "There is no commercial airport in Umluj itself. The two usual choices are [Yanbu airport](services/airport-transfers/yanbu-airport), about 145 km south (around 1 hour 33 minutes by Google Maps), with flights from Riyadh, Jeddah and Dammam, and Red Sea International Airport (RSI) to the north, which serves the resorts and has flights from Riyadh, Jeddah and some Gulf cities. Al Wajh's smaller airport, further north, is a third option. Pick the airport by flight times and price; the drive from any of them can be booked as one private transfer.",
          ],
        },
        {
          h: "Trips around Umluj",
          p: [
            "Inside the town, a car with a driver can take you between your hotel or chalet, the corniche, restaurants and the harbour where boat trips to the islands start. Boats are hired locally at the harbour; we arrange the road transport only, not the boat. For a day out along the coast or a visit to a resort restaurant, book the car by the hour or for the day, and say whether the resort needs your name at the gate.",
          ],
        },
        {
          h: "Long drives from Umluj",
          p: [
            "Umluj is a natural stop on longer journeys. Many visitors combine it with AlUla, about four hours inland: see [AlUla to Umluj](services/intercity-transfers/alula-to-umluj). Families on an Umrah trip add the Red Sea before or after Madinah: see [Madinah to Umluj](services/intercity-transfers/madinah-to-umluj). The coast road south to Jeddah and its airport is on [Jeddah to Umluj](services/intercity-transfers/jeddah-to-umluj), and for travellers heading north into Jordan, the whole coast road is on [Umluj to Aqaba](services/intercity-transfers/umluj-to-aqaba).",
          ],
        },
        {
          h: "Vehicles and what to tell us",
          p: [
            "A sedan is enough for one or two people with light bags. Beach and diving holidays usually need an SUV such as a [GMC Yukon](fleet/gmc-yukon-with-driver) for the luggage, and a group or two families travel together in a [Hyundai Staria](fleet/hyundai-staria-with-driver). Because Umluj is small and far from the big cities, give us your dates early; the quotation confirms the vehicle and driver available, and whether the car comes from Yanbu or is based nearby.",
          ],
        },
      ],
      table: {
        h: "Umluj by road",
        head: ["To / from", "Distance and time", "Source"],
        rows: [
          ["Yanbu airport (YNB)", "About 145 km, about 1 h 33 min", "Google Maps, Nov 2026"],
          ["Red Sea resorts", "About 1 hour", "The National, Jun 2026"],
          ["AlUla Old Town", "About 4 hours", "Google Maps, Nov 2026"],
          ["Madinah", "About 290 km inland or 390 km by the coast, 4 to 5 hours", "Daytrip; our Madinah to Yanbu page"],
          ["Jeddah", "About 475 to 535 km, 5 to 6 hours", "Daytrip, Rome2Rio, our Jeddah to Yanbu page"],
        ],
      },
      checklist: {
        h: "Include this in your Umluj enquiry",
        items: [
          "Where you start: Yanbu airport, Red Sea airport, a resort or an address in Umluj",
          "Where you are going, and the date and time",
          "Hotel, chalet or resort name in Umluj",
          "Number of passengers and suitcases, and any dive or fishing gear",
          "Whether you need the car by the hour or the day while you are there",
        ],
      },
      faqs: [
        { q: "Does Umluj have an airport?", a: "Not a commercial one. Most visitors fly to Yanbu, about 145 km south, or to Red Sea International Airport to the north, and continue by road." },
        { q: "How far is Umluj from Yanbu airport?", a: "About 145 km, around 1 hour 33 minutes by car along the coast (Google Maps, November 2026)." },
        { q: "Can you arrange the boat to the Umluj islands?", a: "No. Boats are hired locally at the harbour. We can take you to the harbour and collect you when you return." },
        { q: "Can we hire a car with a driver for a full day in Umluj?", a: "Yes. Ask for the car by the hour or for the day, with your plan for the day, and the quotation covers the driver's time." },
        { q: "Can you take us from Umluj to AlUla and back?", a: "Yes. AlUla is about four hours inland. It can be one-way, a return the next day, or a multi-day trip with the same driver." },
      ],
    },
    ar: {
      nav: "أملج",
      title: "سيارة خاصة مع سائق في أملج على البحر الأحمر",
      description: "سيارة خاصة مع سائق في أملج: من مطار ينبع ومطار البحر الأحمر، وإلى الميناء لرحلات الجزر، ورحلات طويلة إلى العلا والمدينة المنورة وجدة.",
      h1: "سيارة خاصة مع سائق في أملج على ساحل البحر الأحمر",
      eyebrow: "التنقل في المدن · أملج",
      answer: "أملج بلدة صغيرة على ساحل البحر الأحمر على بعد نحو 150 كم شمال ينبع، تشتهر بجزرها ومياهها الصافية، وهي قريبة من منتجعات البحر الأحمر الجديدة. وليس فيها مطار تجاري، فيصل أغلب الزوار بالطريق من مطار ينبع (نحو 145 كم، ساعة ونصف) أو من مطار البحر الأحمر الدولي. ورايد سعودي ترتب سيارة خاصة مع سائق لهذه الرحلات من المطار وللرحلات الأطول إلى العلا والمدينة المنورة وجدة.",
      summary: "سيارة خاصة مع سائق في أملج وما حولها: من المطار وإلى الميناء، ورحلات طويلة إلى العلا والمدينة وجدة.",
      sections: [
        {
          h: "لماذا يأتي الناس إلى أملج",
          p: [
            "تقع أملج على ساحل منطقة تبوك بين ينبع والوجه. وقد أكسبتها جزرها ورمالها البيضاء وشعابها لقب مالديف السعودية، وتأتيها العائلات السعودية منذ سنوات لعطلات نهاية الأسبوع على الشاطئ. ومنذ افتتاح وجهة البحر الأحمر شمالها أصبحت أملج أقرب بلدة عادية لنزلاء المنتجعات الذين يريدون وجبة في الخارج، أو رحلة بالقارب من الميناء، أو يومًا بعيدًا عن المنتجع.",
            "ويأتيها زوار الأعمال أيضًا، فكثير من العاملين والمقاولين في مشاريع البحر الأحمر يقيمون في أملج أو يمرون بها.",
          ],
        },
        {
          h: "الوصول إلى أملج: أي مطار",
          p: [
            "لا يوجد مطار تجاري في أملج نفسها. والخياران المعتادان [مطار ينبع](services/airport-transfers/yanbu-airport) على بعد نحو 145 كم جنوبًا (قرابة ساعة و33 دقيقة بحسب خرائط جوجل) وفيه رحلات من الرياض وجدة والدمام، ومطار البحر الأحمر الدولي شمالًا، وهو يخدم المنتجعات وفيه رحلات من الرياض وجدة وبعض مدن الخليج. ومطار الوجه الأصغر شمالًا خيار ثالث. اختر المطار بحسب مواعيد الرحلات وسعرها، فالطريق من أي منها يمكن حجزه رحلة خاصة واحدة.",
          ],
        },
        {
          h: "التنقل في أملج وما حولها",
          p: [
            "داخل البلدة تنقلك السيارة مع السائق بين فندقك أو شاليهك والكورنيش والمطاعم والميناء الذي تنطلق منه رحلات القوارب إلى الجزر. والقوارب تُستأجر محليًا من الميناء، ونحن نرتب التنقل البري فقط وليس القارب. وليوم على الساحل أو زيارة مطعم في أحد المنتجعات احجز السيارة بالساعة أو لليوم، واذكر هل يحتاج المنتجع اسمك عند البوابة.",
          ],
        },
        {
          h: "الرحلات الطويلة من أملج",
          p: [
            "أملج محطة طبيعية في الرحلات الطويلة. فكثير من الزوار يجمعونها مع العلا على بعد نحو أربع ساعات في الداخل: راجع [من العلا إلى أملج](services/intercity-transfers/alula-to-umluj). وتضيف العائلات المعتمرة البحر الأحمر قبل المدينة أو بعدها: راجع [من المدينة المنورة إلى أملج](services/intercity-transfers/madinah-to-umluj). والطريق الساحلي جنوبًا إلى جدة ومطارها في صفحة [من جدة إلى أملج](services/intercity-transfers/jeddah-to-umluj)، ولمن يتجه شمالًا إلى الأردن تجد الطريق الساحلي كاملًا في صفحة [من أملج إلى العقبة](services/intercity-transfers/umluj-to-aqaba).",
          ],
        },
        {
          h: "المركبات وما تخبرنا به",
          p: [
            "تكفي السيارة السيدان لشخص أو شخصين بأمتعة خفيفة. أما عطلات الشاطئ والغوص فتحتاج غالبًا سيارة دفع رباعي مثل [جمس يوكن](fleet/gmc-yukon-with-driver) للأمتعة، وتسافر المجموعة أو العائلتان معًا في [هيونداي ستاريا](fleet/hyundai-staria-with-driver). ولأن أملج صغيرة وبعيدة عن المدن الكبرى فأرسل تواريخك مبكرًا، ويؤكد عرض السعر المركبة والسائق المتاحين، وهل تأتي السيارة من ينبع أم مقرها قريب.",
          ],
        },
      ],
      table: {
        h: "أملج بالطريق",
        head: ["إلى / من", "المسافة والزمن", "المصدر"],
        rows: [
          ["مطار ينبع", "نحو 145 كم، قرابة ساعة و33 دقيقة", "خرائط جوجل، نوفمبر 2026"],
          ["منتجعات البحر الأحمر", "نحو ساعة", "ذا ناشونال، يونيو 2026"],
          ["البلدة القديمة في العلا", "نحو 4 ساعات", "خرائط جوجل، نوفمبر 2026"],
          ["المدينة المنورة", "نحو 290 كم عبر الداخل أو 390 كم عبر الساحل، من 4 إلى 5 ساعات", "داي تريب، وصفحة المدينة إلى ينبع"],
          ["جدة", "من 475 إلى 535 كم تقريبًا، من 5 إلى 6 ساعات", "داي تريب وروم تو ريو وصفحة جدة إلى ينبع"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب أملج",
        items: [
          "نقطة البداية: مطار ينبع أو مطار البحر الأحمر أو منتجع أو عنوان في أملج",
          "الوجهة والتاريخ والوقت",
          "اسم الفندق أو الشاليه أو المنتجع في أملج",
          "عدد الركاب والحقائب، وأي معدات غوص أو صيد",
          "هل تحتاج السيارة بالساعة أو لليوم أثناء إقامتك",
        ],
      },
      faqs: [
        { q: "هل يوجد مطار في أملج؟", a: "لا يوجد مطار تجاري. يسافر أغلب الزوار إلى ينبع على بعد نحو 145 كم جنوبًا، أو إلى مطار البحر الأحمر الدولي شمالًا، ثم يكملون بالطريق." },
        { q: "كم تبعد أملج عن مطار ينبع؟", a: "نحو 145 كم، أي قرابة ساعة و33 دقيقة بالسيارة على الساحل (خرائط جوجل، نوفمبر 2026)." },
        { q: "هل ترتبون القارب إلى جزر أملج؟", a: "لا. القوارب تُستأجر محليًا من الميناء، ويمكننا إيصالك إلى الميناء واستلامك عند عودتك." },
        { q: "هل يمكن استئجار سيارة مع سائق ليوم كامل في أملج؟", a: "نعم. اطلب السيارة بالساعة أو لليوم مع خطة يومك، ويشمل عرض السعر وقت السائق." },
        { q: "هل توصلوننا من أملج إلى العلا والعودة؟", a: "نعم. تبعد العلا نحو أربع ساعات في الداخل، ويمكن أن تكون الرحلة ذهابًا فقط أو عودة في اليوم التالي أو رحلة لعدة أيام مع السائق نفسه." },
      ],
    },
  },
};

const madinahToUmluj: ServicePage = {
  path: MADINAH_UMLUJ,
  parent: I,
  variant: "umrah",
  service: "intercity",
  related: [UMLUJ, `${I}/madinah-to-yanbu`, `${A}/madinah-airport`, `${C}/madinah`, `${S}/umrah-transport/madinah-ziyarat`, ALULA_UMLUJ, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Madinah to Umluj",
      title: "Madinah to Umluj by Car: About 4 to 5 Hours",
      description: "Madinah to Umluj by private car: about 290 km inland or 390 km via Yanbu, 4 to 5 hours. Umrah, then the Red Sea, for families. Quote on WhatsApp.",
      h1: "Madinah to Umluj by private car: from the Prophet's Mosque to the Red Sea",
      eyebrow: "Intercity · Madinah → Umluj",
      answer: "Madinah to Umluj is about 290 km on the inland road (Daytrip lists 291 km and 3 h 50) or about 390 km along the coast through Yanbu, so plan on four to five hours before stops. A private car with a driver takes you from your hotel near the Prophet's Mosque or Madinah airport to your hotel, chalet or resort pickup point in Umluj, and the same car can bring you back. The quotation is per vehicle.",
      summary: "The road from Madinah to Umluj on the Red Sea, about 290 to 390 km, by private car with a driver.",
      sections: [
        {
          h: "Umrah first, then the sea",
          p: [
            "Many families who come for Umrah now add a few days on the Red Sea. The usual plan is Makkah, then Madinah, then the coast at Umluj or the new resorts to the north, before flying home from Yanbu, Jeddah or Red Sea International Airport. Doing the Madinah leg by private car means no transfer from the hotel to the airport, no luggage limits for the Zamzam water and gifts, and a vehicle that waits while you pray on the way.",
          ],
        },
        {
          h: "Two roads: inland or along the coast",
          p: [
            "The shorter road runs north-west from Madinah through the hills to the coast near Umluj, about 290 km. Daytrip lists 291 km and 3 hours 50 minutes; Rome2Rio gives about 351 km and longer, which shows how much the figure depends on the road chosen. The other way goes down Route 60 to Yanbu, about 246 km as on [Madinah to Yanbu](services/intercity-transfers/madinah-to-yanbu), then about 145 km north along the coast, close to 390 km in all.",
            "The coast road is longer but passes Yanbu, which is handy for a meal or a hotel night, and it is the same road the airport transfer from Yanbu uses. The driver chooses on the day with you, based on traffic, road works and where you want to stop.",
          ],
        },
        {
          h: "Before you leave Madinah",
          p: [
            "If you want a last visit to Quba Mosque or the other sites before you go, add it to the start of the trip, or book [Madinah ziyarat](services/umrah-transport/madinah-ziyarat) separately the day before. Arriving in Madinah by air first? The driver can start from [Madinah airport](services/airport-transfers/madinah-airport) instead of the hotel.",
          ],
        },
        {
          h: "Arriving in Umluj and the resorts",
          p: [
            "Give the exact drop-off: a hotel or chalet in Umluj, the harbour, or a resort. The resorts of The Red Sea destination run their own transfers inside the destination, so for a resort we drop you at the pickup point the resort names, unless the resort confirms that outside vehicles may enter. Local trips in town are on [Umluj private car with driver](services/city-transport/umluj).",
          ],
        },
        {
          h: "Which vehicle",
          p: [
            "For a family with Umrah luggage and beach bags, a [GMC Yukon](fleet/gmc-yukon-with-driver) is the usual choice; two families or a bigger group fit together in a [Hyundai Staria](fleet/hyundai-staria-with-driver). The quotation confirms the vehicle for your date.",
          ],
        },
      ],
      table: {
        h: "Madinah to Umluj: distance and time by road",
        head: ["Road", "Distance and time", "Source"],
        rows: [
          ["Inland road", "About 291 km, about 3 h 50 min", "Daytrip, Dec 2026"],
          ["Route planner reading", "About 351 km, about 5 h 47 min", "Rome2Rio"],
          ["Coast road via Yanbu", "About 246 km + 145 km, close to 390 km", "Our Madinah to Yanbu and Yanbu airport pages (Google Maps)"],
          ["Plan for", "Four to five hours before stops", "RideSaudi"],
        ],
      },
      checklist: {
        h: "Include this in your Madinah to Umluj enquiry",
        items: [
          "Hotel in Madinah or Madinah airport, with the time you want to leave",
          "Drop-off in Umluj: hotel, chalet, harbour or the resort's pickup point",
          "Number of passengers, suitcases and Zamzam cartons",
          "Any stop: Quba Mosque before leaving, or a meal in Yanbu",
          "Whether you also need the return trip or an onward airport transfer",
        ],
      },
      faqs: [
        { q: "How far is Umluj from Madinah by car?", a: "About 290 km on the inland road, around 3 hours 50 minutes by Daytrip's figure, or close to 390 km along the coast through Yanbu. Plan on four to five hours before stops." },
        { q: "Can we stop at Quba Mosque before leaving Madinah?", a: "Yes. Add it to the start of the trip in your enquiry, and the timing allows for the visit." },
        { q: "Can the driver take us to a Red Sea resort?", a: "To the resort's pickup point, or to the resort itself if it allows outside vehicles. The resorts of The Red Sea destination run their own transfers inside the destination." },
        { q: "Do you drive Umluj to Madinah as well?", a: "Yes. Send the direction and date; both directions are quoted per vehicle." },
        { q: "Is it better to drive or fly from Madinah to the Red Sea?", a: "There are no direct flights from Madinah to Umluj, so flying means connecting through another city. A private car is usually simpler for a family with luggage." },
      ],
    },
    ar: {
      nav: "المدينة المنورة إلى أملج",
      title: "من المدينة المنورة إلى أملج كم ساعة بالسيارة؟",
      description: "من المدينة المنورة إلى أملج بسيارة خاصة: نحو 290 كم عبر الداخل أو 390 كم عبر ينبع، من 4 إلى 5 ساعات. العمرة ثم البحر الأحمر للعائلات. عرض السعر على واتساب.",
      h1: "من المدينة المنورة إلى أملج بسيارة خاصة: من المسجد النبوي إلى البحر الأحمر",
      eyebrow: "بين المدن · المدينة المنورة ← أملج",
      answer: "المسافة من المدينة المنورة إلى أملج نحو 290 كم عبر الطريق الداخلي (تذكر داي تريب 291 كم وثلاث ساعات و50 دقيقة)، أو نحو 390 كم عبر الساحل مرورًا بينبع، فخطط لأربع إلى خمس ساعات قبل التوقفات. وتنقلك سيارة خاصة مع سائق من فندقك قرب المسجد النبوي أو من مطار المدينة إلى فندقك أو شاليهك أو نقطة استلام منتجعك في أملج، ويمكن للسيارة نفسها إعادتك. ويكون السعر للمركبة.",
      summary: "الطريق من المدينة المنورة إلى أملج على البحر الأحمر، من 290 إلى 390 كم تقريبًا، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "العمرة أولًا ثم البحر",
          p: [
            "كثير من العائلات التي تأتي للعمرة تضيف الآن أيامًا على البحر الأحمر. والخطة المعتادة مكة المكرمة ثم المدينة المنورة ثم الساحل في أملج أو المنتجعات الجديدة شمالها، ثم العودة جوًا من ينبع أو جدة أو مطار البحر الأحمر الدولي. وقطع مرحلة المدينة بسيارة خاصة يعني لا انتقال من الفندق إلى المطار، ولا حدود لأمتعة ماء زمزم والهدايا، ومركبة تنتظرك وأنت تصلي في الطريق.",
          ],
        },
        {
          h: "طريقان: عبر الداخل أو على الساحل",
          p: [
            "يتجه الطريق الأقصر من المدينة شمالًا غربًا عبر الجبال إلى الساحل قرب أملج، نحو 290 كم. وتذكر داي تريب 291 كم وثلاث ساعات و50 دقيقة، ويذكر روم تو ريو نحو 351 كم ومدة أطول، وهذا يبين كم يعتمد الرقم على الطريق المختار. والطريق الآخر ينزل على طريق 60 إلى ينبع، نحو 246 كم كما في صفحة [من المدينة إلى ينبع](services/intercity-transfers/madinah-to-yanbu)، ثم نحو 145 كم شمالًا على الساحل، أي قرابة 390 كم في المجموع.",
            "الطريق الساحلي أطول لكنه يمر بينبع، وهذا مفيد لوجبة أو مبيت، وهو الطريق نفسه الذي يسلكه التوصيل من مطار ينبع. ويختار السائق معك في يومه بحسب الحركة وأعمال الطرق وأين تريد التوقف.",
          ],
        },
        {
          h: "قبل مغادرة المدينة",
          p: [
            "إن أردت زيارة أخيرة لمسجد قباء أو غيره قبل السفر فأضفها إلى بداية الرحلة، أو احجز [زيارات المدينة](services/umrah-transport/madinah-ziyarat) منفصلة في اليوم السابق. وإن وصلت إلى المدينة جوًا أولًا فيمكن أن يبدأ السائق من [مطار المدينة](services/airport-transfers/madinah-airport) بدل الفندق.",
          ],
        },
        {
          h: "الوصول إلى أملج والمنتجعات",
          p: [
            "حدّد نقطة الوصول بدقة: فندق أو شاليه في أملج، أو الميناء، أو منتجع. وتشغّل منتجعات وجهة البحر الأحمر تنقلاتها داخل الوجهة بنفسها، لذلك نوصلك إلى نقطة الاستلام التي يحددها المنتجع، إلا إذا أكد المنتجع أن المركبات الخارجية يُسمح لها بالدخول. والتنقل داخل البلدة في صفحة [سيارة خاصة مع سائق في أملج](services/city-transport/umluj).",
          ],
        },
        {
          h: "أي مركبة",
          p: [
            "للعائلة بأمتعة العمرة وحقائب الشاطئ تكون [جمس يوكن](fleet/gmc-yukon-with-driver) الخيار المعتاد، وتتسع [هيونداي ستاريا](fleet/hyundai-staria-with-driver) لعائلتين أو مجموعة أكبر معًا. ويؤكد عرض السعر المركبة لتاريخك.",
          ],
        },
      ],
      table: {
        h: "من المدينة المنورة إلى أملج: المسافة والزمن بالطريق",
        head: ["الطريق", "المسافة والزمن", "المصدر"],
        rows: [
          ["الطريق الداخلي", "نحو 291 كم، قرابة 3 ساعات و50 دقيقة", "داي تريب، ديسمبر 2026"],
          ["قراءة مخطط الطرق", "نحو 351 كم، قرابة 5 ساعات و47 دقيقة", "روم تو ريو"],
          ["الطريق الساحلي عبر ينبع", "نحو 246 كم + 145 كم، قرابة 390 كم", "صفحتا المدينة إلى ينبع ومطار ينبع (خرائط جوجل)"],
          ["خطط لـ", "من أربع إلى خمس ساعات قبل التوقفات", "رايد سعودي"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب المدينة إلى أملج",
        items: [
          "الفندق في المدينة أو مطار المدينة، ووقت المغادرة",
          "نقطة الوصول في أملج: فندق أو شاليه أو الميناء أو نقطة استلام المنتجع",
          "عدد الركاب والحقائب وكراتين ماء زمزم",
          "أي توقف: مسجد قباء قبل المغادرة أو وجبة في ينبع",
          "هل تحتاج رحلة العودة أو توصيلًا إلى مطار بعدها",
        ],
      },
      faqs: [
        { q: "كم تبعد أملج عن المدينة المنورة بالسيارة؟", a: "نحو 290 كم عبر الطريق الداخلي، قرابة ثلاث ساعات و50 دقيقة بحسب داي تريب، أو قرابة 390 كم عبر الساحل مرورًا بينبع. خطط لأربع إلى خمس ساعات قبل التوقفات." },
        { q: "هل يمكن التوقف في مسجد قباء قبل مغادرة المدينة؟", a: "نعم. أضفه إلى بداية الرحلة في طلبك، ويُحسب وقت الزيارة في التوقيت." },
        { q: "هل يوصلنا السائق إلى منتجع على البحر الأحمر؟", a: "إلى نقطة استلام المنتجع، أو إلى المنتجع نفسه إن سمح بدخول المركبات الخارجية. فمنتجعات وجهة البحر الأحمر تشغّل تنقلاتها داخل الوجهة بنفسها." },
        { q: "هل توصلون من أملج إلى المدينة المنورة أيضًا؟", a: "نعم. أرسل الاتجاه والتاريخ، والاتجاهان يُسعَّران للمركبة." },
        { q: "هل الأفضل السفر بالسيارة أم بالطائرة من المدينة إلى البحر الأحمر؟", a: "لا توجد رحلات مباشرة من المدينة إلى أملج، فالطيران يعني الربط عبر مدينة أخرى. والسيارة الخاصة غالبًا أسهل للعائلة بأمتعتها." },
      ],
    },
  },
};

const jeddahToUmluj: ServicePage = {
  path: JEDDAH_UMLUJ,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [UMLUJ, `${I}/jeddah-to-yanbu`, `${A}/jeddah-airport`, `${C}/jeddah`, `${C}/king-abdullah-economic-city`, `${A}/yanbu-airport`, GMC, SUBURBAN],
  updated: U,
  copy: {
    en: {
      nav: "Jeddah to Umluj",
      title: "Jeddah to Umluj by Car: About 490 km",
      description: "Jeddah to Umluj by private car: about 475 to 535 km up the Red Sea coast via Yanbu, 5 to 6 hours. From Jeddah airport or your door. Quote on WhatsApp.",
      h1: "Jeddah to Umluj by private car, up the Red Sea coast",
      eyebrow: "Intercity · Jeddah → Umluj",
      answer: "Jeddah to Umluj is about 475 to 535 km by road, roughly 5 to 6 hours before stops: Daytrip lists 491 km and 5 h 10, Rome2Rio about 535 km and 6 h 11. The road follows the Red Sea coast north past King Abdullah Economic City, Rabigh and Yanbu. A private car with a driver takes you from Jeddah airport, a hotel or your home to Umluj or the Red Sea resorts' pickup point. The quotation is per vehicle.",
      summary: "The coast road from Jeddah to Umluj, about 490 km via Yanbu, by private car with a driver.",
      sections: [
        {
          h: "Who drives Jeddah to Umluj",
          p: [
            "Jeddah families drive up for beach weekends and school holidays, and international visitors who land at Jeddah airport use the road to reach Umluj and the Red Sea resorts without a second flight. Others come back south at the end of a resort stay to catch a flight home from Jeddah, or to start an Umrah in Makkah.",
          ],
        },
        {
          h: "The coast road north",
          p: [
            "From Jeddah the road heads north along the coast past King Abdullah Economic City and Rabigh to Yanbu, about 324 km as on [Jeddah to Yanbu](services/intercity-transfers/jeddah-to-yanbu). From Yanbu it is about 145 to 150 km further north to Umluj. That adds up to roughly 475 km; Daytrip publishes 491 km and Rome2Rio about 535 km, depending on the start and end points. Allow 5 to 6 hours of driving, more with prayers and a meal stop in Yanbu.",
          ],
        },
        {
          h: "Straight from Jeddah airport",
          p: [
            "If you land at [Jeddah airport](services/airport-transfers/jeddah-airport), the driver can meet you at arrivals and go straight north, which saves a connecting flight to Yanbu or Red Sea International Airport. Send your flight number so the pickup time follows the real landing time. For a late arrival, many travellers stay the night in Jeddah or Yanbu and finish the drive in daylight.",
          ],
        },
        {
          h: "Arriving in Umluj or a resort",
          p: [
            "Give the exact drop-off: a hotel or chalet in Umluj, or your resort. Resorts in The Red Sea destination run their own transfers inside the destination, so we drop you at the resort's pickup point unless the resort confirms outside vehicles may enter. Local trips in town are on [Umluj private car with driver](services/city-transport/umluj).",
          ],
        },
        {
          h: "Which vehicle",
          p: [
            "For a holiday with large suitcases, a [GMC Yukon](fleet/gmc-yukon-with-driver) or a [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) carries the most luggage; a larger party fits in a Staria van. The quotation confirms the vehicle available for your date.",
          ],
        },
      ],
      table: {
        h: "Jeddah to Umluj: distance and time by road",
        head: ["Leg or source", "Distance and time"],
        rows: [
          ["Jeddah to Yanbu (coast road)", "About 324 km"],
          ["Yanbu to Umluj", "About 145 to 150 km, about 1 h 30 min"],
          ["Daytrip, Jeddah to Umluj", "491 km, about 5 h 10 min"],
          ["Rome2Rio, Jeddah to Umluj", "About 535 km, about 6 h 11 min"],
          ["Plan for", "5 to 6 hours before stops"],
        ],
      },
      checklist: {
        h: "Include this in your Jeddah to Umluj enquiry",
        items: [
          "Pickup: Jeddah airport (with flight number), a hotel or an address in Jeddah",
          "Drop-off: hotel or chalet in Umluj, or your resort's pickup point",
          "Date and time, and whether you want a night on the way",
          "Number of passengers and suitcases, plus any dive or golf bags",
          "Whether you also need the return trip",
        ],
      },
      faqs: [
        { q: "How far is Umluj from Jeddah by road?", a: "About 475 to 535 km depending on the start and end points, roughly 5 to 6 hours of driving before stops. Daytrip lists 491 km." },
        { q: "Can you pick us up at Jeddah airport for Umluj?", a: "Yes. The driver meets you at arrivals and follows your flight's real landing time. Send the flight number with the enquiry." },
        { q: "Can we stop in Yanbu on the way?", a: "Yes. Yanbu is about two-thirds of the way, a natural place for a meal or a night." },
        { q: "Do you drive Umluj to Jeddah as well?", a: "Yes. Send the direction and date; both directions are quoted per vehicle." },
        { q: "Is it better to fly to Yanbu or drive from Jeddah?", a: "Flying to Yanbu and driving about an hour and a half is quicker if the flight times suit you. Driving the whole way avoids a connection and luggage limits, which often suits families." },
      ],
    },
    ar: {
      nav: "جدة إلى أملج",
      title: "من جدة إلى أملج كم ساعة؟ نحو 490 كم بالسيارة",
      description: "من جدة إلى أملج بسيارة خاصة: من 475 إلى 535 كم تقريبًا على ساحل البحر الأحمر عبر ينبع، من 5 إلى 6 ساعات. من مطار جدة أو من بابك. عرض السعر على واتساب.",
      h1: "من جدة إلى أملج بسيارة خاصة على ساحل البحر الأحمر",
      eyebrow: "بين المدن · جدة ← أملج",
      answer: "المسافة من جدة إلى أملج من 475 إلى 535 كم تقريبًا بالطريق، أي من 5 إلى 6 ساعات قبل التوقفات: تذكر داي تريب 491 كم و5 ساعات و10 دقائق، ويذكر روم تو ريو نحو 535 كم و6 ساعات و11 دقيقة. ويتبع الطريق ساحل البحر الأحمر شمالًا مرورًا بمدينة الملك عبدالله الاقتصادية ورابغ وينبع. وتنقلك سيارة خاصة مع سائق من مطار جدة أو فندق أو منزلك إلى أملج أو نقطة استلام منتجعات البحر الأحمر. ويكون السعر للمركبة.",
      summary: "الطريق الساحلي من جدة إلى أملج، نحو 490 كم عبر ينبع، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "من يسافر من جدة إلى أملج",
          p: [
            "تسافر عائلات جدة شمالًا لعطلات نهاية الأسبوع والإجازات المدرسية، ويستخدم الزوار القادمون إلى مطار جدة الطريق للوصول إلى أملج ومنتجعات البحر الأحمر دون رحلة طيران ثانية. ويعود آخرون جنوبًا في نهاية إقامتهم في المنتجع للحاق برحلة من جدة أو لبدء العمرة في مكة المكرمة.",
          ],
        },
        {
          h: "الطريق الساحلي شمالًا",
          p: [
            "يتجه الطريق من جدة شمالًا على الساحل مرورًا بمدينة الملك عبدالله الاقتصادية ورابغ حتى ينبع، نحو 324 كم كما في صفحة [من جدة إلى ينبع](services/intercity-transfers/jeddah-to-yanbu). ومن ينبع نحو 145 إلى 150 كم أخرى شمالًا إلى أملج. والمجموع قرابة 475 كم، وتنشر داي تريب 491 كم وروم تو ريو نحو 535 كم بحسب نقطتي البداية والنهاية. خصص من 5 إلى 6 ساعات قيادة، وأكثر مع الصلوات وتوقف للطعام في ينبع.",
          ],
        },
        {
          h: "مباشرة من مطار جدة",
          p: [
            "إن هبطت في [مطار جدة](services/airport-transfers/jeddah-airport) يستقبلك السائق في صالة الوصول ويتجه شمالًا مباشرة، فتوفر رحلة ربط إلى ينبع أو مطار البحر الأحمر الدولي. أرسل رقم رحلتك ليتبع موعد الاستلام وقت الهبوط الفعلي. وفي الوصول المتأخر يبيت كثير من المسافرين ليلة في جدة أو ينبع ويكملون الطريق في النهار.",
          ],
        },
        {
          h: "الوصول إلى أملج أو المنتجع",
          p: [
            "حدّد نقطة الوصول بدقة: فندق أو شاليه في أملج، أو منتجعك. وتشغّل منتجعات وجهة البحر الأحمر تنقلاتها داخل الوجهة بنفسها، لذلك نوصلك إلى نقطة استلام المنتجع إلا إذا أكد المنتجع أن المركبات الخارجية يُسمح لها بالدخول. والتنقل داخل البلدة في صفحة [سيارة خاصة مع سائق في أملج](services/city-transport/umluj).",
          ],
        },
        {
          h: "أي مركبة",
          p: [
            "لعطلة بحقائب كبيرة تحمل [جمس يوكن](fleet/gmc-yukon-with-driver) أو [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أكبر قدر من الأمتعة، وتتسع حافلة ستاريا للمجموعة الأكبر. ويؤكد عرض السعر المركبة المتاحة لتاريخك.",
          ],
        },
      ],
      table: {
        h: "من جدة إلى أملج: المسافة والزمن بالطريق",
        head: ["المرحلة أو المصدر", "المسافة والزمن"],
        rows: [
          ["من جدة إلى ينبع (الطريق الساحلي)", "نحو 324 كم"],
          ["من ينبع إلى أملج", "من 145 إلى 150 كم تقريبًا، نحو ساعة ونصف"],
          ["داي تريب، من جدة إلى أملج", "491 كم، قرابة 5 ساعات و10 دقائق"],
          ["روم تو ريو، من جدة إلى أملج", "نحو 535 كم، قرابة 6 ساعات و11 دقيقة"],
          ["خطط لـ", "من 5 إلى 6 ساعات قبل التوقفات"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب جدة إلى أملج",
        items: [
          "نقطة الاستلام: مطار جدة (مع رقم الرحلة) أو فندق أو عنوان في جدة",
          "نقطة الوصول: فندق أو شاليه في أملج، أو نقطة استلام منتجعك",
          "التاريخ والوقت، وهل تريد المبيت في الطريق",
          "عدد الركاب والحقائب، وأي معدات غوص أو غولف",
          "هل تحتاج رحلة العودة أيضًا",
        ],
      },
      faqs: [
        { q: "كم تبعد أملج عن جدة بالطريق؟", a: "من 475 إلى 535 كم تقريبًا بحسب نقطتي البداية والنهاية، أي من 5 إلى 6 ساعات قيادة قبل التوقفات. وتذكر داي تريب 491 كم." },
        { q: "هل تستقبلوننا في مطار جدة للذهاب إلى أملج؟", a: "نعم. يستقبلك السائق في صالة الوصول ويتبع وقت هبوط رحلتك الفعلي. أرسل رقم الرحلة مع طلبك." },
        { q: "هل يمكن التوقف في ينبع في الطريق؟", a: "نعم. تقع ينبع على نحو ثلثي الطريق، وهي مكان مناسب لوجبة أو مبيت." },
        { q: "هل توصلون من أملج إلى جدة أيضًا؟", a: "نعم. أرسل الاتجاه والتاريخ، والاتجاهان يُسعَّران للمركبة." },
        { q: "هل الأفضل الطيران إلى ينبع أم السفر بالسيارة من جدة؟", a: "الطيران إلى ينبع ثم ساعة ونصف بالسيارة أسرع إن ناسبتك مواعيد الرحلات. أما السفر بالسيارة كل الطريق فيجنبك الربط وحدود الأمتعة، وهذا يناسب العائلات غالبًا." },
      ],
    },
  },
};

const alulaToUmluj: ServicePage = {
  path: ALULA_UMLUJ,
  parent: I,
  variant: "luxury",
  service: "intercity",
  related: [UMLUJ, `${T}/alula`, `${A}/alula-airport`, `${I}/yanbu-to-alula`, `${I}/madinah-to-alula`, `${C}/tabuk`, TAHOE, GMC],
  updated: U,
  copy: {
    en: {
      nav: "AlUla to Umluj",
      title: "AlUla to Umluj & the Red Sea by Private Car",
      description: "AlUla to Umluj and the Red Sea resorts by private car: about 4 to 4.5 hours inland through the lava fields. Both directions, per vehicle. Quote on WhatsApp.",
      h1: "AlUla to Umluj and the Red Sea resorts by private car",
      eyebrow: "Intercity · AlUla ⇄ Umluj and the Red Sea",
      answer: "AlUla to Umluj takes about four hours by road (Google Maps gives 3 h 59 from AlUla Old Town), and four to four and a half hours to the Red Sea resorts; Six Senses Southern Dunes gives 4.5 hours from AlUla airport. The road crosses the lava fields on Route 328 and Route 8888 with few towns in between. RideSaudi arranges a private car with a driver for the trip in either direction, quoted per vehicle.",
      summary: "The inland road between AlUla and Umluj or the Red Sea resorts, about four hours, by private car with a driver.",
      sections: [
        {
          h: "Desert heritage and the sea in one trip",
          p: [
            "AlUla and The Red Sea are the two destinations most international visitors pair in north-west Saudi Arabia: the tombs of Hegra and the sandstone valleys, then a few days on the beach and the reefs. There are a few flights a week between AlUla and Red Sea International Airport, but they do not run every day, and many travellers prefer the drive for the scenery and the freedom to leave when they want.",
          ],
        },
        {
          h: "The road: lava fields and Al Ais",
          p: [
            "Leaving Umluj the road heads inland on Route 8888 and then Route 328 across black lava fields and wide wadis, past the town of Al Ais, about an hour in, and on to AlUla (The National, June 2026). Close to AlUla it becomes a straight dual carriageway to the airport roundabout. Google Maps gives about 3 hours 59 minutes from Umluj to AlUla Old Town in usual traffic. A slightly longer return goes on Route 8776 and Route 5 through the Prince Mohammed bin Salman Royal Reserve.",
            "There are long stretches with no fuel or shops, which is one reason travellers choose a driver who knows the road over a rental car. The driver plans fuel, prayer and meal stops with you.",
          ],
        },
        {
          h: "Starting or ending at a Red Sea resort",
          p: [
            "Resorts in The Red Sea destination run their own transfers inside the destination, and some islands are reached only by boat or seaplane. For those, we collect you at, or drop you at, the mainland pickup point the resort names, unless the resort confirms that outside vehicles may enter.",
          ],
        },
        {
          h: "In AlUla",
          p: [
            "In AlUla, give us the hotel or resort name, or [AlUla airport](services/airport-transfers/alula-airport) if you fly out from there. For moving between sites during your stay, see [AlUla private transport](services/tourism-transport/alula). Coming from the south instead? [Yanbu to AlUla](services/intercity-transfers/yanbu-to-alula) uses part of the same Route 328.",
          ],
        },
        {
          h: "Which vehicle",
          p: [
            "This is a long trip on open desert roads, so most guests choose a full-size SUV such as a [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver), with room for resort luggage. Tell us the number of passengers and bags, and the quotation confirms the vehicle for your date.",
          ],
        },
      ],
      table: {
        h: "AlUla to Umluj and the Red Sea: time by road",
        head: ["From / to", "Time by road", "Source"],
        rows: [
          ["Umluj to AlUla Old Town", "About 3 h 59 min", "Google Maps, Nov 2026"],
          ["Umluj to AlUla (Route 8888 and Route 328)", "About 4 h 30 min", "The National, Jun 2026"],
          ["AlUla airport to Six Senses Southern Dunes", "About 4 h 30 min", "Six Senses"],
          ["Red Sea resorts to Umluj town", "About 1 hour", "The National, Jun 2026"],
        ],
      },
      checklist: {
        h: "Include this in your AlUla and Umluj enquiry",
        items: [
          "Direction and date, and the time you want to leave",
          "AlUla hotel or resort, or AlUla airport",
          "Umluj hotel or chalet, or the Red Sea resort and its pickup point",
          "Number of passengers and suitcases",
          "Any stop on the way, such as lunch in Al Ais or a viewpoint over the lava fields",
        ],
      },
      faqs: [
        { q: "How long is the drive from AlUla to Umluj?", a: "About four hours. Google Maps gives 3 hours 59 minutes from AlUla Old Town to Umluj in usual traffic; with stops, allow four and a half to five hours." },
        { q: "How far are the Red Sea resorts from AlUla by car?", a: "Around four to four and a half hours. Six Senses Southern Dunes gives four and a half hours from AlUla airport." },
        { q: "Is there a flight between AlUla and the Red Sea?", a: "There are a few flights a week between AlUla and Red Sea International Airport, but not every day. The drive works on any day and at any time you choose." },
        { q: "Can you collect us from a Red Sea resort for AlUla?", a: "Yes, from the resort's mainland pickup point, or from the resort itself if it allows outside vehicles. Name the resort and your check-out time." },
        { q: "Are there fuel stations on the AlUla to Umluj road?", a: "There are long stretches without services. The driver plans fuel, prayer and meal stops, for example around Al Ais." },
      ],
    },
    ar: {
      nav: "العلا إلى أملج",
      title: "من العلا إلى أملج والبحر الأحمر بسيارة خاصة",
      description: "من العلا إلى أملج ومنتجعات البحر الأحمر بسيارة خاصة: من 4 إلى 4.5 ساعات عبر الحرات. في الاتجاهين، والسعر للمركبة. عرض السعر على واتساب.",
      h1: "من العلا إلى أملج ومنتجعات البحر الأحمر بسيارة خاصة",
      eyebrow: "بين المدن · العلا ⇄ أملج والبحر الأحمر",
      answer: "الرحلة من العلا إلى أملج نحو أربع ساعات بالطريق (تذكر خرائط جوجل 3 ساعات و59 دقيقة من البلدة القديمة في العلا)، ومن أربع إلى أربع ساعات ونصف إلى منتجعات البحر الأحمر، ويذكر منتجع سكس سنسز الكثبان الجنوبية أربع ساعات ونصف من مطار العلا. ويعبر الطريق الحرات على طريق 328 وطريق 8888 بقرى قليلة بينهما. ورايد سعودي ترتب سيارة خاصة مع سائق في الاتجاهين، ويكون السعر للمركبة.",
      summary: "الطريق الداخلي بين العلا وأملج أو منتجعات البحر الأحمر، نحو أربع ساعات، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "التراث الصحراوي والبحر في رحلة واحدة",
          p: [
            "العلا والبحر الأحمر هما الوجهتان اللتان يجمع بينهما أغلب الزوار الدوليين في شمال غرب المملكة: مقابر الحجر والأودية الرملية، ثم أيام على الشاطئ والشعاب. وتوجد بضع رحلات طيران أسبوعيًا بين العلا ومطار البحر الأحمر الدولي، لكنها ليست يومية، ويفضّل كثير من المسافرين الطريق لمناظره ولحرية المغادرة في الوقت الذي يريدونه.",
          ],
        },
        {
          h: "الطريق: الحرات والعيص",
          p: [
            "من أملج يتجه الطريق إلى الداخل على طريق 8888 ثم طريق 328 عبر الحرات السوداء والأودية الواسعة، مرورًا ببلدة العيص بعد نحو ساعة، ثم إلى العلا (ذا ناشونال، يونيو 2026). وقرب العلا يصبح طريقًا مزدوجًا مستقيمًا حتى دوار المطار. وتذكر خرائط جوجل نحو 3 ساعات و59 دقيقة من أملج إلى البلدة القديمة في العلا في الحركة المعتادة. ويوجد طريق عودة أطول قليلًا على طريق 8776 وطريق 5 عبر محمية الأمير محمد بن سلمان الملكية.",
            "وفي الطريق مسافات طويلة بلا وقود أو متاجر، وهذا من أسباب اختيار المسافرين سائقًا يعرف الطريق بدل سيارة مستأجرة. ويخطط السائق معك للتزود بالوقود والصلاة والطعام.",
          ],
        },
        {
          h: "البداية أو النهاية في منتجع على البحر الأحمر",
          p: [
            "تشغّل منتجعات وجهة البحر الأحمر تنقلاتها داخل الوجهة بنفسها، وبعض الجزر لا يُصل إليها إلا بالقارب أو الطائرة المائية. لذلك نستلمك أو نوصلك عند نقطة الاستلام البرية التي يحددها المنتجع، إلا إذا أكد المنتجع أن المركبات الخارجية يُسمح لها بالدخول.",
          ],
        },
        {
          h: "في العلا",
          p: [
            "في العلا أعطنا اسم الفندق أو المنتجع، أو [مطار العلا](services/airport-transfers/alula-airport) إن كانت رحلتك منه. وللتنقل بين المواقع أثناء إقامتك راجع [التنقل الخاص في العلا](services/tourism-transport/alula). وإن كنت قادمًا من الجنوب فصفحة [من ينبع إلى العلا](services/intercity-transfers/yanbu-to-alula) تستخدم جزءًا من طريق 328 نفسه.",
          ],
        },
        {
          h: "أي مركبة",
          p: [
            "هذه رحلة طويلة على طرق صحراوية مفتوحة، لذلك يختار أغلب الضيوف سيارة دفع رباعي كبيرة مثل [شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) تتسع لأمتعة المنتجع. أخبرنا بعدد الركاب والحقائب، ويؤكد عرض السعر المركبة لتاريخك.",
          ],
        },
      ],
      table: {
        h: "من العلا إلى أملج والبحر الأحمر: الزمن بالطريق",
        head: ["من / إلى", "الزمن بالطريق", "المصدر"],
        rows: [
          ["من أملج إلى البلدة القديمة في العلا", "قرابة 3 ساعات و59 دقيقة", "خرائط جوجل، نوفمبر 2026"],
          ["من أملج إلى العلا (طريق 8888 وطريق 328)", "نحو 4 ساعات و30 دقيقة", "ذا ناشونال، يونيو 2026"],
          ["من مطار العلا إلى سكس سنسز الكثبان الجنوبية", "نحو 4 ساعات و30 دقيقة", "سكس سنسز"],
          ["من منتجعات البحر الأحمر إلى بلدة أملج", "نحو ساعة", "ذا ناشونال، يونيو 2026"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب العلا وأملج",
        items: [
          "الاتجاه والتاريخ ووقت المغادرة",
          "الفندق أو المنتجع في العلا، أو مطار العلا",
          "الفندق أو الشاليه في أملج، أو منتجع البحر الأحمر ونقطة الاستلام",
          "عدد الركاب والحقائب",
          "أي توقف في الطريق، مثل الغداء في العيص أو إطلالة على الحرات",
        ],
      },
      faqs: [
        { q: "كم تستغرق الرحلة من العلا إلى أملج بالسيارة؟", a: "نحو أربع ساعات. تذكر خرائط جوجل 3 ساعات و59 دقيقة من البلدة القديمة في العلا إلى أملج في الحركة المعتادة، ومع التوقفات خصص من أربع ساعات ونصف إلى خمس." },
        { q: "كم تبعد منتجعات البحر الأحمر عن العلا بالسيارة؟", a: "من أربع إلى أربع ساعات ونصف تقريبًا. ويذكر سكس سنسز الكثبان الجنوبية أربع ساعات ونصف من مطار العلا." },
        { q: "هل توجد رحلة طيران بين العلا والبحر الأحمر؟", a: "توجد بضع رحلات أسبوعيًا بين العلا ومطار البحر الأحمر الدولي، لكنها ليست يومية. أما الطريق فمتاح في أي يوم وأي وقت تختاره." },
        { q: "هل تستلموننا من منتجع على البحر الأحمر إلى العلا؟", a: "نعم، من نقطة الاستلام البرية للمنتجع، أو من المنتجع نفسه إن سمح بدخول المركبات الخارجية. اذكر اسم المنتجع ووقت المغادرة." },
        { q: "هل توجد محطات وقود على طريق العلا إلى أملج؟", a: "في الطريق مسافات طويلة بلا خدمات، ويخطط السائق للتزود بالوقود والصلاة والطعام، مثلًا عند العيص." },
      ],
    },
  },
};

export const redSeaPages: ServicePage[] = [umluj, madinahToUmluj, jeddahToUmluj, alulaToUmluj];

type L = Record<Locale, string>;
/** Sentences added to the last paragraph of an existing page's section, so readers (and Google) reach the new pages. */
const links: { path: string; section: number; text: L }[] = [
  {
    path: `${A}/yanbu-airport`,
    section: -1,
    text: {
      en: "For the town itself, see [Umluj private car with driver](services/city-transport/umluj); the resorts further north are served by Red Sea International Airport (RSI).",
      ar: "وللبلدة نفسها راجع [سيارة خاصة مع سائق في أملج](services/city-transport/umluj)، أما المنتجعات شمالها فيخدمها مطار البحر الأحمر الدولي.",
    },
  },
  {
    path: `${C}/yanbu`,
    section: -1,
    text: {
      en: "Heading north along the coast? See [Umluj private car with driver](services/city-transport/umluj).",
      ar: "متجه شمالًا على الساحل؟ راجع [سيارة خاصة مع سائق في أملج](services/city-transport/umluj).",
    },
  },
  {
    path: `${T}/alula`,
    section: -1,
    text: {
      en: "Many visitors continue to the coast afterwards: see [AlUla to Umluj and the Red Sea](services/intercity-transfers/alula-to-umluj).",
      ar: "ويكمل كثير من الزوار إلى الساحل بعد ذلك: راجع [من العلا إلى أملج والبحر الأحمر](services/intercity-transfers/alula-to-umluj).",
    },
  },
  {
    path: `${A}/alula-airport`,
    section: -1,
    text: {
      en: "For the road west to the coast, see [AlUla to Umluj and the Red Sea](services/intercity-transfers/alula-to-umluj).",
      ar: "وللطريق غربًا إلى الساحل راجع [من العلا إلى أملج والبحر الأحمر](services/intercity-transfers/alula-to-umluj).",
    },
  },
  {
    path: `${I}/yanbu-to-alula`,
    section: -1,
    text: {
      en: "Staying further north on the coast? [AlUla to Umluj](services/intercity-transfers/alula-to-umluj) covers that road.",
      ar: "إن كانت إقامتك أبعد شمالًا على الساحل فصفحة [من العلا إلى أملج](services/intercity-transfers/alula-to-umluj) تغطي ذلك الطريق.",
    },
  },
  {
    path: `${I}/umluj-to-aqaba`,
    section: -1,
    text: {
      en: "For trips around the town before you leave, see [Umluj private car with driver](services/city-transport/umluj).",
      ar: "وللتنقل في البلدة قبل المغادرة راجع [سيارة خاصة مع سائق في أملج](services/city-transport/umluj).",
    },
  },
  {
    path: `${I}/madinah-to-yanbu`,
    section: -1,
    text: {
      en: "Going on up the coast? See [Madinah to Umluj](services/intercity-transfers/madinah-to-umluj).",
      ar: "تكمل شمالًا على الساحل؟ راجع [من المدينة المنورة إلى أملج](services/intercity-transfers/madinah-to-umluj).",
    },
  },
  {
    path: `${I}/jeddah-to-yanbu`,
    section: -1,
    text: {
      en: "For Umluj and the Red Sea resorts beyond Yanbu, see [Jeddah to Umluj](services/intercity-transfers/jeddah-to-umluj).",
      ar: "ولأملج ومنتجعات البحر الأحمر بعد ينبع راجع [من جدة إلى أملج](services/intercity-transfers/jeddah-to-umluj).",
    },
  },
];

export function applyRedSea(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`red-sea-2026-12-16: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[a.section < 0 ? secs.length + a.section : a.section];
      if (!s) throw new Error(`red-sea-2026-12-16: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const target of NEW) if (a.text.en.includes(target) && !p.related.includes(target)) p.related.push(target);
  }
}
