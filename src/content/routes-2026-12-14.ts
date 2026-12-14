import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Two Eastern Province routes added 14 Dec 2026, both with Search Console demand and no page in either direction:
 *  - Dammam to Yanbu: "من الدمام إلى ينبع كم ساعة بالسياره" 8 impressions, position 28 (28 days to 11 Dec).
 *  - Dammam to Abha: "كم ساعه من الدمام الى ابها بالسياره" 3 impressions, position 36; "الرياض أبها" 8 impressions.
 *
 * Distances (public route planners, read 14 Dec 2026; we do not have a Google Maps reading for these):
 *  - Dammam to Yanbu: Rome2Rio 1,456 km; Air Miles Calculator 1,453 km and about 14 h. Consistent with our own pages:
 *    Dammam to Madinah 1,227 km (Google Maps, Dec 2026) + Madinah to Yanbu 246 km = 1,473 km. Published as "about 1,450 km,
 *    13 to 14 hours".
 *  - Dammam (Dhahran) to Abha: Rome2Rio 1,354 km and about 16 h; Air Miles Calculator 1,331 km and about 14 h 55.
 *    Published as "about 1,330 to 1,355 km, roughly 15 to 16 hours".
 * No prices, no capacities beyond the fleet pages.
 */
const U = "2026-12-14";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const DAMMAM_YANBU = `${I}/dammam-to-yanbu`;
export const DAMMAM_ABHA = `${I}/dammam-to-abha`;

