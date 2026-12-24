import type { Locale } from "@/i18n/routing";
import type { Copy, Section, ServicePage } from "../types";
import { CARS, HT, HYDRAULIC, SATHA } from "./shared";
import { CARS_RIYADH_JEDDAH } from "../pass4-2026-12-14";

/**
 * Luxury and exotic car recovery category (owner brief 2026-12-20). Research: docs/luxury-recovery/.
 *  - Main page: luxury, sports and supercar recovery and transport; explains half-down, full-down and enclosed methods.
 *  - Enclosed page: "سطحة مغلقة" has its own Saudi autocomplete demand by city (Jeddah, Riyadh, Dammam, Abha, Tabuk,
 *    "جدة الرياض", "معارض القادسية"), so it is a separate intent from the hydraulic flatbed.
 *  - Not built (no separate demand, would duplicate the main page): sports-car-recovery, supercar-transportation,
 *    luxury-car-towing, brand pages, city pages. Hydraulic flatbed already has its own page (hydraulic-satha), which gains
 *    the half-down section here instead of a second, competing URL.
 * RideSaudi arranges the job through independent recovery partners: no fleet, insurance, 24/7 or specialist claims.
 */
export const LUX = `${HT}/luxury-car-recovery`;
export const ENCLOSED = `${LUX}/enclosed-car-transport`;
export const LUX_SERVICE = "luxury_car_recovery";
const U = "2026-12-20";

const page = (path: string, parent: string, related: string[], en: Copy, ar: Copy): ServicePage => ({
  path, parent, variant: "prestige", service: "heavy", heavyService: LUX_SERVICE, related, updated: U, copy: { en, ar },
});

/* ============================================================== main page */

const luxEn: Copy = {
  nav: "Luxury Car Recovery",
  title: "Luxury & Exotic Car Recovery in Saudi Arabia",
  description: "Recovery and transport for luxury, sports and exotic cars in Saudi Arabia: hydraulic half-down, full-down or fully enclosed carrier. Request a quote.",
  h1: "Luxury & Exotic Car Recovery Across Saudi Arabia",
  eyebrow: "Luxury, sports & supercars",
  answer: "Luxury, sports and exotic cars should travel on a deck, not on their wheels. RideSaudi arranges a hydraulic half-down or full-down recovery truck, or a fully enclosed carrier, through independent recovery partners in Saudi Arabia. The method is matched to your car's clearance, condition and route, and the truck, price and date are confirmed before anything moves.",
  summary: "Hydraulic half-down, full-down and enclosed transport for luxury, sports and exotic cars, matched to clearance and condition.",
  sections: [
    {
      h: "Which recovery method does a luxury or exotic car need?",
      p: [
        "Three things decide it: how low the car sits, whether it can drive onto a deck by itself, and how far and how exposed the trip is. A Range Rover with a flat tyre, a Ferrari with a 9 cm front lip and a classic Rolls-Royce going from Riyadh to Jeddah need three different trucks.",
        "In practice the choice comes down to three methods. Half-down and full-down are both open hydraulic flatbeds that differ in how far the deck comes down; enclosed is a different vehicle altogether, a closed box that protects the car on the road. The sections below explain each one, and the table compares them side by side.",
      ],
    },
    {
      h: "Hydraulic half-down recovery (tilt-and-slide, نص هيدروليك)",
      p: [
        "A half-down truck has a deck that slides back on hydraulic rams and tilts until its rear edge rests on the road. In Saudi Arabia drivers call it نص هيدروليك or نص نزول: the deck reaches the ground at one end but stays inclined. Hydraulic cylinders do both movements smoothly, so there is no drop or jolt when the car comes up, and a winch pulls a car that cannot drive.",
        "It suits most luxury saloons and SUVs: an S-Class, a BMW 7 Series, a Range Rover or a G-Class that has broken down, has a flat or will not start. Because the deck is still angled, it is not the right truck for a very low front end. Before booking, measure the gap under the front bumper and look at how far the nose overhangs the front wheels; a long, low overhang is what scrapes first.",
      ],
      list: [
        "Best for: luxury saloons and SUVs with normal clearance, and cars with air suspension still at normal height",
        "Ask for full-down instead if: the front lip sits only a few centimetres from the road, or the suspension has dropped",
        "Safety points: car aligned straight with the deck, steering unlocked, winch on the towing eye only, never on suspension parts",
      ],
    },
    {
      h: "Hydraulic full-down recovery (فل داون) for low cars and supercars",
      p: [
        "On a full-down truck the whole deck, not only its tail, comes down almost flat to the road. The car is loaded at the shallowest angle any recovery truck offers, which is why full-down is the usual answer for Lamborghini, Ferrari, McLaren, Audi R8, Porsche 911 GT models, lowered cars and anything with a splitter or low exhaust. Search terms in Saudi Arabia are سطحة فل داون and سطحة هيدروليك فل داون.",
        "Compared with conventional towing, nothing touches the road during the trip: a wheel-lift or dolly tow keeps two wheels turning, which can harm all-wheel-drive and many automatic and electric drivetrains, and it lifts the car by the front where low bodywork is most fragile. On the deck the car is held by soft straps over the tyres, not chains through the wheels.",
        "Unloading is the reverse and needs the same care: the deck lowers fully before the car rolls off, and a second person watches the nose and the rear diffuser. If the car has a front-axle lift system and it still works, raise it before loading.",
      ],
    },
    {
      h: "Fully enclosed car transport: not the same as a hydraulic flatbed",
      p: [
        "An enclosed carrier (سطحة مغلقة) is a closed box truck or trailer. The car rides inside, out of the sun, sand, rain and stone chips of a long highway, and out of sight. A hydraulic flatbed, half-down or full-down, is open: it is designed for loading a car that cannot drive, not for shielding it over hundreds of kilometres.",
        "Enclosed transport makes sense for long intercity runs, classic and collectible cars, new cars delivered from a showroom, cars going to a show or a private collection, and owners who do not want the car seen on the road. Loading is usually by a hydraulic tail-lift platform or by long, shallow ramps. Units are fewer than open trucks, so plan ahead. The full picture is on the [enclosed car transport page](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport).",
      ],
    },
    {
      h: "Why an expensive car should not be towed on its wheels",
      p: [
        "Towing with two wheels on the road is quick and cheap, and it is the wrong method for most high-value cars. Many all-wheel-drive systems must not turn with one axle stopped. Electric and hybrid cars can generate current when their driven wheels turn. Long front overhangs and air dams hit the boom of a wheel-lift. And the car's own owner's manual often names the approved transport method; when it does, that is what the partner is asked to follow.",
        "For a car stuck in a low basement, the safe sequence is usually a short move to street level with wheel skates or a low-profile lift, then the hydraulic deck. Send the entrance height and a photo so this is planned before the truck arrives. For everyday cars the ordinary [car recovery truck](services/recovery-heavy-transport/satha-car-recovery) remains the simpler option.",
      ],
    },
    {
      h: "How the car is secured, recorded and handed over",
      p: [
        "Ask for the same routine on every job, whatever the truck. Before loading, record the car: a walk-around video with the date, close-ups of wheels, splitter and any existing marks, and the mileage. During loading, the person guiding watches the clearance at the deck tip; for a car that runs, it is driven on slowly in a low gear, and air suspension is set to its highest or transport mode if the car offers one.",
        "On the deck, wheel straps or wheel nets go over the tyres and attach to the deck rails, so nothing pulls on the suspension or the body. At delivery, repeat the walk-around before signing. If something is not right, note it on the spot with photos; it is far harder to raise later.",
      ],
    },
    {
      h: "What decides the price of luxury car recovery",
      p: [
        "No fixed price is published, because three luxury jobs rarely cost the same. The type of truck matters most: an enclosed carrier costs more than a full-down flatbed, which costs more than a half-down. Distance and whether the truck has to come from another city come next, then access (basement, villa gate, showroom floor), the car's condition and the date. A flexible pickup day can bring the price down. You receive one written price for your car and route before a truck is sent.",
      ],
    },
    {
      h: "What RideSaudi does and does not promise",
      p: [
        "RideSaudi takes your request, chooses the suitable method with you and arranges an independent recovery partner whose truck fits the job. RideSaudi does not own recovery trucks or employ the drivers. Availability of half-down, full-down and enclosed trucks depends on the city and the date, and it is confirmed with the quotation, never assumed.",
        "Insurance cover during loading and transport is not promised on this website. Ask the partner, before you accept the price, what cover applies and get the answer in writing, and check what your own motor policy covers. If no suitable truck is available for your date, you are told so rather than sent a different one.",
      ],
    },
  ],
  table: {
    h: "Half-down, full-down or enclosed: which one for your car?",
    head: ["Method", "How the deck loads", "Typical cars", "Protection on the road", "Plan ahead?"],
    rows: [
      ["Hydraulic half-down (نص هيدروليك)", "Slides back and tilts; tail touches the road, deck stays angled", "Luxury saloons and SUVs with normal clearance", "Open deck", "Usually same day in main cities, subject to availability"],
      ["Hydraulic full-down (فل داون)", "Whole deck lowers almost flat to the road", "Supercars, sports cars, lowered cars, sunk air suspension", "Open deck", "Fewer trucks; ask early"],
      ["Fully enclosed carrier (سطحة مغلقة)", "Inside a closed body; tail-lift platform or long ramps", "Classics, collectibles, new and high-value cars on long trips", "Closed: sun, sand, rain, stone chips, privacy", "Book in advance; limited units"],
    ],
  },
  checklist: {
    h: "What to send for an accurate luxury recovery quote",
    items: [
      "Make, model and year, plus any lowering, body kit or splitter",
      "Condition: runs, will not start, accident damage or mechanical failure",
      "A side photo showing the gap under the front bumper",
      "Pickup pin and destination, and the entrance height if it is in a basement",
      "Your preferred method, or ask us to recommend one",
      "Pickup date and whether it is flexible",
    ],
  },
  faqs: [
    { q: "What is the difference between half-down and full-down recovery trucks?", a: "Both are hydraulic flatbeds. On a half-down truck the deck tilts until its tail touches the road but stays inclined; on a full-down truck the whole deck comes almost flat to the ground, giving the shallowest loading angle for very low cars." },
    { q: "Which truck should carry a Lamborghini, Ferrari or McLaren?", a: "A full-down hydraulic flatbed for short recoveries, or a fully enclosed carrier for long trips. Send the model and a side photo of the front bumper so the loading angle can be checked." },
    { q: "Is enclosed transport the same as a hydraulic flatbed?", a: "No. A hydraulic flatbed is an open deck built to load cars that cannot drive. An enclosed carrier is a closed body that protects the car from weather, sand and road debris on the way." },
    { q: "Can you move a Rolls-Royce, Bentley or G-Class that will not start?", a: "Yes, if a suitable truck is available for your city and date. A half-down truck with a winch usually suits these cars; tell us the model and fault so the partner brings the right equipment." },
    { q: "Does RideSaudi own the recovery trucks?", a: "No. RideSaudi arranges the job through independent recovery partners and confirms the truck type, price and date with you before anything is sent." },
    { q: "Is my car insured during luxury car transport?", a: "Cover is not promised on this website. Ask the partner what applies during loading and transport, get it in writing before you accept, and check your own motor policy." },
    { q: "Do you cover luxury car recovery outside Riyadh, Jeddah and Dammam?", a: "Requests are accepted across Saudi Arabia, including Makkah, Madinah, Taif, Abha, Tabuk, AlUla, Yanbu and NEOM. Away from the main cities the truck may travel from further, which affects time and price." },
    { q: "Can a dealership or rental company send several luxury cars at once?", a: "Yes. Send one list with each car's model, condition, pickup and destination; cars on the same route can be planned together where an enclosed or multi-car truck allows." },
    { q: "How much does luxury car recovery cost in Saudi Arabia?", a: "It is quoted per job from the truck type, distance, access, the car's condition and the date. Enclosed costs more than full-down, and full-down more than half-down." },
  ],
};

