import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * VIP and wedding categories, 17 Dec 2026 (owner request: "work on the VIP transportation and on the wedding
 * transportation. Please make categories services... add more pages... add more services that people are looking").
 *
 * Demand evidence (Google autocomplete, gl=sa, read 17 Dec 2026):
 *  - "car with driver riyadh" -> "luxury car with driver riyadh", "private car with driver in riyadh", "car with driver riyadh price"
 *  - "chauffeur service riyadh" -> "chauffeur service riyadh airport", "limousine service riyadh"; "vip transport riyadh"
 *  - "limousine service jeddah" -> "limousine service jeddah airport to makkah", "limo service jeddah airport", "chauffeur service jeddah"
 *  - "vip umrah transport" is a suggestion of its own
 *  - "سائق خاص بالشهر" -> بالرياض، الدمام، في جدة، مع سيارة، مكة، الخبر، خميس مشيط، أبها: a monthly car with driver is
 *    searched city by city. It is recurring revenue, so it gets its own page.
 *  - Wedding searches in Saudi are thin ("سيارة زفاف" suggestions are mostly Egyptian cities; "wedding car riyadh" only
 *    suggests "vintage car riyadh"). The wedding pages therefore aim at the planner who already knows what they need:
 *    a bridal car, a guest shuttle, or family flying in.
 * Competitors read 17 Dec 2026: bus1.com wedding page (guest shuttles hotel to venue, couple's car, decoration on request,
 * buses from 11 to 66 seats); oneclickdrive.com GMC Yukon XL with driver in Riyadh (price on request, 5 to 10 hour
 * minimum, airport meet and greet included); taxiserviceksa.com private driver (hour, day, week, month; same driver for
 * weekly and monthly; monthly invoicing for companies); KKIA "Hayakum" chauffeur (fixed per-class airport fares).
 * Nothing here claims a price, a fleet size, decoration stock, a licence or a partnership. Vehicles are "or similar".
 */

const U = "2026-12-17";
const S = "services";
const L = "luxury-transportation";
const E = `${S}/event-transportation`;
const W = `${E}/wedding-transport`;
const CH = `${S}/chauffeur-services`;
const UM = `${S}/umrah-transport`;
const A = `${S}/airport-transfers`;
const I = `${S}/intercity-transfers`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";
const SEDAN = "fleet/sedan-with-driver";

export const VIP_RIYADH = `${L}/riyadh`;
export const VIP_JEDDAH = `${L}/jeddah`;
export const VIP_UMRAH = `${L}/vip-umrah-transport`;
export const MONTHLY = `${CH}/monthly-car-with-driver`;
export const BRIDAL = `${W}/bridal-car`;
export const SHUTTLE = `${W}/wedding-guest-shuttle`;
export const ABROAD = `${W}/guests-from-abroad`;
const NEW = [VIP_RIYADH, VIP_JEDDAH, VIP_UMRAH, MONTHLY, BRIDAL, SHUTTLE, ABROAD];

const vipRiyadh: ServicePage = {
  path: VIP_RIYADH,
  parent: L,
  variant: "luxury",
  service: "vip",
  related: [`${A}/riyadh-airport`, `${S}/city-transport/riyadh`, `${L}/vip-delegation-transport`, `${A}/vip-airport-transfer`, `${I}/riyadh-to-dammam`, `${I}/riyadh-to-manama`, MONTHLY, GMC, SUBURBAN],
  updated: U,
  copy: {
    en: {
      nav: "VIP car in Riyadh",
      title: "VIP Car with Driver in Riyadh",
      description: "VIP and luxury car with driver in Riyadh: King Khalid Airport arrivals, KAFD and Diplomatic Quarter meetings, events and full days in a GMC Yukon or similar.",
      h1: "VIP car with driver in Riyadh",
      eyebrow: "VIP & Luxury · Riyadh",
      answer: "A VIP car with driver in Riyadh is a private, pre-booked SUV or executive sedan with a professional driver for one guest or one party only. RideSaudi arranges it for airport arrivals at King Khalid International, meetings in KAFD, Olaya or the Diplomatic Quarter, evening events and full days, usually in a GMC Yukon, Chevrolet Suburban or similar. Every booking is quoted first and confirmed in writing.",
      summary: "Private SUV or executive sedan with a driver for VIP guests in Riyadh, by the trip, hour or day.",
      sections: [
        {
          h: "Who books a VIP car in Riyadh",
          p: ["Most requests come from a few kinds of client. Tell us which one you are and we plan around it:"],
          list: [
            "Companies hosting a visiting executive, a board member or a client for meetings across the city",
            "Embassies, consultancies and project teams with guests staying near the Diplomatic Quarter",
            "Families who want one SUV and one driver for a day of visits, shopping and dinner",
            "Event organisers who need cars for speakers or VIP guests during a conference or a Riyadh Season night",
            "Travellers who land at King Khalid International late at night and want a named driver waiting",
          ],
        },
        {
          h: "What a VIP booking includes",
          p: [
            "The vehicle is for your party only: we never add other passengers. The driver is told the guest's schedule, the pickup points and the name to use, and waits between stops when you book by the hour or the day. You get the driver's name and number before the first pickup.",
            "Riyadh is large and spread out, and a meeting in KAFD followed by lunch in Diriyah can take most of an afternoon in traffic. For more than two stops in a day, booking by the hour usually works better than separate trips.",
          ],
        },
        {
          h: "Vehicles requested most in Riyadh",
          p: ["Most VIP guests ask for a full-size SUV: a [GMC Yukon](fleet/gmc-yukon-with-driver) or a [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) or similar, for the rear-seat space and the luggage room. An executive sedan suits one guest with a briefcase. Name the model you prefer; the exact vehicle is confirmed in your quotation, never assumed."],
        },
        {
          h: "Beyond Riyadh",
          p: ["The same car can continue to other cities: Riyadh to Dammam and Al Khobar for a site visit, or across the border to Bahrain, Qatar or the UAE with the same driver. Tell us the full plan when you enquire, because a cross-border trip needs the passengers' documents checked in advance."],
        },
      ],
      table: {
        h: "Common VIP bookings in Riyadh",
        head: ["Booking", "Usual vehicle", "How it is booked"],
        rows: [
          ["King Khalid Airport arrival", "GMC Yukon or similar", "One trip, flight number shared"],
          ["Day of meetings (KAFD, Olaya, DQ)", "Executive sedan or SUV", "By the hour or full day"],
          ["Evening event or dinner", "SUV with driver waiting", "By the hour"],
          ["Riyadh to Dammam or Al Khobar", "SUV", "One-way or return trip"],
          ["Riyadh to Bahrain, Doha or Dubai", "SUV", "Cross-border trip"],
        ],
      },
      checklist: {
        h: "Send these details for a fast quote",
        items: ["Date and first pickup time", "Pickup point (airport, hotel or address)", "Each stop, in order", "Number of passengers and bags", "Vehicle you prefer", "Whether you need the driver for hours or a single trip"],
      },
      faqs: [
        { q: "Can I book a VIP car with driver in Riyadh for a full day?", a: "Yes. Tell us the start time, the stops you know and when the day should end. The driver stays with you between stops, and extra time is agreed before it is used." },
        { q: "Which vehicle do VIP guests in Riyadh usually ask for?", a: "Most ask for a full-size SUV such as a GMC Yukon or Chevrolet Suburban or similar. One guest without much luggage often prefers an executive sedan. The vehicle for your date is confirmed in the quotation." },
        { q: "Is the VIP car shared with other passengers?", a: "No. The car and driver are booked for your party only. RideSaudi does not sell shared seats." },
        { q: "Can the driver meet my guest inside King Khalid International Airport?", a: "The driver can wait at arrivals with a name board. Share the flight number and the name to show, and the driver tracks the landing time." },
        { q: "Can a Riyadh VIP booking continue to Bahrain or Doha?", a: "Yes, as a cross-border trip with the same car and driver. Passport and visa details are needed before it is confirmed." },
      ],
    },
    ar: {
      nav: "سيارة كبار الشخصيات في الرياض",
      title: "سيارة كبار الشخصيات مع سائق في الرياض",
      description: "سيارة فاخرة مع سائق لكبار الشخصيات في الرياض: استقبال مطار الملك خالد، اجتماعات المركز المالي والحي الدبلوماسي، الفعاليات واليوم الكامل بسيارة جمس يوكن أو ما يماثلها.",
      h1: "سيارة كبار الشخصيات مع سائق في الرياض",
      eyebrow: "النقل الفاخر · الرياض",
      answer: "سيارة كبار الشخصيات مع سائق في الرياض هي سيارة دفع رباعي أو سيدان تنفيذية محجوزة مسبقًا مع سائق محترف لضيف واحد أو مجموعة واحدة فقط. ترتّب RideSaudi هذه الخدمة لاستقبال مطار الملك خالد الدولي، واجتماعات المركز المالي والعليا والحي الدبلوماسي، والمناسبات المسائية والأيام الكاملة، غالبًا بسيارة جمس يوكن أو شيفروليه سوبربان أو ما يماثلهما. كل حجز يُسعَّر أولًا ويُؤكَّد كتابيًا.",
      summary: "سيارة دفع رباعي أو سيدان تنفيذية مع سائق لكبار الضيوف في الرياض، بالرحلة أو الساعة أو اليوم.",
      sections: [
        {
          h: "من يحجز سيارة كبار الشخصيات في الرياض",
          p: ["تأتي أغلب الطلبات من فئات قليلة. أخبرنا بفئتك لنخطط على أساسها:"],
          list: [
            "شركات تستضيف مسؤولًا زائرًا أو عضو مجلس إدارة أو عميلًا لاجتماعات في أنحاء المدينة",
            "سفارات وشركات استشارية وفرق مشاريع لديها ضيوف يقيمون قرب الحي الدبلوماسي",
            "عائلات تريد سيارة واحدة وسائقًا واحدًا ليوم من الزيارات والتسوق والعشاء",
            "منظمو فعاليات يحتاجون سيارات للمتحدثين أو الضيوف المهمين خلال مؤتمر أو ليلة من موسم الرياض",
            "مسافرون يصلون إلى مطار الملك خالد الدولي في وقت متأخر ويريدون سائقًا معروف الاسم بانتظارهم",
          ],
        },
        {
          h: "ماذا يشمل حجز كبار الشخصيات",
          p: [
            "السيارة لمجموعتك وحدها ولا نضيف ركابًا آخرين. يعرف السائق جدول الضيف ونقاط الاستلام والاسم المطلوب، وينتظر بين المحطات عند الحجز بالساعة أو باليوم. تصلك بيانات السائق ورقمه قبل أول استلام.",
            "الرياض مدينة واسعة، واجتماع في المركز المالي يليه غداء في الدرعية قد يستهلك معظم فترة الظهيرة بسبب الزحام. إذا كان لديك أكثر من محطتين في اليوم فالحجز بالساعة أنسب غالبًا من رحلات منفصلة.",
          ],
        },
        {
          h: "السيارات الأكثر طلبًا في الرياض",
          p: ["يطلب أغلب كبار الضيوف سيارة دفع رباعي كبيرة مثل [جمس يوكن](fleet/gmc-yukon-with-driver) أو [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أو ما يماثلهما، لاتساع المقاعد الخلفية ومساحة الأمتعة. وتناسب السيدان التنفيذية ضيفًا واحدًا بحقيبة عمل. اذكر الطراز الذي تفضله، وتُؤكَّد السيارة الفعلية في عرض السعر ولا تُفترض مسبقًا."],
        },
        {
          h: "ما بعد الرياض",
          p: ["يمكن أن تكمل السيارة نفسها إلى مدن أخرى: من الرياض إلى الدمام والخبر لزيارة موقع، أو عبر الحدود إلى البحرين أو قطر أو الإمارات مع السائق نفسه. أخبرنا بالخطة كاملة عند الطلب، لأن الرحلة عبر الحدود تتطلب مراجعة وثائق الركاب مسبقًا."],
        },
      ],
      table: {
        h: "حجوزات كبار الشخصيات الشائعة في الرياض",
        head: ["الحجز", "السيارة المعتادة", "طريقة الحجز"],
        rows: [
          ["الوصول إلى مطار الملك خالد", "جمس يوكن أو ما يماثلها", "رحلة واحدة مع رقم الرحلة"],
          ["يوم اجتماعات (المركز المالي، العليا، الحي الدبلوماسي)", "سيدان تنفيذية أو دفع رباعي", "بالساعة أو اليوم الكامل"],
          ["مناسبة مسائية أو عشاء", "دفع رباعي مع سائق ينتظر", "بالساعة"],
          ["من الرياض إلى الدمام أو الخبر", "دفع رباعي", "ذهاب فقط أو ذهاب وعودة"],
          ["من الرياض إلى البحرين أو الدوحة أو دبي", "دفع رباعي", "رحلة عبر الحدود"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لعرض سعر سريع",
        items: ["التاريخ ووقت أول استلام", "نقطة الاستلام (المطار أو الفندق أو العنوان)", "المحطات بالترتيب", "عدد الركاب والحقائب", "السيارة التي تفضلها", "هل تحتاج السائق لعدة ساعات أم لرحلة واحدة"],
      },
      faqs: [
        { q: "هل يمكن حجز سيارة كبار الشخصيات مع سائق في الرياض ليوم كامل؟", a: "نعم. أخبرنا بوقت البداية والمحطات المعروفة ووقت انتهاء اليوم. يبقى السائق معك بين المحطات، ويُتفق على أي وقت إضافي قبل استخدامه." },
        { q: "ما السيارة التي يطلبها كبار الضيوف في الرياض عادة؟", a: "يطلب أغلبهم سيارة دفع رباعي كبيرة مثل جمس يوكن أو شيفروليه سوبربان أو ما يماثلهما، ويفضّل الضيف الواحد بأمتعة قليلة سيدان تنفيذية. وتُؤكَّد السيارة المتاحة لموعدك في عرض السعر." },
        { q: "هل يشارك ركاب آخرون سيارة كبار الشخصيات؟", a: "لا. السيارة والسائق محجوزان لمجموعتك وحدها، ولا تبيع RideSaudi مقاعد مشتركة." },
        { q: "هل يستقبل السائق ضيفي داخل مطار الملك خالد الدولي؟", a: "ينتظر السائق في صالة الوصول بلوحة تحمل الاسم. أرسل رقم الرحلة والاسم المطلوب، ويتابع السائق وقت الهبوط." },
        { q: "هل يمكن أن يكمل حجز كبار الشخصيات من الرياض إلى البحرين أو الدوحة؟", a: "نعم، كرحلة عبر الحدود بالسيارة والسائق نفسيهما. نحتاج بيانات الجوازات والتأشيرات قبل التأكيد." },
      ],
    },
  },
};

const vipJeddah: ServicePage = {
  path: VIP_JEDDAH,
  parent: L,
  variant: "luxury",
  service: "vip",
  related: [`${A}/jeddah-airport`, `${S}/city-transport/jeddah`, `${UM}/jeddah-airport-to-makkah`, `${E}/jeddah`, `${A}/vip-airport-transfer`, VIP_UMRAH, W, GMC, SEDAN],
  updated: U,
  copy: {
    en: {
      nav: "VIP chauffeur in Jeddah",
      title: "VIP Chauffeur Service in Jeddah",
      description: "VIP chauffeur in Jeddah: King Abdulaziz Airport pickups, Corniche and Al Balad, weddings and events, and private transfers on to Makkah in a GMC Yukon or similar.",
      h1: "VIP chauffeur service in Jeddah",
      eyebrow: "VIP & Luxury · Jeddah",
      answer: "A VIP chauffeur in Jeddah is a private car with a professional driver, booked in advance for one guest or one family only. RideSaudi arranges it for arrivals at King Abdulaziz International Airport, business and family days along the Corniche and in Al Balad, wedding and event nights, and onward trips to Makkah, Madinah or Taif, usually in a GMC Yukon or similar. Every booking is quoted first.",
      summary: "Private chauffeur for VIP guests in Jeddah: airport, city, weddings and onward trips to Makkah.",
      sections: [
        {
          h: "Why Jeddah VIP bookings are different",
          p: ["Jeddah is the gateway for Umrah and for the Red Sea coast, so a VIP day here often mixes business, family and a trip to Makkah. Many guests land at King Abdulaziz International, rest at a hotel on the Corniche, then travel to Makkah the next morning. One booking with one driver can cover all of it."],
        },
        {
          h: "What we arrange in Jeddah",
          p: ["Tell us which of these your plan includes:"],
          list: [
            "Airport arrivals with a name board and help with luggage",
            "A driver by the hour for meetings, shopping and dinner along the Corniche",
            "Evening transport to a wedding hall or an event, with the driver waiting for the return",
            "A private transfer from Jeddah to Makkah, with a stop at a Miqat if you are entering Ihram",
            "A day trip to Taif or a longer trip to Madinah in the same car",
          ],
        },
        {
          h: "Vehicles and privacy",
          p: ["Families usually ask for a [GMC Yukon](fleet/gmc-yukon-with-driver) or similar for space and privacy; a business guest travelling alone often prefers an executive [sedan](fleet/sedan-with-driver). The car is never shared with other passengers. If the guest's identity should stay private, give us a reference name for the name board."],
        },
        {
          h: "Booking ahead in busy seasons",
          p: ["Ramadan, the summer holidays and the big Jeddah events fill premium vehicles early. Send your dates as soon as you know them; a quotation holds nothing until you confirm it, so there is no cost in asking early."],
        },
      ],
      table: {
        h: "Typical VIP plans in Jeddah",
        head: ["Plan", "Usual vehicle", "Booked as"],
        rows: [
          ["Airport to Corniche hotel", "GMC Yukon or similar", "One trip"],
          ["Business day in the city", "Executive sedan", "By the hour"],
          ["Wedding or event night", "SUV, driver waits", "By the hour"],
          ["Jeddah to Makkah with a Miqat stop", "SUV", "One-way trip"],
          ["Jeddah, Makkah and Madinah", "SUV or family van", "Multi-day booking"],
        ],
      },
      checklist: {
        h: "Send these details for a fast quote",
        items: ["Flight number or first pickup time", "Hotel or address in Jeddah", "Each stop and any trip to Makkah or Madinah", "Number of passengers and bags", "Vehicle you prefer", "Name to show on the board"],
      },
      faqs: [
        { q: "Can I book a VIP chauffeur at Jeddah airport for my family?", a: "Yes. Share the flight number and the number of passengers and bags. The driver waits at arrivals with a name board and helps with the luggage." },
        { q: "Can my Jeddah chauffeur take us to Makkah the next day?", a: "Yes. Book it as part of the same plan and tell us if you will stop at a Miqat to enter Ihram, so the time is built in." },
        { q: "Can the driver wait during a wedding in Jeddah?", a: "Yes, when you book by the hour. Tell us the hall, the start time and the expected end, and the return is planned before the night." },
        { q: "Is a VIP chauffeur in Jeddah the same as a taxi?", a: "No. A taxi takes the next fare. A VIP chauffeur is pre-booked for your party only, with a named driver, a planned schedule and a quoted price." },
        { q: "Which vehicle suits a family of six in Jeddah?", a: "A GMC Yukon or similar seats up to seven with some luggage; with many suitcases a family van such as a Hyundai Staria may suit better. We confirm the right vehicle in the quote." },
      ],
    },
    ar: {
      nav: "سائق كبار الشخصيات في جدة",
      title: "خدمة سائق كبار الشخصيات في جدة",
      description: "سائق لكبار الشخصيات في جدة: استقبال مطار الملك عبدالعزيز، الكورنيش والبلد، الأعراس والمناسبات، والتوصيل الخاص إلى مكة بسيارة جمس يوكن أو ما يماثلها.",
      h1: "خدمة سائق كبار الشخصيات في جدة",
      eyebrow: "النقل الفاخر · جدة",
      answer: "سائق كبار الشخصيات في جدة هو سيارة خاصة مع سائق محترف تُحجز مسبقًا لضيف واحد أو عائلة واحدة فقط. ترتّب RideSaudi هذه الخدمة لاستقبال مطار الملك عبدالعزيز الدولي، وأيام العمل والعائلة على الكورنيش وفي البلد، وليالي الأعراس والمناسبات، والرحلات إلى مكة أو المدينة أو الطائف، غالبًا بسيارة جمس يوكن أو ما يماثلها. كل حجز يُسعَّر أولًا.",
      summary: "سائق خاص لكبار الضيوف في جدة: المطار والمدينة والأعراس والتوصيل إلى مكة.",
      sections: [
        {
          h: "لماذا يختلف حجز كبار الشخصيات في جدة",
          p: ["جدة بوابة العمرة وساحل البحر الأحمر، لذلك يجمع يوم كبار الشخصيات هنا غالبًا بين العمل والعائلة ورحلة إلى مكة. يصل كثير من الضيوف إلى مطار الملك عبدالعزيز الدولي، ويستريحون في فندق على الكورنيش، ثم يتوجهون إلى مكة صباح اليوم التالي. ويمكن أن يغطي حجز واحد مع سائق واحد كل ذلك."],
        },
        {
          h: "ما نرتّبه في جدة",
          p: ["أخبرنا بما تتضمنه خطتك من هذه الخدمات:"],
          list: [
            "استقبال في المطار بلوحة تحمل الاسم ومساعدة في الأمتعة",
            "سائق بالساعة للاجتماعات والتسوق والعشاء على الكورنيش",
            "توصيل مسائي إلى قاعة عرس أو مناسبة مع انتظار السائق للعودة",
            "توصيل خاص من جدة إلى مكة مع التوقف عند الميقات لمن يريد الإحرام",
            "رحلة يومية إلى الطائف أو رحلة أطول إلى المدينة بالسيارة نفسها",
          ],
        },
        {
          h: "السيارات والخصوصية",
          p: ["تطلب العائلات عادة [جمس يوكن](fleet/gmc-yukon-with-driver) أو ما يماثلها للمساحة والخصوصية، ويفضّل ضيف الأعمال المسافر وحده غالبًا [سيدان](fleet/sedan-with-driver) تنفيذية. لا يشارك السيارة ركاب آخرون أبدًا. وإذا كان يجب إخفاء هوية الضيف فأعطنا اسمًا مرجعيًا يُكتب على لوحة الاستقبال."],
        },
        {
          h: "الحجز المبكر في المواسم المزدحمة",
          p: ["رمضان والإجازة الصيفية وفعاليات جدة الكبرى تشغل السيارات الفاخرة مبكرًا. أرسل مواعيدك بمجرد معرفتها، فعرض السعر لا يلزمك بشيء حتى تؤكده، ولا كلفة في السؤال المبكر."],
        },
      ],
      table: {
        h: "خطط كبار الشخصيات المعتادة في جدة",
        head: ["الخطة", "السيارة المعتادة", "طريقة الحجز"],
        rows: [
          ["من المطار إلى فندق على الكورنيش", "جمس يوكن أو ما يماثلها", "رحلة واحدة"],
          ["يوم عمل في المدينة", "سيدان تنفيذية", "بالساعة"],
          ["ليلة عرس أو مناسبة", "دفع رباعي والسائق ينتظر", "بالساعة"],
          ["من جدة إلى مكة مع التوقف عند الميقات", "دفع رباعي", "ذهاب فقط"],
          ["جدة ومكة والمدينة", "دفع رباعي أو فان عائلي", "حجز لعدة أيام"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لعرض سعر سريع",
        items: ["رقم الرحلة أو وقت أول استلام", "الفندق أو العنوان في جدة", "المحطات وأي رحلة إلى مكة أو المدينة", "عدد الركاب والحقائب", "السيارة التي تفضلها", "الاسم المطلوب على لوحة الاستقبال"],
      },
      faqs: [
        { q: "هل يمكن حجز سائق كبار الشخصيات في مطار جدة لعائلتي؟", a: "نعم. أرسل رقم الرحلة وعدد الركاب والحقائب، وينتظر السائق في صالة الوصول بلوحة الاسم ويساعد في الأمتعة." },
        { q: "هل يمكن لسائقي في جدة أن يوصلنا إلى مكة في اليوم التالي؟", a: "نعم. احجزها ضمن الخطة نفسها وأخبرنا إن كنتم ستتوقفون عند الميقات للإحرام حتى نحسب الوقت اللازم." },
        { q: "هل ينتظر السائق أثناء حفل عرس في جدة؟", a: "نعم عند الحجز بالساعة. أخبرنا بالقاعة ووقت البداية والنهاية المتوقعة، ونرتّب العودة قبل الليلة." },
        { q: "هل سائق كبار الشخصيات في جدة مثل سيارة الأجرة؟", a: "لا. سيارة الأجرة تأخذ الراكب التالي، أما سائق كبار الشخصيات فمحجوز مسبقًا لمجموعتك وحدها، بسائق معروف وجدول مخطط وسعر معروض مسبقًا." },
        { q: "ما السيارة المناسبة لعائلة من ستة أشخاص في جدة؟", a: "تتسع جمس يوكن أو ما يماثلها لسبعة ركاب مع بعض الأمتعة، ومع حقائب كثيرة قد يناسب فان عائلي مثل هيونداي ستاريا أكثر. ونؤكد السيارة المناسبة في عرض السعر." },
      ],
    },
  },
};

const vipUmrah: ServicePage = {
  path: VIP_UMRAH,
  parent: L,
  variant: "umrah",
  service: "umrah",
  related: [UM, `${UM}/jeddah-airport-to-makkah`, `${I}/makkah-to-madinah`, `${UM}/miqat-transfers`, `${UM}/makkah-ziyarat`, `${UM}/madinah-ziyarat`, `${UM}/private-umrah-chauffeur`, `${UM}/family-umrah-transport`, GMC],
  updated: U,
  copy: {
    en: {
      nav: "VIP Umrah transport",
      title: "VIP Umrah Transport by GMC Yukon",
      description: "VIP Umrah transport in a private GMC Yukon or similar: Jeddah airport to your Makkah hotel, Miqat stops, Makkah to Madinah and ziyarat, with one driver for the trip.",
      h1: "VIP Umrah transport in a private GMC",
      eyebrow: "VIP & Luxury · Umrah",
      answer: "VIP Umrah transport is a private full-size SUV, such as a GMC Yukon or similar, with one driver for your family's whole Umrah journey: Jeddah or Madinah airport to the hotel, a Miqat stop for Ihram when needed, Makkah to Madinah, ziyarat and the return flight. RideSaudi quotes the full plan in advance, so there are no queues, no shared seats and no daily bargaining.",
      summary: "One private GMC or similar and one driver for the whole Umrah trip, airport to airport.",
      sections: [
        {
          h: "What makes it VIP",
          p: ["Most Umrah transport is a seat in a bus or a taxi taken at the airport. VIP Umrah transport is the opposite: a planned journey in a large private SUV, a driver who knows the hotel drop-off points around the Haram, and the same car each time you need it. Elderly parents, families with small children and guests who want privacy book it most."],
        },
        {
          h: "A typical VIP Umrah plan",
          p: ["Each step can be booked on its own or as one plan:"],
          list: [
            "Jeddah airport to your Makkah hotel, about 94 km",
            "A stop at a Miqat such as Masjid Aisha (Taneem) or Ji'ranah for a second Umrah",
            "Makkah ziyarat: Jabal al-Nour, Arafat, Muzdalifah and Mina",
            "Makkah to Madinah in the same car, with rest stops when you want them",
            "Madinah ziyarat (Quba, Uhud, Masjid al-Qiblatayn) and the drop-off for your flight home",
          ],
        },
        {
          h: "Hotel drop-offs around the two Harams",
          p: ["Roads near Masjid al-Haram and the Prophet's Mosque close or change at prayer times and in busy seasons, and cars cannot always reach the hotel door. Tell us the hotel name in advance; the driver confirms the nearest permitted drop-off point so elderly guests walk as little as possible."],
        },
        {
          h: "Vehicles",
          p: ["A [GMC Yukon](fleet/gmc-yukon-with-driver) or similar seats up to seven with luggage; larger families can book two cars or a family van. The exact vehicle is confirmed in the quotation."],
        },
      ],
      table: {
        h: "VIP Umrah legs and how they are booked",
        head: ["Leg", "Distance or time", "Booked as"],
        rows: [
          ["Jeddah airport to Makkah hotel", "About 94 km", "One-way trip"],
          ["Makkah to a Miqat and back", "Short return trip", "By the hour"],
          ["Makkah ziyarat", "Half a day", "By the hour"],
          ["Makkah to Madinah", "Long intercity trip", "One-way trip"],
          ["Madinah ziyarat and airport", "Half a day", "By the hour plus drop-off"],
        ],
      },
      checklist: {
        h: "Send these details for a full Umrah quote",
        items: ["Arrival and departure flights", "Hotel names in Makkah and Madinah", "Dates in each city", "Number of passengers, including elderly guests or wheelchairs", "Number of suitcases", "Ziyarat you want"],
      },
      faqs: [
        { q: "What is VIP Umrah transport?", a: "It is a private SUV such as a GMC Yukon or similar, with one driver, arranged for your whole Umrah trip from arrival to departure, quoted in advance and never shared." },
        { q: "Can the same GMC take us from Makkah to Madinah?", a: "Yes. Book it as part of the plan and the same car and driver can take you from your Makkah hotel to your Madinah hotel." },
        { q: "Can the driver stop at the Miqat for Ihram?", a: "Yes. Tell us which Miqat and how long you need, and the stop is built into the plan." },
        { q: "Can you help with elderly parents or a wheelchair?", a: "Yes. Tell us in the enquiry, so a vehicle with enough boot space is chosen and the drop-off point near the hotel is checked in advance." },
        { q: "Is VIP Umrah transport more than a taxi?", a: "It costs more than a shared seat, because the car is for your family only and the whole plan is booked ahead. The price is in your quotation before you commit." },
      ],
    },
    ar: {
      nav: "نقل العمرة لكبار الشخصيات",
      title: "نقل العمرة لكبار الشخصيات بسيارة جمس يوكن",
      description: "نقل العمرة لكبار الشخصيات بسيارة جمس يوكن خاصة أو ما يماثلها: من مطار جدة إلى فندقك في مكة، التوقف عند الميقات، من مكة إلى المدينة والمزارات بسائق واحد.",
      h1: "نقل العمرة لكبار الشخصيات بسيارة جمس خاصة",
      eyebrow: "النقل الفاخر · العمرة",
      answer: "نقل العمرة لكبار الشخصيات هو سيارة دفع رباعي كبيرة خاصة مثل جمس يوكن أو ما يماثلها، بسائق واحد لرحلة عائلتك كاملة: من مطار جدة أو المدينة إلى الفندق، والتوقف عند الميقات للإحرام عند الحاجة، ومن مكة إلى المدينة، والمزارات، وحتى رحلة العودة. تسعّر RideSaudi الخطة كاملة مسبقًا، فلا طوابير ولا مقاعد مشتركة ولا مساومة يومية.",
      summary: "سيارة جمس خاصة أو ما يماثلها وسائق واحد لرحلة العمرة كاملة من المطار إلى المطار.",
      sections: [
        {
          h: "ما الذي يجعلها خدمة لكبار الشخصيات",
          p: ["أغلب نقل المعتمرين مقعد في حافلة أو سيارة أجرة من المطار. أما نقل العمرة لكبار الشخصيات فعكس ذلك: رحلة مخططة في سيارة دفع رباعي كبيرة خاصة، وسائق يعرف نقاط النزول قرب الحرم، والسيارة نفسها كلما احتجتها. ويحجزها غالبًا من معه والدان كبيران في السن أو أطفال صغار أو من يريد الخصوصية."],
        },
        {
          h: "خطة عمرة معتادة لكبار الشخصيات",
          p: ["يمكن حجز كل مرحلة وحدها أو ضمن خطة واحدة:"],
          list: [
            "من مطار جدة إلى فندقك في مكة، نحو ٩٤ كم",
            "التوقف عند ميقات مثل مسجد عائشة (التنعيم) أو الجعرانة لعمرة ثانية",
            "مزارات مكة: جبل النور وعرفات ومزدلفة ومنى",
            "من مكة إلى المدينة بالسيارة نفسها مع استراحات متى أردتم",
            "مزارات المدينة (قباء وأحد ومسجد القبلتين) والتوصيل إلى رحلة العودة",
          ],
        },
        {
          h: "النزول عند الفنادق قرب الحرمين",
          p: ["تُغلق الطرق القريبة من المسجد الحرام والمسجد النبوي أو يتغير مسارها في أوقات الصلاة والمواسم المزدحمة، ولا تصل السيارات دائمًا إلى باب الفندق. أخبرنا باسم الفندق مسبقًا ليحدد السائق أقرب نقطة نزول مسموحة، فيمشي كبار السن أقل مسافة ممكنة."],
        },
        {
          h: "السيارات",
          p: ["تتسع [جمس يوكن](fleet/gmc-yukon-with-driver) أو ما يماثلها لسبعة ركاب مع الأمتعة، ويمكن للعائلات الأكبر حجز سيارتين أو فان عائلي. وتُؤكَّد السيارة الفعلية في عرض السعر."],
        },
      ],
      table: {
        h: "مراحل عمرة كبار الشخصيات وطريقة حجزها",
        head: ["المرحلة", "المسافة أو المدة", "طريقة الحجز"],
        rows: [
          ["من مطار جدة إلى فندق في مكة", "نحو ٩٤ كم", "ذهاب فقط"],
          ["من مكة إلى الميقات والعودة", "رحلة قصيرة ذهابًا وإيابًا", "بالساعة"],
          ["مزارات مكة", "نصف يوم", "بالساعة"],
          ["من مكة إلى المدينة", "رحلة طويلة بين مدينتين", "ذهاب فقط"],
          ["مزارات المدينة والمطار", "نصف يوم", "بالساعة مع التوصيل"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لعرض سعر للعمرة كاملة",
        items: ["رحلات الوصول والمغادرة", "أسماء الفنادق في مكة والمدينة", "الأيام في كل مدينة", "عدد الركاب، مع ذكر كبار السن أو الكراسي المتحركة", "عدد الحقائب", "المزارات التي تريدها"],
      },
      faqs: [
        { q: "ما هو نقل العمرة لكبار الشخصيات؟", a: "سيارة دفع رباعي خاصة مثل جمس يوكن أو ما يماثلها مع سائق واحد، تُرتَّب لرحلة العمرة كاملة من الوصول حتى المغادرة، وتُسعَّر مسبقًا ولا تُشارَك أبدًا." },
        { q: "هل توصلنا سيارة الجمس نفسها من مكة إلى المدينة؟", a: "نعم. احجزها ضمن الخطة، فتوصلكم السيارة والسائق نفسيهما من فندقكم في مكة إلى فندقكم في المدينة." },
        { q: "هل يتوقف السائق عند الميقات للإحرام؟", a: "نعم. أخبرنا بالميقات والمدة التي تحتاجها، ونضيف التوقف إلى الخطة." },
        { q: "هل تساعدون مع الوالدين كبار السن أو الكرسي المتحرك؟", a: "نعم. اذكر ذلك في الطلب لنختار سيارة بصندوق كافٍ ونتحقق مسبقًا من نقطة النزول القريبة من الفندق." },
        { q: "هل نقل العمرة لكبار الشخصيات أغلى من سيارة الأجرة؟", a: "سعره أعلى من المقعد المشترك لأن السيارة لعائلتك وحدها والخطة كلها محجوزة مسبقًا، ويصلك السعر في عرض السعر قبل أي التزام." },
      ],
    },
  },
};

const monthly: ServicePage = {
  path: MONTHLY,
  parent: CH,
  variant: "default",
  service: "chauffeur",
  related: [CH, `${CH}/multi-day-chauffeur`, `${CH}/business-chauffeur`, `${S}/city-transport/riyadh`, `${S}/city-transport/jeddah`, `${S}/city-transport/dammam`, VIP_RIYADH, GMC, STARIA, SEDAN],
  updated: U,
  copy: {
    en: {
      nav: "Monthly car with driver",
      title: "Monthly Car with Driver in Saudi Arabia",
      description: "Rent a car with a driver by the month in Riyadh, Jeddah, Dammam, Al Khobar or Makkah: the same driver, agreed hours each day, for families, companies and long stays.",
      h1: "Monthly car with driver in Saudi Arabia",
      eyebrow: "Chauffeur services · Monthly",
      answer: "A monthly car with driver is a vehicle and a professional driver supplied together for a whole month, with the daily hours, days off and city agreed in advance. RideSaudi arranges it in Riyadh, Jeddah, Dammam, Al Khobar and Makkah for families, companies and people on a long stay. You do not employ the driver or own the car: both come from our transport partners, quoted as one monthly price.",
      summary: "Car and driver together for a month, with agreed daily hours: for families, companies and long stays.",
      sections: [
        {
          h: "Who books a car with driver by the month",
          p: ["Monthly bookings suit people who need a car every day but do not want to buy one, sponsor a driver or deal with daily bookings:"],
          list: [
            "Families who need school runs, shopping and visits every day",
            "Companies that need a car and driver for a manager, a project team or visiting staff",
            "People on a long stay for work or medical treatment",
            "Families staying in Makkah for a long Umrah stay or Ramadan",
          ],
        },
        {
          h: "What is agreed before the month starts",
          p: ["A monthly booking only works when both sides know the rules. These points are written into your quotation:"],
          list: [
            "Working hours per day and the start time",
            "Days off in the week",
            "The city, and whether trips to other cities are included or quoted separately",
            "What happens with extra hours, overnight trips and paid parking",
            "The vehicle type, and that the same driver is kept for the month where possible",
          ],
        },
        {
          h: "What this service is not",
          p: ["This is a car and driver supplied as one service. It is not a driver for your own car, and it is not a visa or sponsorship transfer of a domestic driver. If that is what you are looking for, this page is not the right one."],
        },
        {
          h: "Vehicles",
          p: ["Families usually choose a [Hyundai Staria](fleet/hyundai-staria-with-driver) or a [GMC Yukon](fleet/gmc-yukon-with-driver) or similar; companies often choose an executive [sedan](fleet/sedan-with-driver). The vehicle is confirmed in the quotation."],
        },
      ],
      table: {
        h: "Daily, weekly or monthly: which to book",
        head: ["You need a car", "Book", "Why"],
        rows: [
          ["For one day or one event", "By the hour or full day", "No commitment beyond the day"],
          ["For a business trip or a holiday", "Multi-day", "Same driver for the trip"],
          ["Every day for a month or more", "Monthly", "One agreed price and the same driver"],
        ],
      },
      checklist: {
        h: "Send these details for a monthly quote",
        items: ["City and area where the car is based", "Start date and number of months", "Hours per day and days off", "Usual trips (school, office, hospital, Haram)", "Number of passengers", "Vehicle you prefer"],
      },
      faqs: [
        { q: "Can I rent a car with a driver by the month in Riyadh?", a: "Yes. Tell us the area, start date, daily hours and days off. Riyadh, Jeddah, Dammam, Al Khobar and Makkah are the usual cities." },
        { q: "Is it the same driver for the whole month?", a: "We keep the same driver where possible. If the driver must change for leave or illness, you are told in advance." },
        { q: "Do I have to sponsor or employ the driver?", a: "No. The driver and the car are supplied together by our transport partners. You pay one monthly price and do not employ anyone." },
        { q: "Are trips to other cities included in a monthly booking?", a: "Only if they are written into the quotation. Trips outside the city, overnight stays and extra hours are agreed in advance." },
        { q: "Can a company book a monthly car with driver for its staff?", a: "Yes. Tell us who will use the car, the daily hours and the billing details your company needs." },
      ],
    },
    ar: {
      nav: "سيارة مع سائق بالشهر",
      title: "سيارة مع سائق خاص بالشهر في السعودية",
      description: "استئجار سيارة مع سائق بالشهر في الرياض وجدة والدمام والخبر ومكة: السائق نفسه وساعات يومية متفق عليها، للعائلات والشركات والإقامات الطويلة.",
      h1: "سيارة مع سائق خاص بالشهر في السعودية",
      eyebrow: "خدمات السائق · شهري",
      answer: "السيارة مع السائق بالشهر هي مركبة وسائق محترف يُقدَّمان معًا لمدة شهر كامل، مع الاتفاق مسبقًا على ساعات العمل اليومية وأيام الراحة والمدينة. ترتّب RideSaudi هذه الخدمة في الرياض وجدة والدمام والخبر ومكة للعائلات والشركات وأصحاب الإقامات الطويلة. لا توظّف السائق ولا تملك السيارة، فكلاهما من شركاء النقل لدينا بسعر شهري واحد.",
      summary: "سيارة وسائق معًا لمدة شهر بساعات يومية متفق عليها، للعائلات والشركات والإقامات الطويلة.",
      sections: [
        {
          h: "من يحجز سيارة مع سائق بالشهر",
          p: ["يناسب الحجز الشهري من يحتاج سيارة كل يوم ولا يريد شراء سيارة أو كفالة سائق أو الحجز يوميًا:"],
          list: [
            "عائلات تحتاج توصيل المدارس والتسوق والزيارات يوميًا",
            "شركات تحتاج سيارة وسائقًا لمدير أو فريق مشروع أو موظفين زائرين",
            "من يقيم مدة طويلة للعمل أو العلاج",
            "عائلات تقيم في مكة لعمرة طويلة أو في رمضان",
          ],
        },
        {
          h: "ما يُتفق عليه قبل بداية الشهر",
          p: ["ينجح الحجز الشهري عندما يعرف الطرفان القواعد، وتُكتب هذه النقاط في عرض السعر:"],
          list: [
            "ساعات العمل اليومية ووقت البداية",
            "أيام الراحة في الأسبوع",
            "المدينة، وهل الرحلات إلى مدن أخرى مشمولة أم تُسعَّر منفصلة",
            "ما يحدث مع الساعات الإضافية والمبيت ومواقف السيارات المدفوعة",
            "نوع السيارة، والإبقاء على السائق نفسه طوال الشهر قدر الإمكان",
          ],
        },
        {
          h: "ما ليست عليه هذه الخدمة",
          p: ["هذه سيارة وسائق يُقدَّمان كخدمة واحدة. ليست سائقًا لسيارتك الخاصة، وليست نقل كفالة أو تنازلًا عن سائق منزلي. إن كان هذا ما تبحث عنه فهذه الصفحة ليست المناسبة."],
        },
        {
          h: "السيارات",
          p: ["تختار العائلات عادة [هيونداي ستاريا](fleet/hyundai-staria-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) أو ما يماثلهما، وتختار الشركات غالبًا [سيدان](fleet/sedan-with-driver) تنفيذية. وتُؤكَّد السيارة في عرض السعر."],
        },
      ],
      table: {
        h: "باليوم أو بالأسبوع أو بالشهر: أيها تحجز",
        head: ["تحتاج السيارة", "احجز", "السبب"],
        rows: [
          ["ليوم واحد أو مناسبة واحدة", "بالساعة أو اليوم الكامل", "لا التزام بعد ذلك اليوم"],
          ["لرحلة عمل أو إجازة", "لعدة أيام", "السائق نفسه طوال الرحلة"],
          ["كل يوم لمدة شهر أو أكثر", "بالشهر", "سعر واحد متفق عليه والسائق نفسه"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لعرض سعر شهري",
        items: ["المدينة والحي الذي تتمركز فيه السيارة", "تاريخ البداية وعدد الأشهر", "الساعات اليومية وأيام الراحة", "المشاوير المعتادة (المدرسة، العمل، المستشفى، الحرم)", "عدد الركاب", "السيارة التي تفضلها"],
      },
      faqs: [
        { q: "هل يمكن استئجار سيارة مع سائق بالشهر في الرياض؟", a: "نعم. أخبرنا بالحي وتاريخ البداية والساعات اليومية وأيام الراحة. والمدن المعتادة هي الرياض وجدة والدمام والخبر ومكة." },
        { q: "هل يبقى السائق نفسه طوال الشهر؟", a: "نحافظ على السائق نفسه قدر الإمكان، وإذا لزم تغييره بسبب إجازة أو مرض نخبرك مسبقًا." },
        { q: "هل يجب أن أكفل السائق أو أوظفه؟", a: "لا. يقدّم شركاء النقل لدينا السائق والسيارة معًا، وتدفع سعرًا شهريًا واحدًا دون توظيف أحد." },
        { q: "هل الرحلات إلى مدن أخرى مشمولة في الحجز الشهري؟", a: "فقط إذا كُتبت في عرض السعر. ويُتفق مسبقًا على الرحلات خارج المدينة والمبيت والساعات الإضافية." },
        { q: "هل يمكن لشركة حجز سيارة مع سائق بالشهر لموظفيها؟", a: "نعم. أخبرنا بمن سيستخدم السيارة والساعات اليومية وبيانات الفوترة التي تحتاجها شركتك." },
      ],
    },
  },
};

const bridal: ServicePage = {
  path: BRIDAL,
  parent: W,
  variant: "event",
  service: "event",
  related: [W, SHUTTLE, ABROAD, `${L}/luxury-suv`, VIP_JEDDAH, VIP_RIYADH, GMC],
  updated: U,
  copy: {
    en: {
      nav: "Bridal car with driver",
      title: "Bridal Car with Driver in Saudi Arabia",
      description: "Bridal car with driver in Saudi Arabia for the bride, the groom and close family: salon or home to the hall, a driver who waits, and the return at the end of the night.",
      h1: "Bridal car with driver for the wedding night",
      eyebrow: "Weddings · Bridal car",
      answer: "A bridal car with driver is a private premium car, usually a full-size SUV or a luxury sedan, booked for the bride, the groom or both on the wedding night. RideSaudi arranges the trip from the salon or home to the hall or hotel, a driver who waits through the celebration, and the return at the end of the night. Decoration and the exact vehicle are confirmed in the quotation.",
      summary: "Premium car and driver for the bride and groom: salon to hall, waiting time and the late return.",
      sections: [
        {
          h: "Planning around the night",
          p: ["Many weddings in Saudi Arabia start late and finish after midnight, and the men's and women's celebrations are often held separately. The bride may leave the salon hours after the guests arrive. Give us the real timings, not the time on the invitation, and the driver is booked for the whole window."],
        },
        {
          h: "What the booking covers",
          p: ["Choose what you need:"],
          list: [
            "Bride from the salon or home to the hall or hotel",
            "Groom's arrival, or the couple leaving together at the end of the night",
            "A second car for the mothers or close family",
            "Waiting time through the celebration",
            "The trip to the hotel or airport after the wedding",
          ],
        },
        {
          h: "Vehicle and decoration",
          p: ["Most couples ask for a white or black full-size SUV, such as a GMC Yukon or similar, or a luxury sedan. If you want flowers or ribbons on the car, say so in your enquiry: whether decoration can be arranged for your date is confirmed in the quotation and never promised in advance. You can also bring your own decoration and agree a time to fit it."],
        },
        {
          h: "Privacy for the bride",
          p: ["Tell us who may ride with the bride and who the driver should call on arrival. The driver waits at the agreed point, not at the women's entrance, and only the contact you name is called."],
        },
      ],
      table: {
        h: "Bridal car bookings and when to send them",
        head: ["Booking", "Usual vehicle", "Send details"],
        rows: [
          ["Bride, salon to hall", "SUV or luxury sedan", "Two weeks ahead or earlier"],
          ["Couple's exit and hotel", "Same car, driver waits", "With the bride's booking"],
          ["Close family car", "SUV or family van", "With the bride's booking"],
        ],
      },
      checklist: {
        h: "Send these details for a bridal car quote",
        items: ["Wedding date", "Salon or home address and the time the bride is ready", "Hall or hotel name", "Expected end time", "Who rides with the bride", "Vehicle colour and type you prefer, and any decoration"],
      },
      faqs: [
        { q: "Can I book a bridal car with driver in Riyadh or Jeddah?", a: "Yes. Send the date, the salon or home address, the hall and the timings. The car and driver are booked for the bride's party only." },
        { q: "Does the bridal car driver wait until the end of the wedding?", a: "Yes, when the booking covers the full window. Give us the expected end time and any extra time is agreed before it is used." },
        { q: "Can the wedding car be decorated?", a: "Ask in your enquiry. Whether decoration is available for your date is confirmed in the quotation, or you can bring your own and agree a time to fit it." },
        { q: "Can we book a white SUV for the bride?", a: "You can ask for a colour and a model. Availability for your date is confirmed in the quotation, never assumed." },
        { q: "How early should I book a bridal car?", a: "As soon as the date and hall are fixed. Wedding season weekends fill premium cars first, and a quotation costs nothing until you confirm." },
      ],
    },
    ar: {
      nav: "سيارة العروس مع سائق",
      title: "سيارة العروس مع سائق في السعودية",
      description: "سيارة زفاف مع سائق في السعودية للعروس والعريس والأهل: من المشغل أو البيت إلى القاعة، سائق ينتظر، والعودة في نهاية الليلة.",
      h1: "سيارة العروس مع سائق لليلة الزفاف",
      eyebrow: "الأعراس · سيارة العروس",
      answer: "سيارة العروس مع سائق هي سيارة فاخرة خاصة، غالبًا دفع رباعي كبيرة أو سيدان فاخرة، تُحجز للعروس أو العريس أو كليهما ليلة الزفاف. ترتّب RideSaudi التوصيل من المشغل أو البيت إلى القاعة أو الفندق، وسائقًا ينتظر طوال الحفل، والعودة في نهاية الليلة. وتُؤكَّد الزينة والسيارة الفعلية في عرض السعر.",
      summary: "سيارة فاخرة مع سائق للعروسين: من المشغل إلى القاعة مع الانتظار والعودة المتأخرة.",
      sections: [
        {
          h: "التخطيط حسب توقيت الليلة",
          p: ["تبدأ أعراس كثيرة في السعودية متأخرة وتنتهي بعد منتصف الليل، وغالبًا يُقام حفل الرجال وحفل النساء منفصلين. وقد تخرج العروس من المشغل بعد وصول الضيوف بساعات. أعطنا التوقيت الفعلي لا الوقت المكتوب في الدعوة، ونحجز السائق للفترة كاملة."],
        },
        {
          h: "ما يشمله الحجز",
          p: ["اختر ما تحتاجه:"],
          list: [
            "العروس من المشغل أو البيت إلى القاعة أو الفندق",
            "وصول العريس، أو خروج العروسين معًا في نهاية الليلة",
            "سيارة ثانية للأمهات أو الأهل المقربين",
            "وقت الانتظار طوال الحفل",
            "التوصيل إلى الفندق أو المطار بعد الزفاف",
          ],
        },
        {
          h: "السيارة والزينة",
          p: ["يطلب أغلب العرسان سيارة دفع رباعي كبيرة بيضاء أو سوداء مثل جمس يوكن أو ما يماثلها، أو سيدان فاخرة. إن أردت زهورًا أو أشرطة على السيارة فاذكر ذلك في طلبك، فتوفر الزينة لموعدك يُؤكَّد في عرض السعر ولا يُوعد به مسبقًا. ويمكنك أيضًا إحضار زينتك والاتفاق على وقت لتركيبها."],
        },
        {
          h: "خصوصية العروس",
          p: ["أخبرنا بمن يرافق العروس وبمن يتصل به السائق عند الوصول. ينتظر السائق في النقطة المتفق عليها لا عند مدخل النساء، ولا يتصل إلا بالشخص الذي تسميه."],
        },
      ],
      table: {
        h: "حجوزات سيارة العروس ومتى ترسلها",
        head: ["الحجز", "السيارة المعتادة", "إرسال التفاصيل"],
        rows: [
          ["العروس من المشغل إلى القاعة", "دفع رباعي أو سيدان فاخرة", "قبل أسبوعين أو أكثر"],
          ["خروج العروسين والفندق", "السيارة نفسها والسائق ينتظر", "مع حجز العروس"],
          ["سيارة الأهل المقربين", "دفع رباعي أو فان عائلي", "مع حجز العروس"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لعرض سعر سيارة العروس",
        items: ["تاريخ الزفاف", "عنوان المشغل أو البيت ووقت جاهزية العروس", "اسم القاعة أو الفندق", "وقت الانتهاء المتوقع", "من يرافق العروس", "لون السيارة ونوعها المفضل وأي زينة"],
      },
      faqs: [
        { q: "هل يمكن حجز سيارة العروس مع سائق في الرياض أو جدة؟", a: "نعم. أرسل التاريخ وعنوان المشغل أو البيت والقاعة والتوقيت. السيارة والسائق محجوزان لمرافقي العروس فقط." },
        { q: "هل ينتظر سائق سيارة العروس حتى نهاية الزفاف؟", a: "نعم إذا شمل الحجز الفترة كاملة. أعطنا وقت الانتهاء المتوقع، ويُتفق على أي وقت إضافي قبل استخدامه." },
        { q: "هل يمكن تزيين سيارة الزفاف؟", a: "اسأل في طلبك. يُؤكَّد توفر الزينة لموعدك في عرض السعر، أو يمكنك إحضار زينتك والاتفاق على وقت لتركيبها." },
        { q: "هل يمكن حجز سيارة دفع رباعي بيضاء للعروس؟", a: "يمكنك طلب اللون والطراز، ويُؤكَّد توفرهما لموعدك في عرض السعر ولا يُفترضان مسبقًا." },
        { q: "متى يجب حجز سيارة العروس؟", a: "بمجرد تحديد التاريخ والقاعة. عطلات موسم الأعراس تشغل السيارات الفاخرة أولًا، وعرض السعر مجاني حتى تؤكده." },
      ],
    },
  },
};

const shuttle: ServicePage = {
  path: SHUTTLE,
  parent: W,
  variant: "event",
  service: "event",
  related: [W, BRIDAL, ABROAD, `${S}/group-transportation/van-and-minibus`, `${E}/event-airport-transfers`, `${S}/special-transportation/hotel-transportation`, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Wedding guest shuttle",
      title: "Wedding Guest Shuttle in Saudi Arabia",
      description: "Wedding guest shuttle in Saudi Arabia: private vans and larger vehicles between hotels and the hall, separate runs for women and families, and staggered returns.",
      h1: "Wedding guest shuttle between hotels and the hall",
      eyebrow: "Weddings · Guest transport",
      answer: "A wedding guest shuttle moves your guests between their hotels and the wedding hall on a timetable you approve, in private vans or larger vehicles booked only for your wedding. RideSaudi plans the pickup points, separate runs for women and families where needed, and staggered returns at the end of the night, so nobody waits for a taxi at 1 a.m. Vehicles and capacity are confirmed in the quotation.",
      summary: "Private vans and larger vehicles that move wedding guests between hotels and the hall on a timetable.",
      sections: [
        {
          h: "Why hosts book a shuttle",
          p: ["When guests stay in two or three hotels, the hard part is not the trip to the hall but the end of the night, when everyone wants to leave at once. A shuttle plan solves both: guests arrive together, and returns run in waves you choose."],
        },
        {
          h: "How a shuttle plan is built",
          p: ["Send us the guest list by hotel and we build the timetable from it:"],
          list: [
            "Pickup points and times at each hotel",
            "Separate vehicles for the women's and men's halls when they are in different places",
            "A car on standby for elderly guests or late arrivals",
            "Return runs at agreed times, the last one after the celebration ends",
            "One contact on your side who can change a run on the night",
          ],
        },
        {
          h: "Vehicles and group size",
          p: ["Small groups travel in a [Hyundai Staria](fleet/hyundai-staria-with-driver) or similar family van; larger groups need several vans or a bigger vehicle. Tell us the number of guests on each run and we confirm what can be supplied for your date. We never promise more seats than are confirmed."],
        },
      ],
      table: {
        h: "Shuttle runs on a typical wedding night",
        head: ["Run", "From", "To"],
        rows: [
          ["Arrival wave", "Each guest hotel", "Wedding hall"],
          ["Standby car", "Hall", "Elderly guests or late arrivals"],
          ["First return", "Hall", "Hotels, families with children"],
          ["Last return", "Hall", "All remaining guests"],
        ],
      },
      checklist: {
        h: "Send these details for a shuttle quote",
        items: ["Wedding date and hall", "Guest hotels and how many guests at each", "Arrival time at the hall", "Expected end time", "Whether the women's and men's halls are separate", "Contact person for the night"],
      },
      faqs: [
        { q: "Can you move wedding guests from several hotels to one hall?", a: "Yes. Tell us how many guests stay at each hotel and the arrival time, and we plan a pickup at each one." },
        { q: "Can the shuttle run separate trips for women guests?", a: "Yes. If the women's and men's celebrations are in different places or at different times, the runs are planned separately." },
        { q: "How many wedding guests can one shuttle carry?", a: "It depends on the vehicles confirmed for your date. A family van carries a small group; several vans or larger vehicles are booked for more guests." },
        { q: "Can guests leave the wedding at different times?", a: "Yes. Returns run in waves at times you choose, with the last run after the celebration ends." },
      ],
    },
    ar: {
      nav: "نقل ضيوف الزفاف",
      title: "نقل ضيوف حفل الزفاف بين الفندق والقاعة",
      description: "نقل ضيوف الزفاف في السعودية: فانات خاصة ومركبات أكبر بين الفنادق والقاعة، رحلات منفصلة للنساء والعائلات، وعودة على دفعات.",
      h1: "نقل ضيوف الزفاف بين الفنادق والقاعة",
      eyebrow: "الأعراس · نقل الضيوف",
      answer: "نقل ضيوف الزفاف هو ترتيب لنقل ضيوفك بين فنادقهم وقاعة الزفاف وفق جدول توافق عليه، بفانات خاصة أو مركبات أكبر محجوزة لزفافك وحده. تخطط RideSaudi نقاط الاستلام، والرحلات المنفصلة للنساء والعائلات عند الحاجة، والعودة على دفعات في نهاية الليلة، فلا ينتظر أحد سيارة أجرة في الواحدة ليلًا. وتُؤكَّد المركبات والسعة في عرض السعر.",
      summary: "فانات خاصة ومركبات أكبر تنقل ضيوف الزفاف بين الفنادق والقاعة وفق جدول.",
      sections: [
        {
          h: "لماذا يحجز أهل العرس النقل",
          p: ["حين يقيم الضيوف في فندقين أو ثلاثة، لا تكمن الصعوبة في الذهاب إلى القاعة بل في نهاية الليلة حين يريد الجميع المغادرة معًا. وخطة النقل تحل الأمرين: يصل الضيوف معًا، وتسير العودة على دفعات تختارها."],
        },
        {
          h: "كيف نبني خطة النقل",
          p: ["أرسل لنا قائمة الضيوف موزعة على الفنادق ونبني الجدول منها:"],
          list: [
            "نقاط الاستلام ومواعيدها في كل فندق",
            "مركبات منفصلة لقاعة النساء وقاعة الرجال إذا كانتا في مكانين مختلفين",
            "سيارة احتياطية لكبار السن أو المتأخرين",
            "رحلات عودة في أوقات متفق عليها، آخرها بعد انتهاء الحفل",
            "شخص واحد من طرفك يمكنه تعديل أي رحلة في الليلة نفسها",
          ],
        },
        {
          h: "المركبات وحجم المجموعة",
          p: ["تنتقل المجموعات الصغيرة في [هيونداي ستاريا](fleet/hyundai-staria-with-driver) أو فان عائلي مماثل، وتحتاج المجموعات الأكبر عدة فانات أو مركبة أكبر. أخبرنا بعدد الضيوف في كل رحلة لنؤكد ما يمكن توفيره لموعدك، ولا نعد بمقاعد أكثر مما هو مؤكد."],
        },
      ],
      table: {
        h: "رحلات النقل في ليلة زفاف معتادة",
        head: ["الرحلة", "من", "إلى"],
        rows: [
          ["دفعة الوصول", "كل فندق للضيوف", "قاعة الزفاف"],
          ["سيارة احتياطية", "القاعة", "كبار السن أو المتأخرون"],
          ["العودة الأولى", "القاعة", "الفنادق، للعائلات مع الأطفال"],
          ["العودة الأخيرة", "القاعة", "بقية الضيوف"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لعرض سعر النقل",
        items: ["تاريخ الزفاف والقاعة", "فنادق الضيوف وعدد الضيوف في كل منها", "وقت الوصول إلى القاعة", "وقت الانتهاء المتوقع", "هل قاعة النساء منفصلة عن قاعة الرجال", "الشخص المسؤول ليلة الحفل"],
      },
      faqs: [
        { q: "هل يمكن نقل ضيوف الزفاف من عدة فنادق إلى قاعة واحدة؟", a: "نعم. أخبرنا بعدد الضيوف في كل فندق ووقت الوصول، ونخطط استلامًا من كل فندق." },
        { q: "هل يمكن تخصيص رحلات منفصلة للضيفات؟", a: "نعم. إذا كان حفل النساء وحفل الرجال في مكانين أو وقتين مختلفين نخطط الرحلات منفصلة." },
        { q: "كم ضيفًا يمكن نقله في رحلة واحدة؟", a: "يعتمد ذلك على المركبات المؤكدة لموعدك. الفان العائلي يحمل مجموعة صغيرة، وتُحجز عدة فانات أو مركبات أكبر لعدد أكبر." },
        { q: "هل يمكن أن يغادر الضيوف الحفل في أوقات مختلفة؟", a: "نعم. تسير العودة على دفعات في أوقات تختارها، وآخر رحلة بعد انتهاء الحفل." },
      ],
    },
  },
};

const abroad: ServicePage = {
  path: ABROAD,
  parent: W,
  variant: "event",
  service: "event",
  related: [W, SHUTTLE, BRIDAL, `${E}/event-airport-transfers`, `${S}/group-transportation/group-airport-transfers`, `${UM}/jeddah-airport-to-makkah`, `${S}/cross-border-transfers`, VIP_UMRAH],
  updated: U,
  copy: {
    en: {
      nav: "Wedding guests from abroad",
      title: "Wedding Guests from Abroad: Airport & Hotel",
      description: "Transport for wedding guests flying into Saudi Arabia: airport pickups at Jeddah, Riyadh, Dammam or Madinah, hotel transfers, the wedding night and an Umrah trip.",
      h1: "Transport for wedding guests flying in from abroad",
      eyebrow: "Weddings · International guests",
      answer: "When family flies into Saudi Arabia for a wedding, RideSaudi arranges private pickups for every flight at Jeddah, Riyadh, Dammam or Madinah airport, transfers to the guests' hotels, transport on the wedding night and, if the family wants it, an Umrah trip to Makkah and Madinah before they fly home. You send one list of flights and hotels; every pickup is quoted and confirmed in advance.",
      summary: "Airport pickups, hotel transfers, the wedding night and an Umrah trip for family flying in.",
      sections: [
        {
          h: "One plan for many flights",
          p: ["Guests coming from Pakistan, India, Egypt, the UK or the Gulf rarely land on the same flight. Instead of each family finding a taxi, send us one list with every flight, passenger count and hotel. We plan a pickup for each arrival and tell you who is collecting whom."],
        },
        {
          h: "What we can arrange around the wedding",
          p: ["Pick the parts you need:"],
          list: [
            "A pickup for every arriving flight, with a name board and help with luggage",
            "Transfers between the airport and each guest hotel",
            "Shuttles to the hall and back on the wedding night",
            "An Umrah trip: Jeddah to Makkah, Makkah to Madinah, and ziyarat",
            "Departure drop-offs for every flight home",
          ],
        },
        {
          h: "Guests coming by road from the Gulf",
          p: ["Relatives in Bahrain, Qatar, the UAE or Kuwait often prefer to drive. We can arrange a private car across the border to the wedding city; see cross-border transfers. Every passenger needs a valid passport and, unless they are a GCC citizen, a Saudi visa before travel."],
        },
        {
          h: "Visas are the guests' responsibility",
          p: ["We arrange transport only. Each guest must hold a valid Saudi visa for the trip; the official visa platform is ksavisa.sa. Share final flight details once visas are issued, so no pickup is booked for a guest who cannot travel."],
        },
      ],
      table: {
        h: "Airports wedding guests usually fly into",
        head: ["Airport", "Wedding city", "Also useful for"],
        rows: [
          ["King Abdulaziz International, Jeddah", "Jeddah", "Umrah trip to Makkah"],
          ["King Khalid International, Riyadh", "Riyadh", "Trips to Dammam or Bahrain"],
          ["King Fahd International, Dammam", "Dammam and Al Khobar", "Trips to Bahrain"],
          ["Prince Mohammed bin Abdulaziz, Madinah", "Madinah", "Umrah and ziyarat"],
        ],
      },
      checklist: {
        h: "Send these details for a full guest plan",
        items: ["Wedding date and city", "Every arrival and departure flight", "Passengers and bags on each flight", "Guest hotels", "Whether guests want an Umrah trip", "One contact person for the whole plan"],
      },
      faqs: [
        { q: "Can you collect wedding guests from several flights on different days?", a: "Yes. Send one list of flights, passengers and hotels, and each arrival gets its own pickup in the plan." },
        { q: "Can our guests do Umrah after the wedding?", a: "Yes. We can add Jeddah to Makkah, Makkah to Madinah and ziyarat to the same plan, with private cars for each family." },
        { q: "Do you arrange visas for wedding guests?", a: "No. We arrange transport only. Each guest needs a valid Saudi visa; the official platform is ksavisa.sa." },
        { q: "Can relatives drive in from Bahrain or the UAE for the wedding?", a: "Yes, in a private car with a driver across the border. Passport and visa details are needed before the trip is confirmed." },
      ],
    },
    ar: {
      nav: "ضيوف الزفاف من الخارج",
      title: "نقل ضيوف الزفاف القادمين من الخارج",
      description: "نقل ضيوف الزفاف القادمين إلى السعودية: استقبال في مطارات جدة والرياض والدمام والمدينة، التوصيل إلى الفنادق، ليلة الزفاف ورحلة عمرة.",
      h1: "نقل ضيوف الزفاف القادمين من الخارج",
      eyebrow: "الأعراس · الضيوف الدوليون",
      answer: "عندما يسافر الأهل إلى السعودية لحضور زفاف، ترتّب RideSaudi استقبالًا خاصًا لكل رحلة في مطار جدة أو الرياض أو الدمام أو المدينة، والتوصيل إلى فنادق الضيوف، والنقل ليلة الزفاف، ورحلة عمرة إلى مكة والمدينة قبل العودة إن أرادت العائلة. ترسل قائمة واحدة بالرحلات والفنادق، ويُسعَّر كل استقبال ويُؤكَّد مسبقًا.",
      summary: "استقبال المطار والتوصيل إلى الفنادق وليلة الزفاف ورحلة عمرة للأهل القادمين.",
      sections: [
        {
          h: "خطة واحدة لرحلات كثيرة",
          p: ["نادرًا ما يصل الضيوف القادمون من باكستان أو الهند أو مصر أو بريطانيا أو الخليج على الرحلة نفسها. بدلًا من أن تبحث كل عائلة عن سيارة أجرة، أرسل لنا قائمة واحدة بكل رحلة وعدد ركابها والفندق. نخطط استقبالًا لكل وصول ونخبرك بمن يستقبل من."],
        },
        {
          h: "ما يمكن ترتيبه حول الزفاف",
          p: ["اختر ما تحتاجه:"],
          list: [
            "استقبال كل رحلة واصلة بلوحة تحمل الاسم ومساعدة في الأمتعة",
            "التوصيل بين المطار وكل فندق للضيوف",
            "النقل إلى القاعة والعودة ليلة الزفاف",
            "رحلة عمرة: من جدة إلى مكة ومن مكة إلى المدينة مع المزارات",
            "التوصيل إلى المطار لكل رحلة عودة",
          ],
        },
        {
          h: "ضيوف قادمون برًا من الخليج",
          p: ["يفضّل الأقارب في البحرين أو قطر أو الإمارات أو الكويت القدوم بالسيارة غالبًا. يمكننا ترتيب سيارة خاصة عبر الحدود إلى مدينة الزفاف، راجع التوصيل عبر الحدود. يحتاج كل راكب جوازًا ساريًا، وتأشيرة سعودية قبل السفر ما لم يكن من مواطني دول الخليج."],
        },
        {
          h: "التأشيرات مسؤولية الضيوف",
          p: ["نرتّب النقل فقط، ويجب أن يحمل كل ضيف تأشيرة سعودية سارية للرحلة عبر منصة التأشيرات الرسمية. أرسل تفاصيل الرحلات النهائية بعد صدور التأشيرات حتى لا يُحجز استقبال لضيف لا يستطيع السفر."],
        },
      ],
      table: {
        h: "المطارات التي يصل إليها ضيوف الأعراس عادة",
        head: ["المطار", "مدينة الزفاف", "مفيد أيضًا لـ"],
        rows: [
          ["مطار الملك عبدالعزيز الدولي، جدة", "جدة", "رحلة العمرة إلى مكة"],
          ["مطار الملك خالد الدولي، الرياض", "الرياض", "الرحلات إلى الدمام أو البحرين"],
          ["مطار الملك فهد الدولي، الدمام", "الدمام والخبر", "الرحلات إلى البحرين"],
          ["مطار الأمير محمد بن عبدالعزيز، المدينة", "المدينة المنورة", "العمرة والمزارات"],
        ],
      },
      checklist: {
        h: "أرسل هذه التفاصيل لخطة الضيوف كاملة",
        items: ["تاريخ الزفاف والمدينة", "كل رحلات الوصول والمغادرة", "عدد الركاب والحقائب في كل رحلة", "فنادق الضيوف", "هل يرغب الضيوف في رحلة عمرة", "شخص واحد للتواصل في الخطة كلها"],
      },
      faqs: [
        { q: "هل تستقبلون ضيوف الزفاف من عدة رحلات في أيام مختلفة؟", a: "نعم. أرسل قائمة واحدة بالرحلات والركاب والفنادق، ولكل وصول استقبال خاص في الخطة." },
        { q: "هل يمكن لضيوفنا أداء العمرة بعد الزفاف؟", a: "نعم. نضيف إلى الخطة نفسها التوصيل من جدة إلى مكة ومن مكة إلى المدينة والمزارات، بسيارات خاصة لكل عائلة." },
        { q: "هل ترتّبون تأشيرات ضيوف الزفاف؟", a: "لا. نرتّب النقل فقط، ويحتاج كل ضيف تأشيرة سعودية سارية عبر منصة التأشيرات الرسمية." },
        { q: "هل يمكن للأقارب القدوم بالسيارة من البحرين أو الإمارات للزفاف؟", a: "نعم، بسيارة خاصة مع سائق عبر الحدود. نحتاج بيانات الجوازات والتأشيرات قبل تأكيد الرحلة." },
      ],
    },
  },
};

export const vipWeddingPages: ServicePage[] = [vipRiyadh, vipJeddah, vipUmrah, monthly, bridal, shuttle, abroad];

type Pair = Record<Locale, string>;

/** Hub rewrites: the luxury hub becomes "VIP & Luxury" and the wedding page becomes a category with three children. */
const hubSections: { path: string; section: Record<Locale, { h: string; p: string[]; list?: string[] }> }[] = [
  {
    path: L,
    section: {
      en: {
        h: "VIP services by need",
        p: ["Choose the page closest to your plan:"],
        list: [
          "[VIP car with driver in Riyadh](luxury-transportation/riyadh) for meetings, the airport and events in the capital",
          "[VIP chauffeur in Jeddah](luxury-transportation/jeddah) for arrivals, weddings and trips on to Makkah",
          "[VIP Umrah transport](luxury-transportation/vip-umrah-transport) with one GMC or similar for the whole Umrah",
          "[VIP airport transfer](services/airport-transfers/vip-airport-transfer) for a single planned arrival",
          "[VIP delegation transport](luxury-transportation/vip-delegation-transport) for several guests on one programme",
          "[Monthly car with driver](services/chauffeur-services/monthly-car-with-driver) when you need the same car and driver every day",
        ],
      },
      ar: {
        h: "خدمات كبار الشخصيات حسب الحاجة",
        p: ["اختر الصفحة الأقرب إلى خطتك:"],
        list: [
          "[سيارة كبار الشخصيات مع سائق في الرياض](luxury-transportation/riyadh) للاجتماعات والمطار والمناسبات في العاصمة",
          "[سائق كبار الشخصيات في جدة](luxury-transportation/jeddah) للاستقبال والأعراس والتوصيل إلى مكة",
          "[نقل العمرة لكبار الشخصيات](luxury-transportation/vip-umrah-transport) بسيارة جمس أو ما يماثلها للعمرة كاملة",
          "[الاستقبال المميز في المطار](services/airport-transfers/vip-airport-transfer) لوصول واحد مخطط",
          "[نقل الوفود وكبار الشخصيات](luxury-transportation/vip-delegation-transport) لعدة ضيوف ضمن برنامج واحد",
          "[سيارة مع سائق بالشهر](services/chauffeur-services/monthly-car-with-driver) عندما تحتاج السيارة والسائق نفسيهما كل يوم",
        ],
      },
    },
  },
  {
    path: W,
    section: {
      en: {
        h: "Wedding transport services",
        p: ["Each part of the wedding has its own page with what to send us:"],
        list: [
          "[Bridal car with driver](services/event-transportation/wedding-transport/bridal-car) for the bride, the groom and close family",
          "[Wedding guest shuttle](services/event-transportation/wedding-transport/wedding-guest-shuttle) between hotels and the hall",
          "[Wedding guests from abroad](services/event-transportation/wedding-transport/guests-from-abroad): airport pickups, hotels and an Umrah trip",
        ],
      },
      ar: {
        h: "خدمات نقل الأعراس",
        p: ["لكل جزء من الزفاف صفحة خاصة بما تحتاج إرساله:"],
        list: [
          "[سيارة العروس مع سائق](services/event-transportation/wedding-transport/bridal-car) للعروس والعريس والأهل المقربين",
          "[نقل ضيوف الزفاف](services/event-transportation/wedding-transport/wedding-guest-shuttle) بين الفنادق والقاعة",
          "[ضيوف الزفاف من الخارج](services/event-transportation/wedding-transport/guests-from-abroad): استقبال المطار والفنادق ورحلة عمرة",
        ],
      },
    },
  },
];

/** Copy changes on existing hubs (title, nav, h1, description). Checked for length in tests/vip-wedding.test.ts. */
const hubCopy: { path: string; copy: Record<Locale, Partial<Record<"nav" | "title" | "h1" | "description" | "answer", string>>> }[] = [
  {
    path: L,
    copy: {
      en: {
        nav: "VIP & Luxury",
        title: "VIP & Luxury Transportation in Saudi Arabia",
        h1: "VIP and luxury transportation in Saudi Arabia",
        description: "VIP and luxury transportation in Saudi Arabia: private SUVs and executive cars with a driver for VIP guests, airport arrivals, Umrah, delegations and events.",
      },
      ar: {
        nav: "كبار الشخصيات والنقل الفاخر",
        title: "نقل كبار الشخصيات والنقل الفاخر في السعودية",
        h1: "نقل كبار الشخصيات والنقل الفاخر في السعودية",
        description: "نقل كبار الشخصيات والنقل الفاخر في السعودية: سيارات دفع رباعي وسيارات تنفيذية خاصة مع سائق للضيوف المهمين واستقبال المطار والعمرة والوفود والمناسبات.",
      },
    },
  },
  {
    path: W,
    copy: {
      en: {
        nav: "Wedding transport",
        description: "Wedding transport in Saudi Arabia: a bridal car with driver, guest shuttles between hotels and the hall, and airport pickups for family flying in. Private vehicles only.",
        answer: "Wedding transportation is private, pre-booked transport for the wedding party, the family and the guests: a bridal car with a driver, shuttles between hotels and the hall, and airport pickups for relatives flying in. RideSaudi quotes each wedding as one plan. Send your date, hall, guest numbers and timings; vehicles and capacity for your date are confirmed in the quotation and never shared with other passengers.",
      },
      ar: {
        nav: "نقل الأعراس",
        description: "نقل الأعراس في السعودية: سيارة العروس مع سائق، ونقل الضيوف بين الفنادق والقاعة، واستقبال الأهل القادمين في المطار. مركبات خاصة فقط.",
        answer: "نقل الأعراس هو نقل خاص محجوز مسبقًا للعروسين والأهل والضيوف: سيارة العروس مع سائق، ونقل الضيوف بين الفنادق والقاعة، واستقبال الأقارب القادمين في المطار. تسعّر RideSaudi كل زفاف كخطة واحدة. أرسل التاريخ والقاعة وعدد الضيوف والتوقيت، وتُؤكَّد المركبات والسعة لموعدك في عرض السعر، ولا يشاركها ركاب آخرون.",
      },
    },
  },
];

/** One-line links from existing pages so every new page has at least two inbound links. */
const links: { path: string; text: Pair; targets: string[] }[] = [
  {
    path: `${S}/city-transport/riyadh`,
    text: { en: "For VIP guests, see [VIP car with driver in Riyadh](luxury-transportation/riyadh).", ar: "ولكبار الضيوف راجع [سيارة كبار الشخصيات مع سائق في الرياض](luxury-transportation/riyadh)." },
    targets: [VIP_RIYADH],
  },
  {
    path: `${A}/riyadh-airport`,
    text: { en: "Meeting a VIP guest? See [VIP car with driver in Riyadh](luxury-transportation/riyadh).", ar: "تستقبل ضيفًا مهمًا؟ راجع [سيارة كبار الشخصيات مع سائق في الرياض](luxury-transportation/riyadh)." },
    targets: [VIP_RIYADH],
  },
  {
    path: `${S}/city-transport/jeddah`,
    text: { en: "For VIP guests and wedding nights, see [VIP chauffeur in Jeddah](luxury-transportation/jeddah).", ar: "ولكبار الضيوف وليالي الأعراس راجع [سائق كبار الشخصيات في جدة](luxury-transportation/jeddah)." },
    targets: [VIP_JEDDAH],
  },
  {
    path: `${A}/jeddah-airport`,
    text: { en: "For a VIP arrival, see [VIP chauffeur in Jeddah](luxury-transportation/jeddah).", ar: "ولاستقبال ضيف مهم راجع [سائق كبار الشخصيات في جدة](luxury-transportation/jeddah)." },
    targets: [VIP_JEDDAH],
  },
  {
    path: UM,
    text: { en: "Want one private GMC for the whole trip? See [VIP Umrah transport](luxury-transportation/vip-umrah-transport).", ar: "تريد سيارة جمس خاصة للرحلة كلها؟ راجع [نقل العمرة لكبار الشخصيات](luxury-transportation/vip-umrah-transport)." },
    targets: [VIP_UMRAH],
  },
  {
    path: `${UM}/private-umrah-chauffeur`,
    text: { en: "For a full-size SUV and a VIP plan, see [VIP Umrah transport](luxury-transportation/vip-umrah-transport).", ar: "ولسيارة دفع رباعي كبيرة وخطة لكبار الشخصيات راجع [نقل العمرة لكبار الشخصيات](luxury-transportation/vip-umrah-transport)." },
    targets: [VIP_UMRAH],
  },
  {
    path: GMC,
    text: { en: "Booking a GMC for Umrah? See [VIP Umrah transport](luxury-transportation/vip-umrah-transport). Need it every day? See [monthly car with driver](services/chauffeur-services/monthly-car-with-driver).", ar: "تحجز جمس للعمرة؟ راجع [نقل العمرة لكبار الشخصيات](luxury-transportation/vip-umrah-transport). تحتاجها كل يوم؟ راجع [سيارة مع سائق بالشهر](services/chauffeur-services/monthly-car-with-driver)." },
    targets: [VIP_UMRAH, MONTHLY],
  },
  {
    path: CH,
    text: { en: "Need the same car and driver every day? See [monthly car with driver](services/chauffeur-services/monthly-car-with-driver).", ar: "تحتاج السيارة والسائق نفسيهما كل يوم؟ راجع [سيارة مع سائق بالشهر](services/chauffeur-services/monthly-car-with-driver)." },
    targets: [MONTHLY],
  },
  {
    path: `${CH}/multi-day-chauffeur`,
    text: { en: "For a month or longer, see [monthly car with driver](services/chauffeur-services/monthly-car-with-driver).", ar: "ولمدة شهر أو أكثر راجع [سيارة مع سائق بالشهر](services/chauffeur-services/monthly-car-with-driver)." },
    targets: [MONTHLY],
  },
  {
    path: E,
    text: { en: "Planning a wedding? See the [bridal car](services/event-transportation/wedding-transport/bridal-car), the [guest shuttle](services/event-transportation/wedding-transport/wedding-guest-shuttle) and [guests from abroad](services/event-transportation/wedding-transport/guests-from-abroad).", ar: "تخطط لزفاف؟ راجع [سيارة العروس](services/event-transportation/wedding-transport/bridal-car) و[نقل ضيوف الزفاف](services/event-transportation/wedding-transport/wedding-guest-shuttle) و[ضيوف الزفاف من الخارج](services/event-transportation/wedding-transport/guests-from-abroad)." },
    targets: [BRIDAL, SHUTTLE, ABROAD],
  },
  {
    path: `${E}/jeddah`,
    text: { en: "For weddings in Jeddah, see the [bridal car](services/event-transportation/wedding-transport/bridal-car) and the [guest shuttle](services/event-transportation/wedding-transport/wedding-guest-shuttle).", ar: "ولأعراس جدة راجع [سيارة العروس](services/event-transportation/wedding-transport/bridal-car) و[نقل ضيوف الزفاف](services/event-transportation/wedding-transport/wedding-guest-shuttle)." },
    targets: [BRIDAL, SHUTTLE],
  },
  {
    path: `${E}/event-airport-transfers`,
    text: { en: "Family flying in for a wedding? See [wedding guests from abroad](services/event-transportation/wedding-transport/guests-from-abroad).", ar: "أهل قادمون لحضور زفاف؟ راجع [ضيوف الزفاف من الخارج](services/event-transportation/wedding-transport/guests-from-abroad)." },
    targets: [ABROAD],
  },
  {
    path: `${S}/group-transportation/van-and-minibus`,
    text: { en: "Moving wedding guests? See the [wedding guest shuttle](services/event-transportation/wedding-transport/wedding-guest-shuttle).", ar: "تنقل ضيوف زفاف؟ راجع [نقل ضيوف الزفاف](services/event-transportation/wedding-transport/wedding-guest-shuttle)." },
    targets: [SHUTTLE],
  },
  {
    path: `${L}/luxury-suv`,
    text: { en: "Booking an SUV for a bride? See the [bridal car with driver](services/event-transportation/wedding-transport/bridal-car).", ar: "تحجز سيارة دفع رباعي للعروس؟ راجع [سيارة العروس مع سائق](services/event-transportation/wedding-transport/bridal-car)." },
    targets: [BRIDAL],
  },
];

export function applyVipWedding(pages: ServicePage[]) {
  const get = (path: string) => {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`vip-wedding-2026-12-17: unknown page ${path}`);
    return p;
  };
  for (const h of hubCopy) {
    const p = get(h.path);
    for (const l of ["en", "ar"] as Locale[]) Object.assign(p.copy[l], h.copy[l]);
    p.updated = U;
  }
  for (const h of hubSections) {
    const p = get(h.path);
    for (const l of ["en", "ar"] as Locale[]) p.copy[l].sections.splice(1, 0, h.section[l]);
    for (const t of NEW) if (h.section.en.list?.some((x) => x.includes(t)) && !p.related.includes(t)) p.related.push(t);
  }
  for (const a of links) {
    const p = get(a.path);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[secs.length - 1];
      if (!s) throw new Error(`vip-wedding-2026-12-17: no section on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const t of a.targets) if (!p.related.includes(t)) p.related.push(t);
  }
}