const dammamToYanbu: ServicePage = {
  path: DAMMAM_YANBU,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${I}/dammam-to-madinah`, `${I}/madinah-to-yanbu`, `${I}/jeddah-to-yanbu`, `${C}/yanbu`, `${C}/dammam`, `${C}/jubail`, `${S}/airport-transfers/yanbu-airport`, GMC, SUBURBAN, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Dammam to Yanbu",
      title: "Dammam to Yanbu by Car: 1,450 km with a Driver",
      description: "Dammam to Yanbu is about 1,450 km by road, 13 to 14 hours of driving through Al Qassim and Madinah. Private car with a driver, door to door. Quote on WhatsApp.",
      h1: "Dammam to Yanbu by private car, coast to coast",
      eyebrow: "Intercity · Dammam → Yanbu",
      answer: "Dammam to Yanbu is about 1,450 km by road, roughly 13 to 14 hours of driving before stops (Rome2Rio and Air Miles Calculator, December 2026). The usual line crosses Al Qassim to Madinah and then runs down to the Red Sea at Yanbu, so it can include a stop at the Prophet's Mosque. A private car takes you from Dammam, Al Khobar, Dhahran or Jubail to your address in Yanbu, in one long day or with a night on the way. The quotation is per vehicle.",
      summary: "The road across the Kingdom from Dammam to Yanbu, about 1,450 km, by private car with a driver.",
      sections: [
        {
          h: "Who drives Dammam to Yanbu",
          p: [
            "Jubail and Yanbu are the two original industrial cities of the Royal Commission for Jubail and Yanbu, on opposite coasts, so staff and families move between them for postings, contracts and the start or end of a project. Others drive to visit relatives, to combine Yanbu with a visit to Madinah, or because they are moving house and have more luggage than a flight allows.",
            "Flights also link Dammam and Yanbu. The car makes sense when you travel as a family or a team, carry a lot, want to stop in Madinah, or need door-to-door service at both ends.",
          ],
        },
        {
          h: "The road: Al Qassim, Madinah, then the coast",
          p: [
            "From Dammam the road runs west through Al Qassim to Madinah, the same line as [Dammam to Madinah](services/intercity-transfers/dammam-to-madinah), about 1,227 km. From Madinah it continues about 246 km on Route 60 to Yanbu, as on [Madinah to Yanbu](services/intercity-transfers/madinah-to-yanbu). Together that is close to 1,450 to 1,470 km. The driver confirms the line on the day based on traffic and road works.",
          ],
        },
        {
          h: "One long day or a night on the way",
          p: [
            "13 to 14 hours of driving becomes 16 hours or more with prayers and meals. Many travellers stop for a night in Al Qassim or in Madinah, which also gives time to pray at the Prophet's Mosque, and finish the last two and a half hours to Yanbu the next morning. Say which you prefer; for a single long day the quotation states how the driver's rest is handled.",
          ],
        },
        {
          h: "Which vehicle",
          p: [
            "For a family move or a team with tools and suitcases, a [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver) carries the most luggage; a [Hyundai Staria](fleet/hyundai-staria-with-driver) keeps a larger group in one vehicle. The quotation confirms the vehicle available for your date.",
          ],
        },
        {
          h: "Arriving in Yanbu",
          p: [
            "Give the exact drop-off: Yanbu Al Bahr, the Royal Commission industrial city, a hotel on the corniche or [Yanbu airport](services/airport-transfers/yanbu-airport). For local trips after you arrive, see [Yanbu city transport](services/city-transport/yanbu); for the onward drive south, see [Jeddah to Yanbu](services/intercity-transfers/jeddah-to-yanbu), which covers both directions.",
          ],
        },
      ],
      table: {
        h: "Dammam to Yanbu: distance and time by road",
        head: ["Leg", "Road distance and time"],
        rows: [
          ["Dammam to Yanbu, whole trip", "About 1,450 km, 13 to 14 hours of driving before stops"],
          ["Dammam to Madinah (via Al Qassim)", "About 1,227 km, about 11 h 55 min"],
          ["Madinah to Yanbu (Route 60)", "About 246 km, about 2 h 36 min"],
          ["Sources", "Rome2Rio 1,456 km; Air Miles Calculator 1,453 km; legs from Google Maps, read Dec 2026"],
        ],
      },
      checklist: {
        h: "Include this in your Dammam to Yanbu enquiry",
        items: [
          "Pickup address in Dammam, Al Khobar, Dhahran or Jubail and the time you want to leave",
          "Drop-off in Yanbu: Yanbu Al Bahr, the industrial city, a hotel or the airport",
          "One long day, or a night in Al Qassim or Madinah",
          "Number of passengers and of suitcases, tool boxes or household boxes",
          "Whether you want a stop at the Prophet's Mosque",
          "Whether you also need the return trip",
        ],
      },
      faqs: [
        { q: "How far is Yanbu from Dammam by road?", a: "About 1,450 km, roughly 13 to 14 hours of driving before stops." },
        { q: "Can we stop in Madinah on the way?", a: "Yes. The road passes through Madinah, so a stop to pray at the Prophet's Mosque or a night there is easy to add. Ask for it in the enquiry." },
        { q: "Can you pick up from Jubail?", a: "Yes. Pickups from Jubail, Al Khobar, Dhahran or King Fahd International Airport are quoted the same way, per vehicle." },
        { q: "Do you drive Yanbu to Dammam as well?", a: "Yes. Send the direction and date you need; both directions are quoted per vehicle." },
        { q: "Is it better to fly?", a: "Flying is quicker for one or two people with little luggage. A car suits families, teams with equipment, house moves and anyone who wants to stop in Madinah." },
      ],
    },
    ar: {
      nav: "الدمام إلى ينبع",
      title: "من الدمام إلى ينبع كم ساعة؟ نحو 1450 كم بالسيارة",
      description: "المسافة من الدمام إلى ينبع نحو 1450 كم بالطريق، من 13 إلى 14 ساعة قيادة عبر القصيم والمدينة المنورة. سيارة خاصة مع سائق من الباب إلى الباب. عرض السعر على واتساب.",
      h1: "من الدمام إلى ينبع بسيارة خاصة، من الخليج إلى البحر الأحمر",
      eyebrow: "بين المدن · الدمام ← ينبع",
      answer: "المسافة من الدمام إلى ينبع نحو 1450 كم بالطريق، أي من 13 إلى 14 ساعة قيادة قبل التوقفات تقريبًا (روم تو ريو وإير مايلز كالكيوليتر، ديسمبر 2026). ويعبر الطريق المعتاد القصيم إلى المدينة المنورة ثم ينزل إلى ينبع على البحر الأحمر، فيمكن أن يشمل التوقف في المسجد النبوي. والسيارة الخاصة تنقلك من الدمام أو الخبر أو الظهران أو الجبيل إلى عنوانك في ينبع، في يوم طويل واحد أو مع مبيت في الطريق. ويكون عرض السعر للمركبة.",
      summary: "الطريق عبر المملكة من الدمام إلى ينبع، نحو 1450 كم، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "من يسافر من الدمام إلى ينبع",
          p: [
            "الجبيل وينبع هما المدينتان الصناعيتان الأصليتان للهيئة الملكية للجبيل وينبع على الساحلين، لذلك يتنقل بينهما الموظفون والعائلات للتعيينات والعقود وبداية المشاريع ونهايتها. ويسافر آخرون لزيارة الأقارب، أو للجمع بين ينبع وزيارة المدينة المنورة، أو لأنهم ينقلون سكنهم ومعهم أمتعة أكثر مما يسمح به الطيران.",
            "وتوجد رحلات طيران بين الدمام وينبع أيضًا. أما السيارة فتناسب العائلة أو فريق العمل، ومن معه أمتعة كثيرة، ومن يريد التوقف في المدينة، ومن يحتاج خدمة من الباب إلى الباب في الطرفين.",
          ],
        },
        {
          h: "الطريق: القصيم ثم المدينة ثم الساحل",
          p: [
            "يتجه الطريق من الدمام غربًا عبر القصيم إلى المدينة المنورة، وهو الطريق نفسه في صفحة [من الدمام إلى المدينة](services/intercity-transfers/dammam-to-madinah)، نحو 1227 كم. ثم يكمل من المدينة نحو 246 كم على طريق 60 إلى ينبع كما في صفحة [من المدينة إلى ينبع](services/intercity-transfers/madinah-to-yanbu). والمجموع قرابة 1450 إلى 1470 كم. ويؤكد السائق المسار في يومه بحسب الحركة وأعمال الطرق.",
          ],
        },
        {
          h: "يوم طويل واحد أم مبيت في الطريق",
          p: [
            "من 13 إلى 14 ساعة قيادة تصبح 16 ساعة أو أكثر مع الصلوات والوجبات. لذلك يبيت كثير من المسافرين ليلة في القصيم أو في المدينة المنورة، فيتسع الوقت للصلاة في المسجد النبوي، ثم يكملون الساعتين والنصف الأخيرتين إلى ينبع صباح اليوم التالي. اذكر ما تفضّله، وفي اليوم الطويل الواحد يوضح عرض السعر كيف تُرتَّب راحة السائق.",
          ],
        },
        {
          h: "أي مركبة",
          p: [
            "لنقل سكن عائلة أو فريق معه أدوات وحقائب، تحمل [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) أكبر قدر من الأمتعة، وتبقي [هيونداي ستاريا](fleet/hyundai-staria-with-driver) المجموعة الأكبر في مركبة واحدة. وتُؤكَّد المركبة المتاحة لتاريخك في عرض السعر.",
          ],
        },
        {
          h: "الوصول إلى ينبع",
          p: [
            "حدّد نقطة الوصول بدقة: ينبع البحر، أو مدينة ينبع الصناعية، أو فندقًا على الكورنيش، أو [مطار ينبع](services/airport-transfers/yanbu-airport). وللتنقل داخل المدينة بعد وصولك راجع [التنقل في ينبع](services/city-transport/yanbu)، وللطريق جنوبًا راجع [من جدة إلى ينبع](services/intercity-transfers/jeddah-to-yanbu) التي تغطي الاتجاهين.",
          ],
        },
      ],
      table: {
        h: "من الدمام إلى ينبع: المسافة والزمن بالطريق",
        head: ["المرحلة", "المسافة والزمن بالطريق"],
        rows: [
          ["من الدمام إلى ينبع، الرحلة كاملة", "نحو 1450 كم، من 13 إلى 14 ساعة قيادة قبل التوقفات"],
          ["من الدمام إلى المدينة (عبر القصيم)", "نحو 1227 كم، قرابة 11 ساعة و55 دقيقة"],
          ["من المدينة إلى ينبع (طريق 60)", "نحو 246 كم، قرابة ساعتين و36 دقيقة"],
          ["المصادر", "روم تو ريو 1456 كم، إير مايلز كالكيوليتر 1453 كم، والمراحل من خرائط جوجل، قراءة ديسمبر 2026"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب الدمام إلى ينبع",
        items: [
          "عنوان الاستلام في الدمام أو الخبر أو الظهران أو الجبيل ووقت المغادرة",
          "نقطة الوصول في ينبع: ينبع البحر أو المدينة الصناعية أو فندق أو المطار",
          "يوم طويل واحد أم مبيت في القصيم أو المدينة",
          "عدد الركاب والحقائب وصناديق الأدوات أو أغراض المنزل",
          "هل تريد التوقف في المسجد النبوي",
          "هل تحتاج رحلة العودة أيضًا",
        ],
      },
      faqs: [
        { q: "كم تبعد ينبع عن الدمام بالسيارة؟", a: "نحو 1450 كم، أي من 13 إلى 14 ساعة قيادة قبل التوقفات تقريبًا." },
        { q: "هل يمكننا التوقف في المدينة المنورة؟", a: "نعم. الطريق يمر بالمدينة، فمن السهل إضافة توقف للصلاة في المسجد النبوي أو مبيت فيها. اطلب ذلك في طلبك." },
        { q: "هل تستلمون من الجبيل؟", a: "نعم. الاستلام من الجبيل أو الخبر أو الظهران أو مطار الملك فهد الدولي يُسعَّر بالطريقة نفسها، للمركبة." },
        { q: "هل توصلون من ينبع إلى الدمام أيضًا؟", a: "نعم. أرسل الاتجاه والتاريخ، والاتجاهان يُسعَّران للمركبة." },
        { q: "هل الطيران أفضل؟", a: "الطيران أسرع لشخص أو شخصين بأمتعة قليلة. أما السيارة فتناسب العائلات وفرق العمل ونقل السكن ومن يريد التوقف في المدينة." },
      ],
    },
  },
};

const dammamToAbha: ServicePage = {
  path: DAMMAM_ABHA,
  parent: I,
  variant: "default",
  service: "intercity",
  related: [`${I}/riyadh-to-abha`, `${I}/abha-to-riyadh`, `${I}/riyadh-to-dammam`, `${I}/jeddah-to-abha`, `${C}/abha`, `${C}/khamis-mushait`, `${C}/dammam`, GMC, SUBURBAN, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Dammam to Abha",
      title: "Dammam to Abha by Car: 1,350 km with a Driver",
      description: "Dammam to Abha is about 1,330 to 1,355 km by road via Riyadh, roughly 15 to 16 hours of driving. Private car with a driver for the family trip to Asir. Quote on WhatsApp.",
      h1: "Dammam to Abha by private car: the Eastern Province to the Asir mountains",
      eyebrow: "Intercity · Dammam → Abha",
      answer: "Dammam to Abha is about 1,330 to 1,355 km by road, roughly 15 to 16 hours of driving before stops (Rome2Rio and Air Miles Calculator, December 2026). The road goes west to Riyadh and then south into the Asir highlands, so most families split it with a night in Riyadh or on the southern road. A private car takes you from Dammam, Al Khobar, Dhahran or Jubail to your hotel or home in Abha or Khamis Mushait. The quotation is per vehicle.",
      summary: "The long drive from Dammam to Abha, about 1,350 km via Riyadh, by private car with a driver.",
      sections: [
        {
          h: "Why families drive to Abha",
          p: [
            "Abha and the Asir highlands are where many Eastern Province families spend the summer, for the cooler mountain air, and others go to visit relatives in Abha and Khamis Mushait. A holiday in the mountains usually means a full car: suitcases for a week or more, food and things for the children. A private car with a driver lets everyone rest on a road that takes most of two days.",
          ],
        },
        {
          h: "The road: Riyadh, then south to Asir",
          p: [
            "The first part is [Riyadh to Dammam](services/intercity-transfers/riyadh-to-dammam) in reverse, about 410 km on Route 40. From Riyadh the road runs south to Abha, about 880 to 950 km depending on the line, as described on [Riyadh to Abha](services/intercity-transfers/riyadh-to-abha). The last stretch climbs into the mountains, where the driver slows down for bends, fog in the summer afternoons and traffic near the towns.",
          ],
        },
        {
          h: "Two days is the usual plan",
          p: [
            "15 to 16 hours of driving becomes close to 18 hours with prayers and meals, so most families leave in the morning, spend the night in Riyadh or further south, and reach Abha the next day in daylight, which matters on the mountain road. The same car and driver stay with you. If you want a single long day, say so and the quotation states how the driver's rest is handled.",
          ],
        },
        {
          h: "Which vehicle",
          p: [
            "For a family holiday the [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver) are the usual choice, with room for a week's luggage; a [Hyundai Staria](fleet/hyundai-staria-with-driver) keeps a larger family together. The quotation confirms the vehicle available for your date.",
          ],
        },
        {
          h: "In Asir, and the trip home",
          p: [
            "For day trips once you are there, see [Abha city transport](services/city-transport/abha) and [Khamis Mushait](services/city-transport/khamis-mushait). If you are coming back on a different day, send the return in the same enquiry: Abha to Dammam follows the same road in reverse. Travelling from the west coast instead? See [Jeddah to Abha](services/intercity-transfers/jeddah-to-abha).",
          ],
        },
      ],
      table: {
        h: "Dammam to Abha: distance and time by road",
        head: ["Leg", "Road distance and time"],
        rows: [
          ["Dammam to Abha, whole trip", "About 1,330 to 1,355 km, 15 to 16 hours of driving before stops"],
          ["Dammam to Riyadh (Route 40)", "About 410 km"],
          ["Riyadh to Abha", "About 880 to 950 km depending on the line"],
          ["Sources", "Rome2Rio (Dhahran to Abha) 1,354 km, about 16 h; Air Miles Calculator 1,331 km, about 14 h 55; read Dec 2026"],
        ],
      },
      checklist: {
        h: "Include this in your Dammam to Abha enquiry",
        items: [
          "Pickup address in Dammam, Al Khobar, Dhahran or Jubail",
          "Hotel, chalet or home in Abha, Khamis Mushait or elsewhere in Asir",
          "Two days with a night in Riyadh or on the way, or one long day",
          "Adults, children and anyone who needs extra help",
          "Suitcases and other luggage for the stay",
          "Return date, if you want the trip home quoted too",
        ],
      },
      faqs: [
        { q: "How far is Abha from Dammam by road?", a: "About 1,330 to 1,355 km via Riyadh, roughly 15 to 16 hours of driving before stops." },
        { q: "Can we stop overnight on the way?", a: "Yes, and most families do. Riyadh is the usual stop; the same car and driver continue with you the next day." },
        { q: "Do you go to Khamis Mushait as well?", a: "Yes. Khamis Mushait is next to Abha; give the exact address in the enquiry." },
        { q: "Can you drive us back from Abha to Dammam?", a: "Yes. Send the return date in the same enquiry and both trips are quoted together." },
      ],
    },
    ar: {
      nav: "الدمام إلى أبها",
      title: "من الدمام إلى أبها كم ساعة؟ نحو 1350 كم بالسيارة",
      description: "المسافة من الدمام إلى أبها نحو 1330 إلى 1355 كم بالطريق عبر الرياض، قرابة 15 إلى 16 ساعة قيادة. سيارة خاصة مع سائق لرحلة العائلة إلى عسير. عرض السعر على واتساب.",
      h1: "من الدمام إلى أبها بسيارة خاصة: من الشرقية إلى جبال عسير",
      eyebrow: "بين المدن · الدمام ← أبها",
      answer: "المسافة من الدمام إلى أبها نحو 1330 إلى 1355 كم بالطريق، أي قرابة 15 إلى 16 ساعة قيادة قبل التوقفات (روم تو ريو وإير مايلز كالكيوليتر، ديسمبر 2026). ويتجه الطريق غربًا إلى الرياض ثم جنوبًا إلى مرتفعات عسير، لذلك تقسمه أغلب العائلات بمبيت في الرياض أو على الطريق الجنوبي. والسيارة الخاصة تنقلكم من الدمام أو الخبر أو الظهران أو الجبيل إلى الفندق أو البيت في أبها أو خميس مشيط. ويكون عرض السعر للمركبة.",
      summary: "الطريق الطويل من الدمام إلى أبها، نحو 1350 كم عبر الرياض، بسيارة خاصة مع سائق.",
      sections: [
        {
          h: "لماذا تسافر العائلات إلى أبها بالسيارة",
          p: [
            "أبها ومرتفعات عسير وجهة كثير من عائلات المنطقة الشرقية في الصيف لاعتدال الجو في الجبال، ويسافر آخرون لزيارة الأقارب في أبها وخميس مشيط. وإجازة الجبل تعني غالبًا سيارة ممتلئة: حقائب لأسبوع أو أكثر وأغراض الأطفال. والسيارة الخاصة مع سائق تتيح للجميع الراحة في طريق يستغرق معظم يومين.",
          ],
        },
        {
          h: "الطريق: الرياض ثم جنوبًا إلى عسير",
          p: [
            "الجزء الأول هو [من الرياض إلى الدمام](services/intercity-transfers/riyadh-to-dammam) بالعكس، نحو 410 كم على طريق 40. ومن الرياض يتجه الطريق جنوبًا إلى أبها، نحو 880 إلى 950 كم بحسب المسار كما في صفحة [من الرياض إلى أبها](services/intercity-transfers/riyadh-to-abha). ويصعد الجزء الأخير إلى الجبال، حيث يخفف السائق السرعة في المنعطفات وضباب عصر الصيف والزحام قرب المدن.",
          ],
        },
        {
          h: "يومان هي الخطة المعتادة",
          p: [
            "من 15 إلى 16 ساعة قيادة تصبح قرابة 18 ساعة مع الصلوات والوجبات، لذلك تخرج أغلب العائلات صباحًا وتبيت في الرياض أو أبعد جنوبًا، وتصل أبها في اليوم التالي في النهار، وهذا مهم في طريق الجبل. والسيارة والسائق نفساهما معكم. وإن أردت يومًا طويلًا واحدًا فاذكر ذلك، ويوضح عرض السعر كيف تُرتَّب راحة السائق.",
          ],
        },
        {
          h: "أي مركبة",
          p: [
            "لإجازة العائلة تُختار عادة [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) لاتساعهما لأمتعة أسبوع، وتبقي [هيونداي ستاريا](fleet/hyundai-staria-with-driver) العائلة الأكبر معًا. وتُؤكَّد المركبة المتاحة لتاريخك في عرض السعر.",
          ],
        },
        {
          h: "في عسير، ورحلة العودة",
          p: [
            "للجولات اليومية بعد وصولكم راجع [التنقل في أبها](services/city-transport/abha) و[خميس مشيط](services/city-transport/khamis-mushait). وإن كانت عودتكم في يوم آخر فأرسلها في الطلب نفسه، فطريق أبها إلى الدمام هو الطريق نفسه بالعكس. وإن كنتم تسافرون من الساحل الغربي فراجع [من جدة إلى أبها](services/intercity-transfers/jeddah-to-abha).",
          ],
        },
      ],
      table: {
        h: "من الدمام إلى أبها: المسافة والزمن بالطريق",
        head: ["المرحلة", "المسافة والزمن بالطريق"],
        rows: [
          ["من الدمام إلى أبها، الرحلة كاملة", "نحو 1330 إلى 1355 كم، من 15 إلى 16 ساعة قيادة قبل التوقفات"],
          ["من الدمام إلى الرياض (طريق 40)", "نحو 410 كم"],
          ["من الرياض إلى أبها", "نحو 880 إلى 950 كم بحسب المسار"],
          ["المصادر", "روم تو ريو (من الظهران إلى أبها) 1354 كم وقرابة 16 ساعة، إير مايلز كالكيوليتر 1331 كم وقرابة 14 ساعة و55 دقيقة، قراءة ديسمبر 2026"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب الدمام إلى أبها",
        items: [
          "عنوان الاستلام في الدمام أو الخبر أو الظهران أو الجبيل",
          "الفندق أو الشاليه أو البيت في أبها أو خميس مشيط أو غيرهما في عسير",
          "يومان مع مبيت في الرياض أو في الطريق، أم يوم طويل واحد",
          "البالغون والأطفال ومن يحتاج مساعدة إضافية",
          "الحقائب والأمتعة الأخرى للإقامة",
          "تاريخ العودة إن أردت تسعير طريق الرجوع أيضًا",
        ],
      },
      faqs: [
        { q: "كم تبعد أبها عن الدمام بالسيارة؟", a: "نحو 1330 إلى 1355 كم عبر الرياض، أي قرابة 15 إلى 16 ساعة قيادة قبل التوقفات." },
        { q: "هل يمكننا المبيت في الطريق؟", a: "نعم، وهذا ما تفعله أغلب العائلات. والرياض هي المحطة المعتادة، وتكمل معكم السيارة والسائق نفساهما في اليوم التالي." },
        { q: "هل توصلون إلى خميس مشيط أيضًا؟", a: "نعم. خميس مشيط بجوار أبها، فاذكر العنوان الدقيق في طلبك." },
        { q: "هل توصلوننا من أبها إلى الدمام في العودة؟", a: "نعم. أرسل تاريخ العودة في الطلب نفسه ويُسعَّر الطريقان معًا." },
      ],
    },
  },
};

export const routes20261214: ServicePage[] = [dammamToYanbu, dammamToAbha];

/** Links from pages Google already crawls in each cluster, appended to the last paragraph of the given section. */
const links: { path: string; section: number; text: Record<Locale, string> }[] = [
  {
    path: `${I}/dammam-to-madinah`,
    section: 1,
    text: {
      en: "Going on to the coast? See [Dammam to Yanbu](services/intercity-transfers/dammam-to-yanbu).",
      ar: "وإن كنت تكمل إلى الساحل فراجع [من الدمام إلى ينبع](services/intercity-transfers/dammam-to-yanbu).",
    },
  },
  {
    path: `${I}/madinah-to-yanbu`,
    section: 1,
    text: {
      en: "From the Eastern Province, the whole road is on [Dammam to Yanbu](services/intercity-transfers/dammam-to-yanbu).",
      ar: "ومن المنطقة الشرقية تجد الطريق كاملًا في صفحة [من الدمام إلى ينبع](services/intercity-transfers/dammam-to-yanbu).",
    },
  },
  {
    path: `${C}/yanbu`,
    section: 0,
    text: {
      en: "Coming from the Eastern Province? See [Dammam to Yanbu by private car](services/intercity-transfers/dammam-to-yanbu).",
      ar: "قادم من المنطقة الشرقية؟ راجع [من الدمام إلى ينبع بسيارة خاصة](services/intercity-transfers/dammam-to-yanbu).",
    },
  },
  {
    path: `${I}/riyadh-to-abha`,
    section: 0,
    text: {
      en: "Starting from the Gulf coast? See [Dammam to Abha](services/intercity-transfers/dammam-to-abha).",
      ar: "وإن كانت رحلتك من الساحل الشرقي فراجع [من الدمام إلى أبها](services/intercity-transfers/dammam-to-abha).",
    },
  },
  {
    path: `${C}/abha`,
    section: 0,
    text: {
      en: "Families from the Eastern Province can book the whole road: [Dammam to Abha by private car](services/intercity-transfers/dammam-to-abha).",
      ar: "ويمكن لعائلات المنطقة الشرقية حجز الطريق كاملًا: [من الدمام إلى أبها بسيارة خاصة](services/intercity-transfers/dammam-to-abha).",
    },
  },
  {
    path: `${C}/dammam`,
    section: 1,
    text: {
      en: "Long drives across the Kingdom include [Dammam to Abha](services/intercity-transfers/dammam-to-abha) and [Dammam to Yanbu](services/intercity-transfers/dammam-to-yanbu).",
      ar: "ومن الرحلات الطويلة عبر المملكة [من الدمام إلى أبها](services/intercity-transfers/dammam-to-abha) و[من الدمام إلى ينبع](services/intercity-transfers/dammam-to-yanbu).",
    },
  },
];

export function applyRoutes20261214(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`routes-2026-12-14: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`routes-2026-12-14: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const target of [DAMMAM_YANBU, DAMMAM_ABHA]) {
      if (a.text.en.includes(target) && !p.related.includes(target)) p.related.push(target);
    }
  }
}