const luxAr: Copy = {
  nav: "سطحة السيارات الفاخرة",
  title: "سطحة سيارات فاخرة ورياضية هيدروليك ومغلقة",
  description: "نقل وسحب السيارات الفاخرة والرياضية والسوبر كار في السعودية بسطحة هيدروليك نص نزول أو فل داون أو سطحة مغلقة. أرسل بيانات سيارتك لعرض سعر.",
  h1: "سطحة السيارات الفاخرة والرياضية في السعودية",
  eyebrow: "فاخرة · رياضية · سوبر كار",
  answer: "السيارة الفاخرة أو الرياضية تُنقل فوق السطحة لا على كفراتها. ترتب لك RideSaudi سطحة هيدروليك نص نزول أو فل داون أو سطحة مغلقة بالكامل عبر شركاء نقل مستقلين في السعودية، ونختار الطريقة حسب ارتفاع سيارتك وحالتها والمسافة، ويتأكد نوع السطحة والسعر والموعد قبل أي تحرك.",
  summary: "سطحة نص هيدروليك وفل داون ومغلقة للسيارات الفاخرة والرياضية والسوبر كار حسب ارتفاعها وحالتها.",
  sections: [
    {
      h: "أي سطحة تحتاجها سيارتك الفاخرة أو الرياضية؟",
      p: [
        "ثلاثة أمور تحدد الجواب: كم ترتفع السيارة عن الأرض، وهل تستطيع الصعود بنفسها، وكم طول المشوار وما تتعرض له في الطريق. رنج روفر كفرها مبنشر، وفيراري صدامها الأمامي قريب جدًا من الأرض، ورولز رويس كلاسيكية مسافرة من الرياض إلى جدة؛ كل واحدة منها تحتاج سطحة مختلفة.",
        "عمليًا الاختيار بين ثلاث طرق: النص هيدروليك والفل داون كلاهما سطحة مكشوفة يختلفان في مقدار نزول الصندوق، أما السطحة المغلقة فمركبة مختلفة تمامًا، صندوق مقفل يحمي السيارة طوال الطريق. تجد شرح كل طريقة في الأقسام التالية، والمقارنة بينها في الجدول.",
      ],
    },
    {
      h: "سطحة نص هيدروليك (نص نزول)",
      p: [
        "في السطحة النص هيدروليك ينزلق الصندوق للخلف بمكابس هيدروليكية ثم يميل حتى تلمس مؤخرته الأرض، لكنه يبقى مائلًا. المكابس تحرك الصندوق بنعومة فلا تحصل خبطة أثناء الصعود، والونش يسحب السيارة التي لا تشتغل.",
        "تناسب أغلب السيارات الفاخرة بارتفاعها المعتاد: مرسيدس الفئة S، وبي إم دبليو الفئة السابعة، ورنج روفر، وجي كلاس إذا تعطلت أو بنشرت أو لم تشتغل. ولأن الصندوق يبقى مائلًا فهي لا تناسب المقدمة المنخفضة جدًا. قبل الطلب قِس المسافة تحت الصدام الأمامي، وانظر كم تمتد المقدمة أمام الكفرات الأمامية، فالمقدمة الطويلة المنخفضة هي أول ما يحتك.",
      ],
      list: [
        "الأنسب لـ: السيدان والجيب الفاخرة بارتفاع عادي، وسيارات التعليق الهوائي إذا بقيت على ارتفاعها",
        "اطلب فل داون بدلها إذا: كان الصدام الأمامي على بعد سنتيمترات قليلة من الأرض أو نزل التعليق",
        "للسلامة: السيارة على خط مستقيم مع الصندوق، والدركسون مفتوح، والونش في حلقة السحب فقط لا في قطع التعليق",
      ],
    },
    {
      h: "سطحة هيدروليك فل داون للسيارات المنخفضة والسوبر كار",
      p: [
        "في السطحة الفل داون ينزل الصندوق كله، لا مؤخرته فقط، حتى يقارب مستوى الأرض، فتصعد السيارة بأقل زاوية ممكنة في أي سطحة. لهذا هي الخيار المعتاد للامبورغيني وفيراري وماكلارين وأودي R8 وبورش 911 بنسخها الرياضية والسيارات المنزّلة وكل سيارة فيها سبويلر أمامي أو شكمان منخفض.",
        "وبالمقارنة مع السحب التقليدي لا يلمس أي كفر الأرض طوال المشوار. السحب بالونش أو العربة يترك كفرين يدوران، وهذا قد يضر أنظمة الدفع الرباعي وكثيرًا من القيرات الأوتوماتيك والسيارات الكهربائية، كما يرفع السيارة من مقدمتها حيث يكون الهيكل المنخفض أضعف ما يكون. أما فوق السطحة فتُثبت السيارة بأحزمة قماشية فوق الكفرات، لا بسلاسل داخل الجنوط.",
        "والتنزيل عكس التحميل ويحتاج العناية نفسها: ينزل الصندوق كاملًا قبل أن تتحرك السيارة، وشخص ثانٍ يراقب المقدمة والدفيوزر الخلفي. وإذا كانت في السيارة خاصية رفع المقدمة وما زالت تعمل فارفعها قبل التحميل.",
      ],
    },
    {
      h: "السطحة المغلقة بالكامل: ليست مثل السطحة الهيدروليك",
      p: [
        "السطحة المغلقة شاحنة أو مقطورة بصندوق مقفل، تسافر السيارة داخله بعيدًا عن الشمس والرمل والمطر وحصى الطريق، وبعيدًا عن الأنظار. أما السطحة الهيدروليك، نص نزول كانت أو فل داون، فمكشوفة؛ صُممت لتحميل سيارة لا تمشي، لا لحمايتها على طريق طوله مئات الكيلومترات.",
        "تستحق السطحة المغلقة في المشاوير الطويلة بين المدن، وللسيارات الكلاسيكية والنادرة، والسيارات الجديدة الخارجة من المعرض، والسيارات المتجهة إلى معرض أو مجموعة خاصة، ولمن لا يريد أن تُرى سيارته في الطريق. يكون التحميل غالبًا بمنصة رفع هيدروليكية خلفية أو بمنحدرات طويلة قليلة الميل. وعددها أقل من السطحات المكشوفة فاحجز مبكرًا. التفاصيل كاملة في صفحة [السطحة المغلقة لنقل السيارات](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport).",
      ],
    },
    {
      h: "لماذا لا تُسحب السيارة الغالية على كفراتها؟",
      p: [
        "السحب وكفران على الأرض سريع ورخيص، لكنه الطريقة الخطأ لأغلب السيارات الغالية. كثير من أنظمة الدفع الرباعي لا يصح أن تدور فيها كفرات محور والآخر واقف، والسيارات الكهربائية والهجينة قد تولد تيارًا إذا دارت عجلات الدفع، والمقدمة الطويلة والسبويلر يصطدمان بذراع الونش. وكثيرًا ما يحدد دليل المالك طريقة النقل المعتمدة، وحين يحددها نطلب من الشريك الالتزام بها.",
        "وإذا كانت السيارة في قبو منخفض فالترتيب الآمن عادة نقلها مسافة قصيرة إلى مستوى الشارع بعجلات نقل أو رافعة منخفضة، ثم تحميلها على الصندوق الهيدروليك. أرسل ارتفاع المدخل وصورة له ليُخطط لهذا قبل وصول السطحة. أما السيارات العادية فتكفيها [سطحة نقل السيارات العادية](services/recovery-heavy-transport/satha-car-recovery).",
      ],
    },
    {
      h: "تثبيت السيارة وتوثيق حالتها وتسليمها",
      p: [
        "اطلب الإجراء نفسه في كل مشوار مهما كانت السطحة. قبل التحميل وثّق حالة السيارة: فيديو تلف حولها فيه التاريخ، وصور قريبة للجنوط والسبويلر وأي خدوش موجودة، وقراءة العداد. وأثناء التحميل يراقب الموجّه المسافة عند طرف الصندوق؛ والسيارة الشغالة تصعد ببطء على قير منخفض، ويُرفع التعليق الهوائي لأعلى وضع أو وضع النقل إن وُجد.",
        "وفوق الصندوق توضع أحزمة أو شبك الكفرات فوق الكفرات وتُربط بقضبان الصندوق، فلا يشد شيء على التعليق أو الهيكل. وعند الاستلام كرر الجولة حول السيارة قبل التوقيع، وإذا لاحظت شيئًا فسجّله في مكانه بالصور، فالاعتراض بعد ذلك أصعب بكثير.",
      ],
    },
    {
      h: "كم سعر سطحة السيارات الفاخرة؟",
      p: [
        "لا ننشر سعرًا ثابتًا، لأن مشوارين لسيارتين فاخرتين نادرًا ما يتساويان. نوع السطحة أهم عامل: المغلقة أغلى من الفل داون، والفل داون أغلى من النص هيدروليك. بعدها المسافة، وهل تأتي السطحة من مدينة أخرى، ثم سهولة الوصول (قبو أو بوابة فيلا أو صالة معرض)، وحالة السيارة والموعد. والموعد المرن قد يخفض السعر. ويصلك سعر واحد مكتوب لسيارتك ومشوارك قبل إرسال السطحة.",
      ],
    },
    {
      h: "ما الذي تلتزم به RideSaudi وما لا تعد به",
      p: [
        "تستقبل RideSaudi طلبك، وتختار معك الطريقة المناسبة، وترتب شريك نقل مستقلًا تناسب سطحته المهمة. لا تملك RideSaudi سطحات ولا توظف السائقين. وتوفر النص هيدروليك والفل داون والمغلقة يختلف حسب المدينة والموعد، ويتأكد مع عرض السعر ولا يُفترض مسبقًا.",
        "لا يعد هذا الموقع بتغطية تأمينية أثناء التحميل والنقل. اسأل الشريك قبل قبول السعر عن التغطية المطبقة واطلب الجواب مكتوبًا، وراجع ما تغطيه وثيقة تأمين سيارتك. وإذا لم تتوفر سطحة مناسبة لموعدك نخبرك بذلك بدل إرسال سطحة غير مناسبة.",
      ],
    },
  ],
  table: {
    h: "نص هيدروليك أم فل داون أم مغلقة: أيها لسيارتك؟",
    head: ["الطريقة", "طريقة التحميل", "السيارات المناسبة", "الحماية في الطريق", "هل تحتاج حجزًا مبكرًا؟"],
    rows: [
      ["سطحة نص هيدروليك", "ينزلق الصندوق ويميل؛ مؤخرته على الأرض ويبقى مائلًا", "السيدان والجيب الفاخرة بارتفاع عادي", "مكشوفة", "غالبًا في اليوم نفسه بالمدن الرئيسية حسب التوفر"],
      ["سطحة فل داون", "ينزل الصندوق كله حتى يقارب مستوى الأرض", "السوبر كار والرياضية والمنزّلة والتعليق الهوائي النازل", "مكشوفة", "أقل عددًا؛ اطلبها مبكرًا"],
      ["سطحة مغلقة بالكامل", "داخل صندوق مقفل؛ منصة رفع خلفية أو منحدرات طويلة", "الكلاسيكية والنادرة والجديدة والغالية في المشاوير الطويلة", "مقفلة: شمس ورمل ومطر وحصى وخصوصية", "احجز مسبقًا؛ العدد محدود"],
    ],
  },
  checklist: {
    h: "ما الذي ترسله لعرض سعر دقيق",
    items: [
      "الماركة والموديل وسنة الصنع، وأي تنزيل أو بودي كت أو سبويلر",
      "الحالة: تشتغل، لا تشتغل، مصدومة، أو عطل ميكانيكي",
      "صورة جانبية تبين المسافة تحت الصدام الأمامي",
      "لوكيشن الاستلام والوجهة، وارتفاع المدخل إن كانت في قبو",
      "الطريقة التي تفضلها، أو اطلب منا الترشيح",
      "موعد الاستلام وهل هو مرن",
    ],
  },
  faqs: [
    { q: "ما الفرق بين السطحة النص هيدروليك والفل داون؟", a: "كلتاهما سطحة هيدروليك. في النص هيدروليك يميل الصندوق حتى تلمس مؤخرته الأرض ويبقى مائلًا، وفي الفل داون ينزل الصندوق كله حتى يقارب الأرض فتكون زاوية الصعود أقل ما يمكن للسيارات المنخفضة جدًا." },
    { q: "أي سطحة تنقل لامبورغيني أو فيراري أو ماكلارين؟", a: "سطحة هيدروليك فل داون للمشاوير القصيرة، أو سطحة مغلقة للمشاوير الطويلة. أرسل الموديل وصورة جانبية للصدام الأمامي لنتأكد من زاوية التحميل." },
    { q: "هل السطحة المغلقة هي نفسها السطحة الهيدروليك؟", a: "لا. السطحة الهيدروليك صندوق مكشوف مصمم لتحميل السيارة التي لا تمشي، أما المغلقة فصندوق مقفل يحمي السيارة من الشمس والرمل وحصى الطريق أثناء السفر." },
    { q: "هل تنقلون رولز رويس أو بنتلي أو جي كلاس لا تشتغل؟", a: "نعم إذا توفرت سطحة مناسبة في مدينتك وموعدك. السطحة النص هيدروليك مع الونش تناسب هذه السيارات غالبًا؛ أخبرنا بالموديل والعطل ليأتي الشريك بالمعدات الصحيحة." },
    { q: "هل تملك RideSaudi السطحات؟", a: "لا. ترتب RideSaudi المهمة عبر شركاء نقل مستقلين، وتؤكد معك نوع السطحة والسعر والموعد قبل إرسال أي شيء." },
    { q: "هل سيارتي مؤمّنة أثناء النقل؟", a: "لا يعد هذا الموقع بتغطية تأمينية. اسأل الشريك عن التغطية أثناء التحميل والنقل واطلبها مكتوبة قبل القبول، وراجع وثيقة تأمين سيارتك." },
    { q: "هل تخدمون خارج الرياض وجدة والدمام؟", a: "نستقبل الطلبات من كل المملكة، ومنها مكة والمدينة والطائف وأبها وتبوك والعلا وينبع ونيوم. وبعيدًا عن المدن الرئيسية قد تأتي السطحة من مسافة أبعد، فيتأثر الوقت والسعر." },
    { q: "هل يستطيع معرض سيارات أو شركة تأجير نقل عدة سيارات فاخرة معًا؟", a: "نعم. أرسل قائمة واحدة فيها موديل كل سيارة وحالتها ومكان الاستلام والوجهة، وتُجمع السيارات المتجهة لنفس الطريق متى سمحت سطحة مغلقة أو ناقلة متعددة." },
    { q: "كم سعر سطحة السيارات الفاخرة في السعودية؟", a: "يُسعّر كل مشوار حسب نوع السطحة والمسافة وسهولة الوصول وحالة السيارة والموعد. المغلقة أغلى من الفل داون، والفل داون أغلى من النص هيدروليك." },
  ],
};

