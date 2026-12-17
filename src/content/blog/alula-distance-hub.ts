import type { BlogPost } from "./types";

const S = "services";
const I = `${S}/intercity-transfers`;
const D = "2026-12-10";

/**
 * Guide: how far AlUla is from the main Saudi cities (distance-intent hub).
 *
 * Evidence (Search Console, 3 months read 9-10 Dec 2026): about 30 query variants of "how far is AlUla from <city>" in
 * Arabic and English (Madinah, Hail, Yanbu, Jeddah, Riyadh, Tabuk), 700+ impressions, positions 4-12, almost no clicks.
 * The Madinah guide already owns the Madinah queries, so this guide covers the OTHER cities and links to it for Madinah.
 * Commercial intent stays on the route pages; this guide answers the distance question and sends the booking there.
 *
 * Every figure is copied from the matching route page on this site (Google Maps readings already published there);
 * nothing new is measured or invented here. Dammam has no time on its page (planned over two days), so none is stated.
 */
export const alulaDistanceHubPost: BlogPost = {
  slug: "how-far-is-alula-from-saudi-cities",
  published: D,
  updated: D,
  cluster: "private-transfers",
  related: ["madinah-to-alula-by-road-guide"],
  links: [
    `${I}/madinah-to-alula`,
    `${I}/hail-to-alula`,
    `${I}/yanbu-to-alula`,
    `${I}/tabuk-to-alula`,
    `${I}/jeddah-to-alula`,
    `${I}/riyadh-to-alula`,
    `${I}/alula-to-dammam`,
    `${S}/tourism-transport/alula`,
    `${S}/airport-transfers/alula-airport`,
    // 2026-12-14: the return trips (Arabic pages not crawled yet).
    `${I}/alula-to-madinah`,
    `${I}/alula-to-jeddah`,
    `${I}/alula-to-riyadh`,
  ],
  copy: {
    en: {
      nav: "How far is AlUla from Saudi cities",
      title: "How Far Is AlUla? Madinah 338 km, Hail 428 km",
      description: "AlUla by road: 338 km from Madinah, 428 from Hail, 359 from Yanbu, 298 from Tabuk, 665 from Jeddah and 1,041 from Riyadh, with driving times and the road.",
      h1: "How far is AlUla from Madinah, Hail, Yanbu, Tabuk, Jeddah and Riyadh?",
      answer: "By road, AlUla is about 298 km from Tabuk (3 h 29 min), 338 km from Madinah (3 h 40 min), 359 km from Yanbu (4 h 39 min), 428 km from Hail (5 h 11 min), 665 km from Jeddah (7 h 30 min) and 1,041 km from Riyadh (11 h 14 min), before stops. These are driving times in usual traffic; the exact time depends on the road, the start point in each city and your stops.",
      summary: "Road distances and driving times to AlUla from six Saudi cities, with the main road and a link to each route.",
      sections: [
        {
          h: "Which city is closest to AlUla by road?",
          p: [
            "Tabuk is the closest of the six at about 298 km, then Madinah (338 km) and Yanbu (359 km). Hail is the usual stop on the way from Riyadh, and Jeddah is far enough that most travellers either break the trip in Madinah or fly. AlUla also has its own airport, so for a long distance a flight can replace the drive; see [AlUla airport transfers](services/airport-transfers/alula-airport).",
          ],
        },
        {
          h: "From the north and the coast: Tabuk, Yanbu and Hail",
          p: [
            "From Tabuk the road is Route 375, about 298 km. From Yanbu it is Route 328, about 359 km, from the Red Sea coast into the desert. From Hail it is Route 70, about 428 km, which is also the second day of a Riyadh to AlUla drive. Each has its own page: [Tabuk to AlUla](services/intercity-transfers/tabuk-to-alula), [Yanbu to AlUla](services/intercity-transfers/yanbu-to-alula) and [Hail to AlUla](services/intercity-transfers/hail-to-alula).",
          ],
        },
        {
          h: "From the Holy Cities and the capital: Madinah, Jeddah and Riyadh",
          p: [
            "Madinah is the shortest of the three at 338 km, and the road, the best time to leave and the rest stops are covered in the [Madinah to AlUla guide](blog/madinah-to-alula-by-road-guide). From Jeddah it is about 665 km, normally planned with a night in Madinah or a long single day: see [Jeddah to AlUla](services/intercity-transfers/jeddah-to-alula). From Riyadh it is about 1,041 km, usually split with a night in Hail: see [Riyadh to AlUla](services/intercity-transfers/riyadh-to-alula). From Dammam or Al Khobar the road is longer still, about 1,430 km planned over two days: [AlUla to Dammam](services/intercity-transfers/alula-to-dammam).",
          ],
        },
        {
          h: "What to remember when you plan the drive",
          p: [
            "Distances are measured to AlUla town. The resorts, Elephant Rock and the Hegra site are spread out on desert roads, so give your exact hotel or resort when you ask for a car. Hegra and some other sites are visited through the official operator with ticketed or guided access; book those yourself. Times on other pages can differ by a few minutes because each page states its own start and end point; the figures here match the route pages. A private car with a driver can take you from your starting city to your AlUla address and wait for a return, and the quotation, not this guide, confirms the vehicle and the plan. See also [AlUla private transportation](services/tourism-transport/alula).",
          ],
        },
      ],
      table: {
        h: "AlUla distances by road",
        head: ["From", "Road distance", "Driving time before stops"],
        rows: [
          ["Tabuk", "About 298 km", "About 3 h 29 min"],
          ["Madinah", "About 338 km", "About 3 h 40 min"],
          ["Yanbu", "About 359 km", "About 4 h 39 min"],
          ["Hail", "About 428 km", "About 5 h 11 min"],
          ["Jeddah", "About 665 km", "About 7 h 30 min"],
          ["Riyadh", "About 1,041 km", "About 11 h 14 min"],
          ["Dammam", "About 1,430 km", "Planned over two days"],
          ["Source", "The figures on each route page (Google Maps, usual traffic, no stops)", ""],
        ],
      },
      faqs: [
        { q: "How far is Al Ula from Medina (Madinah)?", a: "About 338 km, around 3 hours 40 minutes before stops. The road, rest stops and the best time to leave are in the Madinah to AlUla guide." },
        { q: "How far is AlUla from Hail?", a: "About 428 km by road on Route 70, around 5 hours 11 minutes of driving before stops. It is the usual second day of a drive from Riyadh to AlUla." },
        { q: "How far is AlUla from Yanbu?", a: "About 359 km on Route 328, around 4 hours 39 minutes before stops, from the Red Sea coast into the desert." },
        { q: "How far is AlUla from Riyadh?", a: "About 1,041 km, around 11 hours 14 minutes of driving before stops. Most people split it with a night in Hail." },
        { q: "How many hours is it from Jeddah to AlUla by car?", a: "About 665 km and 7 hours 30 minutes before stops. Many travellers break it in Madinah." },
        { q: "How far is AlUla from Tabuk?", a: "About 298 km on Route 375, around 3 hours 29 minutes before stops. It is the closest of these six cities." },
        { q: "Is there a private car with a driver to AlUla from these cities?", a: "Yes. Send your starting point, your AlUla hotel or resort, the date, passengers and bags on the route page and the quotation confirms the car and the plan." },
      ],
    },
    ar: {
      nav: "كم تبعد العلا عن المدن السعودية",
      title: "كم تبعد العلا؟ عن المدينة 338 كم وعن حائل 428 كم",
      description: "المسافة إلى العلا بالطريق: 338 كم من المدينة و428 من حائل و359 من ينبع و298 من تبوك و665 من جدة و1041 من الرياض، مع أوقات القيادة والطريق.",
      h1: "كم تبعد العلا عن المدينة وحائل وينبع وتبوك وجدة والرياض؟",
      answer: "تبعد العلا بالطريق نحو 298 كم عن تبوك (3 ساعات و29 دقيقة)، ونحو 338 كم عن المدينة المنورة (3 ساعات و40 دقيقة)، ونحو 359 كم عن ينبع (4 ساعات و39 دقيقة)، ونحو 428 كم عن حائل (5 ساعات و11 دقيقة)، ونحو 665 كم عن جدة (7 ساعات و30 دقيقة)، ونحو 1041 كم عن الرياض (11 ساعة و14 دقيقة)، قبل التوقفات. وهذه أوقات قيادة في حركة سير معتادة، ويختلف الوقت الفعلي بحسب الطريق ونقطة الانطلاق في كل مدينة وتوقفاتك.",
      summary: "مسافات الطريق وأوقات القيادة إلى العلا من ست مدن سعودية، مع الطريق الرئيسي ورابط لكل مسار.",
      sections: [
        {
          h: "أي مدينة أقرب إلى العلا بالطريق؟",
          p: [
            "تبوك هي الأقرب من بين المدن الست بنحو 298 كم، ثم المدينة المنورة (338 كم) وينبع (359 كم). وحائل هي محطة التوقف المعتادة في الطريق من الرياض، أما جدة فبعيدة بما يكفي ليقطع أكثر المسافرين الرحلة بتوقف في المدينة أو يسافروا بالطائرة. وللعلا مطارها الخاص، فقد تغني الرحلة الجوية عن القيادة في المسافات الطويلة؛ راجع [التوصيل من مطار العلا وإليه](services/airport-transfers/alula-airport).",
          ],
        },
        {
          h: "من الشمال والساحل: تبوك وينبع وحائل",
          p: [
            "من تبوك الطريق هو طريق 375 بنحو 298 كم. ومن ينبع هو طريق 328 بنحو 359 كم، من ساحل البحر الأحمر إلى الصحراء. ومن حائل هو طريق 70 بنحو 428 كم، وهو أيضًا اليوم الثاني من رحلة الرياض إلى العلا. ولكل منها صفحته: [من تبوك إلى العلا](services/intercity-transfers/tabuk-to-alula) و[من ينبع إلى العلا](services/intercity-transfers/yanbu-to-alula) و[من حائل إلى العلا](services/intercity-transfers/hail-to-alula).",
          ],
        },
        {
          h: "من المدينتين المقدستين والعاصمة: المدينة وجدة والرياض",
          p: [
            "المدينة المنورة هي الأقرب من الثلاث بنحو 338 كم، وتجد الطريق وأفضل وقت للانطلاق ومحطات الراحة في [دليل الطريق من المدينة إلى العلا](blog/madinah-to-alula-by-road-guide). ومن جدة نحو 665 كم، وتُخطَّط عادة بليلة في المدينة أو بيوم طويل واحد: راجع [من جدة إلى العلا](services/intercity-transfers/jeddah-to-alula). ومن الرياض نحو 1041 كم، وتُقسَّم عادة بليلة في حائل: راجع [من الرياض إلى العلا](services/intercity-transfers/riyadh-to-alula). ومن الدمام أو الخبر الطريق أطول، نحو 1430 كم تُخطَّط على يومين: [من العلا إلى الدمام](services/intercity-transfers/alula-to-dammam).",
          ],
        },
        {
          h: "ما الذي تتذكره عند تخطيط الرحلة",
          p: [
            "المسافات محسوبة إلى بلدة العلا. أما المنتجعات وجبل الفيل وموقع الحِجر فتتفرق على طرق صحراوية، فاذكر اسم فندقك أو منتجعك بدقة عند طلب السيارة. ويُزار الحِجر وبعض المواقع الأخرى عبر الجهة المشغلة الرسمية بتذاكر أو جولات مرافقة، فاحجزها بنفسك. وقد تختلف الأوقات في صفحات أخرى بدقائق قليلة لأن كل صفحة تذكر نقطة انطلاقها ووصولها، وأرقام هذا الدليل مطابقة لصفحات المسارات. ويمكن لسيارة خاصة مع سائق أن تنقلك من مدينة انطلاقك إلى عنوانك في العلا وتنتظرك للعودة، ويؤكد عرض السعر لا هذا الدليل السيارة والخطة. وراجع أيضًا [التنقل الخاص في العلا](services/tourism-transport/alula).",
          ],
        },
      ],
      table: {
        h: "مسافات العلا بالطريق",
        head: ["من", "مسافة الطريق", "وقت القيادة قبل التوقفات"],
        rows: [
          ["تبوك", "نحو 298 كم", "قرابة 3 س 29 د"],
          ["المدينة المنورة", "نحو 338 كم", "قرابة 3 س 40 د"],
          ["ينبع", "نحو 359 كم", "قرابة 4 س 39 د"],
          ["حائل", "نحو 428 كم", "قرابة 5 س 11 د"],
          ["جدة", "نحو 665 كم", "قرابة 7 س 30 د"],
          ["الرياض", "نحو 1041 كم", "قرابة 11 س 14 د"],
          ["الدمام", "نحو 1430 كم", "تُخطَّط على يومين"],
          ["المصدر", "الأرقام المنشورة في صفحة كل مسار (خرائط جوجل، حركة معتادة، دون توقف)", ""],
        ],
      },
      faqs: [
        { q: "كم تبعد العلا عن المدينة المنورة؟", a: "نحو 338 كم وقرابة 3 ساعات و40 دقيقة قبل التوقفات. والطريق ومحطات الراحة وأفضل وقت للانطلاق في دليل الطريق من المدينة إلى العلا." },
        { q: "كم تبعد العلا عن حائل (حايل)؟", a: "نحو 428 كم بالطريق عبر طريق 70، وقرابة 5 ساعات و11 دقيقة قيادة قبل التوقفات. وهي اليوم الثاني المعتاد من رحلة الرياض إلى العلا." },
        { q: "كم تبعد العلا عن ينبع؟", a: "نحو 359 كم عبر طريق 328، وقرابة 4 ساعات و39 دقيقة قبل التوقفات، من ساحل البحر الأحمر إلى الصحراء." },
        { q: "كم تبعد العلا عن الرياض؟", a: "نحو 1041 كم، وقرابة 11 ساعة و14 دقيقة قيادة قبل التوقفات. ويقسّمها أكثر الناس بليلة في حائل." },
        { q: "كم ساعة من جدة إلى العلا بالسيارة؟", a: "نحو 665 كم وقرابة 7 ساعات و30 دقيقة قبل التوقفات. ويقطعها كثير من المسافرين بتوقف في المدينة المنورة." },
        { q: "كم تبعد العلا عن تبوك؟", a: "نحو 298 كم عبر طريق 375، وقرابة 3 ساعات و29 دقيقة قبل التوقفات، وهي الأقرب بين هذه المدن الست." },
        { q: "هل توجد سيارة خاصة مع سائق إلى العلا من هذه المدن؟", a: "نعم. أرسل نقطة انطلاقك وفندقك أو منتجعك في العلا والتاريخ والركاب والحقائب في صفحة المسار، ويؤكد عرض السعر السيارة والخطة." },
      ],
    },
  },
};