/* ============================================================== enclosed page */

const encEn: Copy = {
  nav: "Enclosed Car Transport",
  title: "Enclosed Car Transport in Saudi Arabia",
  description: "Fully enclosed car transport between Riyadh, Jeddah, Dammam and other Saudi cities for supercars, classics and new cars. How it works; request a quote.",
  h1: "Enclosed Car Transport in Saudi Arabia",
  eyebrow: "Closed carrier · سطحة مغلقة",
  answer: "Enclosed car transport carries a car inside a closed truck body or trailer, protected from sun, sand, rain and stone chips and hidden from view. It suits supercars, classics, new showroom cars and long intercity trips such as Riyadh to Jeddah. RideSaudi arranges enclosed carriers through independent partners; units are limited, so the date is confirmed with the price.",
  summary: "A closed carrier for supercars, classics and new cars on long Saudi routes: protection from sun, sand and road debris.",
  sections: [
    {
      h: "What is enclosed car transport, and how is it different from a flatbed?",
      p: [
        "An enclosed carrier, called سطحة مغلقة or سطحة مقفلة in Saudi Arabia, is a truck or trailer with a closed body. The car is loaded inside and the doors are shut for the whole trip. An open hydraulic flatbed, whether half-down or full-down, is built to pick up a car that cannot drive; once the car is on it, it is exposed to everything the road throws at it.",
        "So the two answer different questions. A flatbed answers 'how do I get this car off the road safely?'. An enclosed carrier answers 'how does this car arrive exactly as it left, after 400 or 900 km?'. For a car that has just broken down in town, the right truck is usually a [hydraulic full-down or half-down recovery truck](services/recovery-heavy-transport/luxury-car-recovery); for a long planned move, enclosed is the premium choice.",
      ],
    },
    {
      h: "When is an enclosed carrier worth it?",
      p: [
        "Enclosed costs more than open transport, so it is worth matching to the car and the trip rather than asking for it by default.",
      ],
      list: [
        "Supercars and sports cars with paint protection film or fresh paint that stone chips would mark",
        "Classic and collectible cars, where originality of paint and trim is the value",
        "New cars delivered from a showroom or importer that must arrive with zero kilometres of road wear",
        "Cars going to a show, a photo shoot or a private collection",
        "Long desert legs in summer, or a trip through sand and dust",
        "Owners who prefer that the car is not seen or photographed on the highway",
      ],
    },
    {
      h: "Types of enclosed carrier and how the car is loaded",
      p: [
        "Enclosed carriers range from a single-car box truck to a trailer that takes two or more cars on separate decks. Some are hard-sided; others use a strong curtain side (in local terms a سطحة شراع). Hard sides protect best against impacts and dust; curtain sides are lighter and easier to load from the side.",
        "Loading is by a hydraulic tail-lift platform that lowers to the road, or by long aluminium ramps. For a low car, a tail lift is the gentler option because the car never has to climb. Inside, the car is strapped over its tyres to rails in the floor, exactly as on an open deck, and soft wheel chocks stop it rolling. If your car cannot drive, say so: not every enclosed unit has a winch.",
      ],
    },
    {
      h: "Main enclosed routes: Riyadh, Jeddah, Dammam and beyond",
      p: [
        "Most enclosed requests are between the three largest cities: Riyadh to Jeddah is about 955 km and Riyadh to Dammam about 410 km. Searches such as سطحة مغلقة جدة الرياض show this is the busiest corridor; the route itself, timing and the choice between a shared and a dedicated truck are covered in [car transport from Riyadh to Jeddah](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
        "Requests for Makkah, Madinah, Taif, Abha, Tabuk, AlUla, Yanbu and NEOM are accepted too. On these routes the enclosed truck usually starts in Riyadh, Jeddah or Dammam, so the trip is planned rather than same-day, and mountain roads around Taif and Abha can affect which carrier is used. For open transport on the same routes see [car transport between cities](services/recovery-heavy-transport/car-transport-between-cities).",
      ],
    },
    {
      h: "Showrooms, villas, basements: planning pickup and delivery",
      p: [
        "An enclosed truck is taller and longer than a flatbed. Before booking, check three things at both ends: the height of any gate, bridge or car-park entrance the truck must pass, a straight, level strip long enough for the tail lift or ramps, and whether the street allows a large truck to stop. For a showroom, agree the delivery hour with the site manager; for a compound or private estate, arrange the gate pass in advance.",
        "If the car is in a basement, it is usually brought up to street level first. Send a photo of the entrance and its height so the partner can plan it.",
      ],
    },
    {
      h: "Booking ahead and what affects the enclosed transport price",
      p: [
        "Enclosed units are fewer than open trucks, so give as much notice as you can and, if possible, a two- or three-day pickup window. The price depends on the distance, a dedicated truck or a shared one, the type of carrier, whether the car runs, access at both ends and the date. No fixed fare is published; you receive one written price, with the carrier type and pickup window, before you decide.",
        "RideSaudi arranges the carrier through an independent partner and does not own the trucks. Ask the partner what insurance cover applies during the trip, and get it in writing, before you accept.",
      ],
    },
  ],
  table: {
    h: "Enclosed carrier, open full-down flatbed or open multi-car carrier?",
    head: ["Option", "Protection", "Best for", "Watch out for"],
    rows: [
      ["Enclosed carrier", "Closed body: weather, sand, stone chips, privacy", "Supercars, classics, new cars, long routes", "Limited units; needs notice and room for the truck"],
      ["Open full-down flatbed", "Open deck, car strapped on its tyres", "Low cars that cannot drive; short and medium trips", "Exposed to sun and debris on long highways"],
      ["Open multi-car carrier", "Open, shared with other cars", "Everyday cars where cost matters most", "Steep ramps: not for low or high-value cars"],
    ],
  },
  checklist: {
    h: "What to send for an enclosed transport quote",
    items: [
      "Make, model and year, and whether the car runs",
      "Pickup and delivery addresses, with any gate or entrance height",
      "Preferred date and how flexible it is",
      "Whether the car has paint protection film, a low front lip or a nose lift",
      "Dedicated truck, or happy to share with another car",
    ],
  },
  faqs: [
    { q: "What is a سطحة مغلقة?", a: "It is the Saudi term for an enclosed car carrier: a truck or trailer with a closed body that carries the car inside, protected from weather and road debris." },
    { q: "Is enclosed car transport available from Riyadh to Jeddah?", a: "It is the most requested enclosed route. Availability depends on the date and is confirmed with the quotation; a flexible pickup window makes it easier to place the car." },
    { q: "Can a non-running car go in an enclosed carrier?", a: "Often, but not always: the carrier needs a winch or a tail-lift platform. Tell us the car does not run so a suitable unit is chosen." },
    { q: "Is an enclosed carrier better than a full-down flatbed for a supercar?", a: "For a long trip, yes, because the car is protected all the way. For a short recovery after a breakdown, a full-down flatbed is quicker to arrange and loads at a lower angle." },
    { q: "How far in advance should I book enclosed car transport?", a: "As early as you can. Enclosed units are limited, so a few days' notice and a flexible pickup window give the best chance of the date you want." },
    { q: "Can a showroom send new cars by enclosed carrier?", a: "Yes. Send the list of cars, both addresses and the delivery window; multi-car enclosed trailers can be used where the cars share a route." },
    { q: "Does enclosed transport include insurance?", a: "This website does not promise cover. Ask the partner what applies during the trip and get it in writing before you accept the price." },
  ],
};

const encAr: Copy = {
  nav: "سطحة مغلقة",
  title: "سطحة مغلقة لنقل السيارات الفاخرة بين المدن",
  description: "سطحة مغلقة لنقل السيارات الفاخرة والسوبر كار والكلاسيكية والجديدة بين الرياض وجدة والدمام وباقي المدن. كيف تعمل وما الذي يحدد السعر.",
  h1: "سطحة مغلقة لنقل السيارات في السعودية",
  eyebrow: "سطحة مغلقة · سطحة مقفلة",
  answer: "السطحة المغلقة تنقل السيارة داخل صندوق شاحنة أو مقطورة مقفل، فتحميها من الشمس والرمل والمطر وحصى الطريق وتخفيها عن الأنظار. تناسب السوبر كار والكلاسيكية والسيارات الجديدة من المعرض والمشاوير الطويلة مثل الرياض إلى جدة. ترتبها RideSaudi عبر شركاء مستقلين، وعددها محدود فيتأكد الموعد مع السعر.",
  summary: "سطحة مقفلة للسوبر كار والكلاسيكية والسيارات الجديدة في المشاوير الطويلة: حماية من الشمس والرمل وحصى الطريق.",
  sections: [
    {
      h: "ما هي السطحة المغلقة وما الفرق بينها وبين السطحة الهيدروليك؟",
      p: [
        "السطحة المغلقة أو المقفلة شاحنة أو مقطورة بصندوق مغلق، تدخل السيارة إليه وتُقفل الأبواب طوال المشوار. أما السطحة الهيدروليك المكشوفة، نص نزول كانت أو فل داون، فهي مصممة لرفع سيارة لا تمشي، وما إن تصعد السيارة عليها حتى تتعرض لكل ما في الطريق.",
        "فكل واحدة تجيب عن سؤال مختلف. الهيدروليك تجيب: كيف أرفع السيارة من الطريق بأمان؟ والمغلقة تجيب: كيف تصل السيارة كما خرجت بعد 400 أو 900 كيلومتر؟ للسيارة التي تعطلت داخل المدينة الأنسب غالبًا [سطحة هيدروليك فل داون أو نص نزول](services/recovery-heavy-transport/luxury-car-recovery)، وللنقل الطويل المخطط له فالمغلقة هي الخيار المميز.",
      ],
    },
    {
      h: "متى تستحق السطحة المغلقة؟",
      p: [
        "المغلقة أغلى من المكشوفة، فالأفضل أن تختارها حسب السيارة والمشوار لا أن تطلبها في كل مرة.",
      ],
      list: [
        "السوبر كار والرياضية المغطاة بفيلم حماية أو بدهان جديد قد يتأثر بالحصى",
        "السيارات الكلاسيكية والنادرة التي قيمتها في أصالة دهانها وتفاصيلها",
        "السيارات الجديدة من المعرض أو الوكيل التي يجب أن تصل دون أي أثر للطريق",
        "السيارات المتجهة إلى معرض أو تصوير أو مجموعة خاصة",
        "المشاوير الصحراوية الطويلة في الصيف، أو الطرق التي فيها رمل وغبار",
        "من يفضل ألا تُرى سيارته أو تُصوّر على الطريق",
      ],
    },
    {
      h: "أنواع السطحات المغلقة وطريقة تحميل السيارة",
      p: [
        "تتراوح السطحات المغلقة من شاحنة بصندوق يتسع لسيارة واحدة إلى مقطورة تحمل سيارتين أو أكثر على طابقين. بعضها بجوانب صلبة، وبعضها بجوانب من قماش متين تُعرف محليًا بالسطحة الشراع. الجوانب الصلبة أفضل حماية من الصدمات والغبار، والشراع أخف وأسهل في التحميل من الجانب.",
        "يكون التحميل بمنصة رفع هيدروليكية خلفية تنزل حتى الأرض، أو بمنحدرات ألمنيوم طويلة. وللسيارة المنخفضة فالمنصة أرفق لأن السيارة لا تحتاج إلى الصعود أصلًا. وفي الداخل تُربط السيارة بأحزمة فوق الكفرات إلى قضبان في الأرضية كما في السطحة المكشوفة، وتمنعها مصدات الكفرات من الحركة. وإذا كانت سيارتك لا تمشي فأخبرنا، فليست كل سطحة مغلقة مزودة بونش.",
      ],
    },
    {
      h: "أهم مشاوير السطحة المغلقة: الرياض وجدة والدمام وما بعدها",
      p: [
        "أغلب طلبات السطحة المغلقة بين المدن الثلاث الكبرى: من الرياض إلى جدة نحو 955 كم، ومن الرياض إلى الدمام نحو 410 كم. وعمليات البحث مثل سطحة مغلقة جدة الرياض تبين أنه أكثر الطرق طلبًا، وتجد تفاصيل الطريق والمدة والفرق بين السطحة الخاصة والمشتركة في صفحة [نقل السيارات من الرياض إلى جدة](services/recovery-heavy-transport/car-transport-between-cities/riyadh-to-jeddah).",
        "ونستقبل أيضًا طلبات مكة والمدينة والطائف وأبها وتبوك والعلا وينبع ونيوم. في هذه المشاوير تنطلق السطحة المغلقة عادة من الرياض أو جدة أو الدمام، فيكون المشوار مخططًا لا في اليوم نفسه، وقد تؤثر الطرق الجبلية حول الطائف وأبها في نوع السطحة المستخدمة. وللنقل المكشوف على الطرق نفسها راجع [نقل السيارات بين المدن](services/recovery-heavy-transport/car-transport-between-cities).",
      ],
    },
    {
      h: "المعارض والفلل والأقبية: التخطيط للاستلام والتسليم",
      p: [
        "السطحة المغلقة أعلى وأطول من السطحة المكشوفة. قبل الحجز تأكد من ثلاثة أمور في الطرفين: ارتفاع أي بوابة أو جسر أو مدخل مواقف ستمر به الشاحنة، ومساحة مستوية مستقيمة تكفي للمنصة أو المنحدرات، وهل يسمح الشارع بوقوف شاحنة كبيرة. وفي المعرض اتفق على ساعة التسليم مع المسؤول، وفي الكمباوند أو القصر رتب تصريح الدخول مسبقًا.",
        "وإذا كانت السيارة في قبو فتُخرج عادة إلى مستوى الشارع أولًا. أرسل صورة المدخل وارتفاعه ليخطط الشريك لذلك.",
      ],
    },
    {
      h: "الحجز المبكر وما الذي يحدد سعر السطحة المغلقة",
      p: [
        "السطحات المغلقة أقل عددًا من المكشوفة، فأعطِ أطول مهلة ممكنة، ويفضل أن يكون موعد الاستلام مرنًا بيومين أو ثلاثة. يحدد السعر طول المسافة، وهل السطحة خاصة أم مشتركة، ونوعها، وهل السيارة تمشي، وسهولة الوصول في الطرفين، والموعد. لا ننشر سعرًا ثابتًا، ويصلك سعر واحد مكتوب مع نوع السطحة وموعد الاستلام قبل أن تقرر.",
        "ترتب RideSaudi السطحة عبر شريك مستقل ولا تملك الشاحنات. اسأل الشريك عن التغطية التأمينية أثناء المشوار واطلبها مكتوبة قبل القبول.",
      ],
    },
  ],
  table: {
    h: "سطحة مغلقة أم فل داون مكشوفة أم ناقلة سيارات مكشوفة؟",
    head: ["الخيار", "الحماية", "الأنسب لـ", "انتبه إلى"],
    rows: [
      ["سطحة مغلقة", "صندوق مقفل: الطقس والرمل والحصى والخصوصية", "السوبر كار والكلاسيكية والجديدة والمشاوير الطويلة", "عددها محدود؛ تحتاج مهلة ومساحة للشاحنة"],
      ["سطحة فل داون مكشوفة", "صندوق مكشوف والسيارة مربوطة من كفراتها", "السيارات المنخفضة التي لا تمشي؛ المشاوير القصيرة والمتوسطة", "معرضة للشمس والحصى على الطرق الطويلة"],
      ["ناقلة سيارات مكشوفة", "مكشوفة ومشتركة مع سيارات أخرى", "السيارات العادية حين يكون السعر هو الأهم", "منحدرات حادة: لا تناسب المنخفضة أو الغالية"],
    ],
  },
  checklist: {
    h: "ما الذي ترسله لعرض سعر السطحة المغلقة",
    items: [
      "الماركة والموديل وسنة الصنع، وهل السيارة تمشي",
      "عنوان الاستلام والتسليم، مع ارتفاع أي بوابة أو مدخل",
      "الموعد المفضل ومدى مرونته",
      "هل على السيارة فيلم حماية، أو صدام منخفض، أو خاصية رفع المقدمة",
      "سطحة خاصة أم لا مانع من المشاركة مع سيارة أخرى",
    ],
  },
  faqs: [
    { q: "ما معنى سطحة مغلقة؟", a: "هي شاحنة أو مقطورة بصندوق مقفل تنقل السيارة داخله، فتحميها من الطقس والرمل وحصى الطريق طوال المشوار." },
    { q: "هل تتوفر سطحة مغلقة من الرياض إلى جدة؟", a: "هو أكثر مشاوير السطحة المغلقة طلبًا. التوفر يعتمد على الموعد ويتأكد مع عرض السعر، والموعد المرن يسهل ترتيب السيارة." },
    { q: "هل تنقل السطحة المغلقة سيارة لا تشتغل؟", a: "غالبًا نعم لكن ليس دائمًا، إذ تحتاج السطحة إلى ونش أو منصة رفع خلفية. أخبرنا أن السيارة لا تشتغل لنختار سطحة مناسبة." },
    { q: "هل السطحة المغلقة أفضل من الفل داون للسوبر كار؟", a: "في المشوار الطويل نعم، لأن السيارة محمية طوال الطريق. أما بعد عطل داخل المدينة فالفل داون أسرع ترتيبًا وزاوية تحميلها أقل." },
    { q: "كم يومًا قبل الموعد أحجز السطحة المغلقة؟", a: "في أقرب وقت ممكن. عدد السطحات المغلقة محدود، فمهلة أيام قليلة وموعد استلام مرن يعطيانك أفضل فرصة للموعد الذي تريده." },
    { q: "هل يستطيع المعرض نقل سيارات جديدة بسطحة مغلقة؟", a: "نعم. أرسل قائمة السيارات والعنوانين ووقت التسليم، ويمكن استخدام مقطورة مغلقة متعددة إذا كانت السيارات على الطريق نفسه." },
    { q: "هل يشمل نقل السيارات بالسطحة المغلقة التأمين؟", a: "لا يعد هذا الموقع بتغطية تأمينية. اسأل الشريك عما يطبق أثناء المشوار واطلبه مكتوبًا قبل قبول السعر." },
  ],
};

export const luxuryPages: ServicePage[] = [
  page(LUX, HT, [ENCLOSED, HYDRAULIC, SATHA, CARS, CARS_RIYADH_JEDDAH, `${SATHA}/riyadh`, `${SATHA}/jeddah`, `${SATHA}/dammam`], luxEn, luxAr),
  page(ENCLOSED, LUX, [LUX, CARS_RIYADH_JEDDAH, CARS, HYDRAULIC], encEn, encAr),
];

/* ============================================================== extra blocks for the premium page layout */

export type LuxExtra = {
  vehicles?: { h: string; intro: string; groups: { name: string; makes: string[]; note: string }[]; caveat: string };
  coverage?: { h: string; intro: string; cities: { name: string; note: string; href?: string }[] };
  steps: { h: string; items: { t: string; d: string }[] };
};

export const luxuryExtras: Record<string, Record<Locale, LuxExtra>> = {
  [LUX]: {
    en: {
      vehicles: {
        h: "Vehicle categories we take requests for",
        intro: "Each group has its own loading risk. Tell us the exact model so the right truck is chosen.",
        groups: [
          { name: "Luxury cars", makes: ["Rolls-Royce", "Bentley", "Mercedes-Benz S-Class", "Mercedes-Maybach", "BMW 7 Series", "Range Rover", "Mercedes G-Class"], note: "Long and heavy, often on air suspension. Check the deck rating, and set the suspension to its highest or transport mode if it still works." },
          { name: "Sports cars", makes: ["Porsche 911", "Chevrolet Corvette", "Mercedes-AMG GT", "BMW M models", "Audi R8"], note: "Low front lip, wide tyres and low exhausts. Full-down for anything lowered; ask for soft tyre straps." },
          { name: "Supercars and exotics", makes: ["Lamborghini", "Ferrari", "McLaren", "Aston Martin", "Bugatti", "Maserati"], note: "Very low clearance and makers' own transport instructions. Full-down or enclosed only, nose lift raised if it works." },
        ],
        caveat: "Listing a make does not mean every model can be taken on every truck. Dimensions, weight, ground clearance and loading needs are checked for your car and confirmed with the quotation.",
      },
      coverage: {
        h: "Coverage across Saudi Arabia",
        intro: "Requests are taken nationwide. Partners are arranged per job, so time and price depend on where the nearest suitable truck is.",
        cities: [
          { name: "Riyadh", note: "Tower basements in Olaya and the financial district, villas in the north, Riyadh–Jeddah and Riyadh–Dammam runs.", href: `${SATHA}/riyadh` },
          { name: "Jeddah", note: "Corniche towers, showrooms, arrivals through Jeddah port, short runs to Makkah and Taif.", href: `${SATHA}/jeddah` },
          { name: "Dammam, Khobar & Dhahran", note: "Eastern Province showrooms and compounds, Dammam port, the Riyadh corridor.", href: `${SATHA}/dammam` },
          { name: "Jubail", note: "Industrial city and residential compounds; usually served from Dammam." },
          { name: "Makkah & Madinah", note: "Residential districts and intercity moves from Jeddah and Riyadh." },
          { name: "Taif & Abha", note: "Mountain roads: the carrier is chosen with the climb and descent in mind." },
          { name: "AlUla, Tabuk, Yanbu & NEOM", note: "Long planned moves; project sites need a gate pass arranged by the customer." },
        ],
      },
      steps: {
        h: "How booking works",
        items: [
          { t: "Send the car and route", d: "Use the form or WhatsApp: make, model, condition, pickup, destination and a side photo." },
          { t: "We match the method", d: "Half-down, full-down or enclosed, chosen with you and checked against the car's clearance." },
          { t: "You approve one price", d: "Truck type, partner, date and price are confirmed in writing. Nothing moves before you accept." },
          { t: "Recorded pickup", d: "Walk-around video, soft straps over the tyres, the car carried with no wheel on the road." },
          { t: "Inspected delivery", d: "A second walk-around at the destination before you sign." },
        ],
      },
    },
    ar: {
      vehicles: {
        h: "فئات السيارات التي نستقبل طلباتها",
        intro: "لكل فئة مخاطر تحميل خاصة بها. أخبرنا بالموديل بالضبط لنختار السطحة الصحيحة.",
        groups: [
          { name: "السيارات الفاخرة", makes: ["رولز رويس", "بنتلي", "مرسيدس الفئة S", "مرسيدس مايباخ", "بي إم دبليو الفئة السابعة", "رنج روفر", "مرسيدس جي كلاس"], note: "طويلة وثقيلة وكثير منها بتعليق هوائي. تأكد من حمولة الصندوق، وارفع التعليق لأعلى وضع أو وضع النقل إن كان يعمل." },
          { name: "السيارات الرياضية", makes: ["بورش 911", "شفروليه كورفيت", "مرسيدس AMG GT", "بي إم دبليو فئة M", "أودي R8"], note: "صدام أمامي منخفض وكفرات عريضة وشكمان منخفض. فل داون لكل سيارة منزّلة، واطلب أحزمة قماشية فوق الكفرات." },
          { name: "السوبر كار والسيارات النادرة", makes: ["لامبورغيني", "فيراري", "ماكلارين", "أستون مارتن", "بوغاتي", "مازيراتي"], note: "ارتفاع منخفض جدًا وتعليمات نقل خاصة من الشركة الصانعة. فل داون أو مغلقة فقط، مع رفع المقدمة إن كانت الخاصية تعمل." },
        ],
        caveat: "ذكر الماركة لا يعني أن كل موديل يمكن نقله بكل سطحة. تُراجع الأبعاد والوزن والارتفاع عن الأرض ومتطلبات التحميل لسيارتك وتتأكد مع عرض السعر.",
      },
      coverage: {
        h: "التغطية في أنحاء المملكة",
        intro: "نستقبل الطلبات من كل المملكة. يُرتب الشريك لكل مهمة، فيعتمد الوقت والسعر على أقرب سطحة مناسبة.",
        cities: [
          { name: "الرياض", note: "أقبية الأبراج في العليا والمركز المالي، وفلل الشمال، ومشاوير الرياض–جدة والرياض–الدمام.", href: `${SATHA}/riyadh` },
          { name: "جدة", note: "أبراج الكورنيش والمعارض والسيارات الواصلة عبر ميناء جدة، ومشاوير قصيرة إلى مكة والطائف.", href: `${SATHA}/jeddah` },
          { name: "الدمام والخبر والظهران", note: "معارض المنطقة الشرقية والكمباوندات، وميناء الدمام، وطريق الرياض.", href: `${SATHA}/dammam` },
          { name: "الجبيل", note: "المدينة الصناعية والمجمعات السكنية؛ تُخدم غالبًا من الدمام." },
          { name: "مكة والمدينة", note: "الأحياء السكنية والنقل بين المدن من جدة والرياض." },
          { name: "الطائف وأبها", note: "طرق جبلية: تُختار السطحة مع مراعاة الصعود والنزول." },
          { name: "العلا وتبوك وينبع ونيوم", note: "مشاوير طويلة مخططة؛ مواقع المشاريع تحتاج تصريح دخول يرتبه العميل." },
        ],
      },
      steps: {
        h: "خطوات الطلب",
        items: [
          { t: "أرسل السيارة والمشوار", d: "عبر النموذج أو واتساب: الماركة والموديل والحالة والاستلام والوجهة وصورة جانبية." },
          { t: "نختار الطريقة", d: "نص هيدروليك أو فل داون أو مغلقة، نختارها معك حسب ارتفاع السيارة." },
          { t: "توافق على سعر واحد", d: "نوع السطحة والشريك والموعد والسعر تتأكد كتابيًا، ولا شيء يتحرك قبل موافقتك." },
          { t: "استلام موثّق", d: "فيديو حول السيارة، وأحزمة قماشية فوق الكفرات، والسيارة محمولة دون أن يلمس كفر الأرض." },
          { t: "تسليم بعد الفحص", d: "جولة ثانية حول السيارة في الوجهة قبل التوقيع." },
        ],
      },
    },
  },
  [ENCLOSED]: {
    en: {
      steps: {
        h: "How an enclosed move is arranged",
        items: [
          { t: "Send car, route and window", d: "Model, both addresses, preferred dates and any height limits." },
          { t: "Carrier is matched", d: "Single or multi-car, hard-sided or curtain, tail lift or ramps." },
          { t: "One written price", d: "Carrier type, pickup window and price confirmed before you accept." },
          { t: "Loaded and closed", d: "Condition recorded, car strapped over its tyres, doors shut for the trip." },
          { t: "Delivered and checked", d: "Unloaded on level ground and inspected with you before signing." },
        ],
      },
    },
    ar: {
      steps: {
        h: "كيف يُرتب النقل بالسطحة المغلقة",
        items: [
          { t: "أرسل السيارة والمشوار والموعد", d: "الموديل والعنوانان والمواعيد المفضلة وأي قيود ارتفاع." },
          { t: "نختار السطحة", d: "لسيارة واحدة أو أكثر، جوانب صلبة أو شراع، منصة رفع أو منحدرات." },
          { t: "سعر واحد مكتوب", d: "نوع السطحة وموعد الاستلام والسعر تتأكد قبل موافقتك." },
          { t: "تحميل وإقفال", d: "توثيق الحالة وربط السيارة فوق كفراتها وإقفال الصندوق طوال المشوار." },
          { t: "تسليم وفحص", d: "التنزيل على أرض مستوية والفحص معك قبل التوقيع." },
        ],
      },
    },
  },
};

/* ============================================================== links into the existing heavy pages */

const halfDown: Record<Locale, Section> = {
  en: {
    h: "Half-down or full-down: two kinds of hydraulic satha",
    p: [
      "Saudi drivers use two names for hydraulic trucks. A half-down (نص هيدروليك or نص نزول) slides its deck back and tilts it until the tail touches the road; the deck stays angled, which suits luxury saloons and SUVs with normal clearance. A full-down lowers the whole deck almost flat, for supercars and lowered cars. For high-value cars, the choice between them and an enclosed carrier is explained in [luxury and exotic car recovery](services/recovery-heavy-transport/luxury-car-recovery), and long protected trips in [enclosed car transport](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport).",
    ],
  },
  ar: {
    h: "نص هيدروليك أم فل داون: نوعان من السطحة الهيدروليك",
    p: [
      "يستخدم السائقون في السعودية اسمين للسطحة الهيدروليك. النص هيدروليك أو النص نزول ينزلق صندوقها للخلف ويميل حتى تلمس مؤخرته الأرض ويبقى مائلًا، وهي تناسب السيدان والجيب الفاخرة بارتفاعها العادي. أما الفل داون فينزل صندوقها كله حتى يقارب الأرض، للسوبر كار والسيارات المنزّلة. وللسيارات الغالية تجد المقارنة بينهما وبين السطحة المغلقة في صفحة [سطحة السيارات الفاخرة والرياضية](services/recovery-heavy-transport/luxury-car-recovery)، وللمشاوير الطويلة المحمية صفحة [السطحة المغلقة](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport).",
    ],
  },
};

const carsLink: Record<Locale, Section> = {
  en: {
    h: "Moving a luxury, sports or classic car between cities",
    p: [
      "A high-value car should not climb the steep ramps of an open multi-car carrier. Ask for an [enclosed car carrier](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport) for long protected trips, or see [luxury and exotic car recovery](services/recovery-heavy-transport/luxury-car-recovery) for half-down and full-down hydraulic trucks.",
    ],
  },
  ar: {
    h: "نقل سيارة فاخرة أو رياضية أو كلاسيكية بين المدن",
    p: [
      "السيارة الغالية لا يصح أن تصعد منحدرات ناقلة السيارات المكشوفة الحادة. اطلب [سطحة مغلقة](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport) للمشاوير الطويلة المحمية، أو راجع [سطحة السيارات الفاخرة والرياضية](services/recovery-heavy-transport/luxury-car-recovery) للسطحة النص هيدروليك والفل داون.",
    ],
  },
};

const sathaLink: Record<Locale, Section> = {
  en: {
    h: "Luxury, sports and exotic cars",
    p: [
      "Cars such as a Lamborghini, a Rolls-Royce or a lowered Porsche need more than an ordinary tilting deck. Their options, half-down, full-down and enclosed, are compared on [luxury car recovery](services/recovery-heavy-transport/luxury-car-recovery).",
    ],
  },
  ar: {
    h: "السيارات الفاخرة والرياضية والسوبر كار",
    p: [
      "سيارات مثل لامبورغيني أو رولز رويس أو بورش منزّلة تحتاج أكثر من سطحة عادية مائلة. تجد المقارنة بين النص هيدروليك والفل داون والمغلقة في صفحة [سطحة السيارات الفاخرة](services/recovery-heavy-transport/luxury-car-recovery).",
    ],
  },
};

const routeLink: Record<Locale, Section> = {
  en: {
    h: "Enclosed transport for a high-value car on this route",
    p: [
      "Riyadh to Jeddah is the busiest corridor for closed carriers. For a supercar, classic or new car, see [enclosed car transport](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport); for a low car that cannot drive, [luxury car recovery](services/recovery-heavy-transport/luxury-car-recovery) explains the full-down option.",
    ],
  },
  ar: {
    h: "سطحة مغلقة لسيارة غالية على هذا الطريق",
    p: [
      "طريق الرياض–جدة أكثر الطرق طلبًا للسطحات المغلقة. للسوبر كار أو الكلاسيكية أو الجديدة راجع [السطحة المغلقة](services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport)، وللسيارة المنخفضة التي لا تمشي تشرح صفحة [سطحة السيارات الفاخرة](services/recovery-heavy-transport/luxury-car-recovery) خيار الفل داون.",
    ],
  },
};

const halfDownFaq: Record<Locale, { q: string; a: string }> = {
  en: { q: "What does half-down (نص هيدروليك) mean on a recovery truck?", a: "The deck slides back and tilts until its rear edge touches the road but stays inclined. It suits cars with normal clearance; very low cars need a full-down deck." },
  ar: { q: "ما معنى سطحة نص هيدروليك؟", a: "ينزلق الصندوق للخلف ويميل حتى تلمس مؤخرته الأرض لكنه يبقى مائلًا. تناسب السيارات بارتفاعها العادي، أما المنخفضة جدًا فتحتاج فل داون." },
};

/** Adds the half-down explanation and contextual links on existing heavy pages, and lists the new pages as related. */
export function applyLuxury(pages: ServicePage[]) {
  const get = (p: string) => {
    const x = pages.find((k) => k.path === p);
    if (!x) throw new Error(`applyLuxury: missing ${p}`);
    return x;
  };
  const add = (path: string, sec: Record<Locale, Section>, related: string[], faq?: Record<Locale, { q: string; a: string }>) => {
    const p = get(path);
    for (const l of ["en", "ar"] as Locale[]) {
      p.copy[l].sections.push(sec[l]);
      if (faq) p.copy[l].faqs.push(faq[l]);
    }
    p.related.unshift(...related);
    p.updated = U;
  };
  add(HYDRAULIC, halfDown, [LUX, ENCLOSED], halfDownFaq);
  add(CARS, carsLink, [ENCLOSED, LUX]);
  add(SATHA, sathaLink, [LUX]);
  add(CARS_RIYADH_JEDDAH, routeLink, [ENCLOSED, LUX]);
  get(HT).related.unshift(LUX);
}
