import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Cross-border phase 5, 17 Dec 2026 (owner request: "focus on cross border first", good private-transfer queries).
 *
 * Why these five pages (Google autocomplete, gl=sa, EN and AR, 17 Dec 2026):
 *  - Oman had no page at all. Autocomplete: "riyadh to muscat by road / distance by road / bus", "saudi to oman by
 *    road / by car / procedure", "من الرياض الى مسقط بر / الطريق الجديد / كم كيلو / كم ساعه". Families and residents
 *    driving the new Empty Quarter road are whole-car customers, not shared-seat ones.
 *  - "من سلطنة عمان الى مكة" and "amman to makkah by road / by car / drive / distance", "من عمان الى مكة بالسيارة":
 *    Umrah by road from Oman and Jordan. Same customer as the Gulf to Makkah pages (gulf-umrah-2026-12-17.ts).
 *  - "dammam to abu dhabi by road / distance by road / bus": the site had Riyadh to Abu Dhabi and Dammam to Dubai,
 *    but not Dammam to Abu Dhabi.
 * Deliberately NOT built: Jeddah to Amman and Madinah to Amman (thin demand; the return leg is offered on Amman to
 * Makkah), Dammam to Muscat (no autocomplete demand; the Oman page covers Eastern Province starts).
 *
 * Facts (approximate, never promised; checked 17 Dec 2026):
 *  - Trippy, Riyadh to Muscat: 1,345 km, 12 h 17 min nonstop, via Al Kharj and Ibri. Navo24: 1,380 km.
 *    Life Way Tourism road guide (Dec 2026): Muscat to Ibri about 300 km, Ibri to the border about 160 km, border to
 *    the Haradh road about 564 km; petrol stations can be more than 150 km apart on the Empty Quarter road; border
 *    processing usually 45 to 90 minutes, longer in holidays; Saudi crossing "Rub' al Khali", Omani side Ramlat
 *    Khaylah. Saudipedia and The National (8 Dec 2021): the direct road opened in December 2021, 564 km on the Saudi
 *    side, about 725 km in total to Ibri.
 *  - GCC Roadwise, Oman to Makkah (2026): Muscat to Makkah about 2,150 to 2,250 km and 22 to 25 hours of driving on
 *    the Empty Quarter road; about 2,300 to 2,400 km with two borders via the UAE (Mezyad, then Ghuwaifat and Al
 *    Batha). Riyadh to Makkah 871 km and Qarn al-Manazil about 80 km before Makkah are this site's own checks.
 *  - Rome2Rio, Amman to Mecca: 910.4 mi (about 1,465 km), 18 h 6 min. Visit Jordan (Nov 2026): Al-Omari 155 km and
 *    Al-Mudawwara 322 km from Amman. Jordan Times: Jordanian pilgrims cross mainly at Omari and Mudawara, and at peak
 *    school-holiday times families have waited up to 72 hours at the border.
 *  - Rome2Rio, Dhahran to Abu Dhabi: 425.1 mi (about 684 km), 6 h 4 min. This site's Dammam to Dubai page gives about
 *    880 km, and Abu Dhabi is reached before Dubai on the same road, so the page states a range.
 * No prices, ratings, licences or permits are claimed. Whether a vehicle and driver can cross is confirmed in the
 * quotation. Religious rulings are left to the traveller's scholar.
 */

const U = "2026-12-17";
const S = "services";
const I = `${S}/intercity-transfers`;
const X = `${S}/cross-border-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;
const UM = `${S}/umrah-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const OMAN = `${X}/oman`;
export const RIYADH_MUSCAT = `${I}/riyadh-to-muscat`;
export const MUSCAT_MAKKAH = `${I}/muscat-to-makkah`;
export const AMMAN_MAKKAH = `${I}/amman-to-makkah`;
export const DAMMAM_ABU_DHABI = `${I}/dammam-to-abu-dhabi`;
const NEW = [OMAN, RIYADH_MUSCAT, MUSCAT_MAKKAH, AMMAN_MAKKAH, DAMMAM_ABU_DHABI];

const oman: ServicePage = {
  path: OMAN,
  parent: X,
  variant: "default",
  service: "crossborder",
  related: [RIYADH_MUSCAT, MUSCAT_MAKKAH, `${X}/uae`, `${I}/riyadh-to-abu-dhabi`, `${C}/riyadh`, X, GMC, SUBURBAN],
  updated: U,
  copy: {
    en: {
      nav: "Saudi Arabia to Oman",
      title: "Saudi Arabia to Oman Private Transfer by Road",
      description: "Private car with a driver between Saudi Arabia and Oman: the direct Empty Quarter road or the longer road through the UAE. Muscat, Ibri, Nizwa, Sohar. Get a quotation.",
      h1: "Saudi Arabia to Oman by private car: the Empty Quarter road or the UAE",
      eyebrow: "Cross-border · Saudi Arabia ⇄ Oman",
      answer: "A private transfer between Saudi Arabia and Oman is a pre-booked car with a driver for your party only. Two roads connect the countries: the direct road across the Empty Quarter, opened in December 2021, with one border at Rub' al Khali and Ramlat Khaylah, or the older road through the UAE with two borders. RideSaudi recommends the road in your quotation and confirms the vehicle can cross before you commit.",
      summary: "Private road transfers between Saudi Arabia and Oman, direct across the Empty Quarter or through the UAE.",
      sections: [
        {
          h: "Two roads into Oman",
          p: [
            "The direct road leaves the Haradh area and runs about 564 km across the Empty Quarter to the Saudi border post, then continues to Ibri in Oman. Saudipedia and The National put the whole new road at about 725 km. It has one border and is the shorter way from Riyadh and central Saudi Arabia.",
            "The older road goes east to the Al Batha crossing, through the UAE, and into Oman at a crossing such as Mezyad near Al Ain. It means two borders and a UAE entry for every passenger, so it suits travellers who also want to stop in Abu Dhabi or Dubai.",
          ],
        },
        {
          h: "Where the journey starts and ends",
          p: [
            "From Riyadh, the usual destination is Muscat; see [Riyadh to Muscat by private car](services/intercity-transfers/riyadh-to-muscat) for the full day. Ibri, Nizwa and Sohar are closer to the border and can be requested as the drop-off or as an overnight stop. In the other direction, Omani families come for Umrah on [Muscat to Makkah](services/intercity-transfers/muscat-to-makkah).",
            "Starts in the Eastern Province or Al Ahsa can use either road. Tell us the exact pickup and destination, and the quotation states which road and crossing it is based on.",
          ],
        },
        {
          h: "Planning the Empty Quarter road",
          p: [
            "The road is new, wide and very remote. A road guide from Life Way Tourism notes that petrol stations can be more than 150 km apart, and Ibri is the last town before the border on the Omani side. Leave early so the border falls in daylight, carry water and plan prayer and meal stops at the stations that are open.",
            "The same guide puts normal border processing at 45 to 90 minutes, and longer during holidays. That is a third-party estimate, not something RideSaudi publishes or promises.",
          ],
        },
        {
          h: "Documents and vehicle permission",
          p: [
            "Oman entry and Saudi re-entry rules depend on nationality, residency and purpose. RideSaudi does not issue visas and cannot confirm eligibility, so check each passenger with the official Omani and Saudi authorities. Whether a specific vehicle and driver can cross is confirmed in the quotation before you commit.",
          ],
        },
      ],
      table: {
        h: "The two roads compared",
        head: ["", "Empty Quarter road", "Through the UAE"],
        rows: [
          ["Border crossings", "One: Rub' al Khali and Ramlat Khaylah", "Two: Al Batha and Ghuwaifat, then UAE to Oman"],
          ["Best from", "Riyadh, central and western Saudi Arabia", "Travellers stopping in Abu Dhabi or Dubai"],
          ["UAE entry needed", "No", "Yes, for every passenger"],
          ["Road character", "Remote desert, long gaps between stations", "Busier coastal and inland highways"],
        ],
      },
      checklist: {
        h: "Include this in your Saudi Arabia to Oman enquiry",
        items: ["Direction, date and earliest departure time", "Exact pickup and destination, for example Muscat, Ibri, Nizwa or Sohar", "Nationality and residency status of each passenger", "Passengers, children and luggage", "Whether you want an overnight stop", "Return date, if any"],
      },
      faqs: [
        { q: "Is there a direct road from Saudi Arabia to Oman?", a: "Yes. The road across the Empty Quarter opened in December 2021 and crosses at Rub' al Khali on the Saudi side and Ramlat Khaylah in Oman, with no UAE transit." },
        { q: "Which crossing is better for Muscat from Riyadh?", a: "The Empty Quarter road is usually shorter from Riyadh and has one border. The quotation states which road it is based on." },
        { q: "Can I go to Oman through the UAE instead?", a: "You can request it. It means two borders and UAE entry for every passenger, so check documents for both countries." },
        { q: "Are there petrol stations on the Empty Quarter road?", a: "There are some, but a road guide notes they can be more than 150 km apart. Drivers plan fuel and breaks around the open stations." },
        { q: "Do you arrange Oman visas?", a: "No. RideSaudi does not issue visas or permits; check requirements with the official authorities." },
      ],
    },
    ar: {
      nav: "السعودية إلى سلطنة عمان",
      title: "توصيل خاص من السعودية إلى سلطنة عمان برًّا",
      description: "سيارة خاصة بسائق بين السعودية وسلطنة عمان: الطريق المباشر عبر الربع الخالي أو الطريق الأطول عبر الإمارات. مسقط وعبري ونزوى وصحار. اطلب عرض سعر.",
      h1: "من السعودية إلى سلطنة عمان بسيارة خاصة: طريق الربع الخالي أو عبر الإمارات",
      eyebrow: "عبر الحدود · السعودية وسلطنة عمان",
      answer: "التوصيل الخاص بين السعودية وسلطنة عمان سيارة بسائق محجوزة مسبقًا لك ولمرافقيك فقط. ويربط البلدين طريقان: الطريق المباشر عبر الربع الخالي الذي افتُتح في ديسمبر 2021 بمنفذ واحد هو منفذ الربع الخالي ويقابله رملة خيلة، أو الطريق الأقدم عبر الإمارات بمنفذين. تقترح RideSaudi الطريق في عرض السعر وتؤكد إمكانية عبور المركبة قبل أن تلتزم.",
      summary: "توصيل خاص برًّا بين السعودية وسلطنة عمان، مباشرةً عبر الربع الخالي أو عبر الإمارات.",
      sections: [
        {
          h: "طريقان إلى سلطنة عمان",
          p: [
            "يبدأ الطريق المباشر من منطقة حرض ويمتد نحو 564 كم عبر الربع الخالي إلى المنفذ السعودي، ثم يتابع إلى عبري في سلطنة عمان. وتقدّر الموسوعة السعودية وصحيفة ذا ناشونال الطريق الجديد كاملًا بنحو 725 كم. وفيه منفذ واحد، وهو الأقصر من الرياض ووسط المملكة.",
            "أما الطريق الأقدم فيتجه شرقًا إلى منفذ البطحاء ثم يعبر الإمارات ويدخل سلطنة عمان من منفذ مثل مزيد قرب العين. وفيه منفذان ودخول للإمارات لكل راكب، فيناسب من يريد التوقف في أبوظبي أو دبي.",
          ],
        },
        {
          h: "من أين تبدأ الرحلة وأين تنتهي",
          p: [
            "من الرياض تكون الوجهة المعتادة مسقط، وتجد اليوم كاملًا في صفحة [من الرياض إلى مسقط بسيارة خاصة](services/intercity-transfers/riyadh-to-muscat). وعبري ونزوى وصحار أقرب إلى الحدود، ويمكن طلب أيٍّ منها وجهةً أو محطة مبيت. وفي الاتجاه المعاكس تأتي العائلات العمانية للعمرة عبر صفحة [من مسقط إلى مكة](services/intercity-transfers/muscat-to-makkah).",
            "ويمكن لمن يبدأ من المنطقة الشرقية أو الأحساء استخدام أي من الطريقين. أرسل عنوان الاستلام والوجهة بدقة، ويذكر عرض السعر الطريق والمنفذ الذي بُني عليه.",
          ],
        },
        {
          h: "التخطيط لطريق الربع الخالي",
          p: [
            "الطريق جديد وواسع لكنه بعيد جدًّا عن العمران. ويذكر دليل طرق منشور أن محطات الوقود قد تتباعد أكثر من 150 كم، وأن عبري آخر مدينة قبل الحدود من الجانب العماني. انطلق مبكرًا ليكون المنفذ نهارًا، واحمل الماء، وخطط لاستراحات الصلاة والطعام في المحطات العاملة.",
            "ويقدّر الدليل نفسه إجراءات المنفذ في الأوقات العادية بين 45 و90 دقيقة، وأطول في الإجازات. وهذا تقدير من مصدر خارجي، لا تنشره RideSaudi ولا تعد به.",
          ],
        },
        {
          h: "الوثائق وتصريح المركبة",
          p: [
            "تعتمد شروط دخول سلطنة عمان والعودة إلى السعودية على الجنسية والإقامة والغرض. ولا تصدر RideSaudi تأشيرات ولا تستطيع تأكيد الأهلية، فتحقق من حالة كل راكب لدى الجهات الرسمية العمانية والسعودية. وإمكانية عبور مركبة وسائق محددين تُؤكَّد في عرض السعر قبل أن تلتزم.",
          ],
        },
      ],
      table: {
        h: "مقارنة بين الطريقين",
        head: ["", "طريق الربع الخالي", "عبر الإمارات"],
        rows: [
          ["المنافذ", "منفذ واحد: الربع الخالي ورملة خيلة", "منفذان: البطحاء والغويفات، ثم من الإمارات إلى سلطنة عمان"],
          ["الأنسب من", "الرياض ووسط المملكة وغربها", "من يتوقف في أبوظبي أو دبي"],
          ["دخول الإمارات", "غير مطلوب", "مطلوب لكل راكب"],
          ["طبيعة الطريق", "صحراء نائية ومسافات طويلة بين المحطات", "طرق ساحلية وداخلية أكثر ازدحامًا"],
        ],
      },
      checklist: {
        h: "ما الذي تضيفه إلى طلب السعودية إلى سلطنة عمان",
        items: ["الاتجاه والتاريخ وأبكر وقت للانطلاق", "عنوان الاستلام والوجهة بدقة، مثل مسقط أو عبري أو نزوى أو صحار", "جنسية كل راكب وحالة إقامته", "الركاب والأطفال والحقائب", "هل تريد مبيتًا في الطريق", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "هل يوجد طريق مباشر من السعودية إلى سلطنة عمان؟", a: "نعم. افتُتح الطريق عبر الربع الخالي في ديسمبر 2021، والعبور فيه من منفذ الربع الخالي في الجانب السعودي ورملة خيلة في سلطنة عمان، دون المرور بالإمارات." },
        { q: "أي منفذ أفضل للوصول إلى مسقط من الرياض؟", a: "طريق الربع الخالي أقصر عادةً من الرياض وفيه منفذ واحد. ويذكر عرض السعر الطريق الذي بُني عليه." },
        { q: "هل يمكن السفر إلى سلطنة عمان عبر الإمارات؟", a: "يمكنك طلب ذلك. وفيه منفذان ودخول للإمارات لكل راكب، فتحقق من وثائق البلدين." },
        { q: "هل توجد محطات وقود على طريق الربع الخالي؟", a: "توجد محطات، لكن دليل طرق منشور يذكر أنها قد تتباعد أكثر من 150 كم. ويخطط السائق للوقود والاستراحات حسب المحطات العاملة." },
        { q: "هل ترتبون تأشيرة سلطنة عمان؟", a: "لا. لا تصدر RideSaudi تأشيرات أو تصاريح؛ تحقق من الشروط لدى الجهات الرسمية." },
      ],
    },
  },
};

const riyadhMuscat: ServicePage = {
  path: RIYADH_MUSCAT,
  parent: OMAN,
  variant: "default",
  service: "crossborder",
  related: [OMAN, MUSCAT_MAKKAH, `${I}/riyadh-to-abu-dhabi`, `${I}/riyadh-to-dubai`, `${C}/riyadh`, `${A}/riyadh-airport`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Riyadh to Muscat",
      title: "Riyadh to Muscat by Car via the Empty Quarter",
      description: "Private car with a driver from Riyadh to Muscat on the new Empty Quarter road: about 1,345 to 1,380 km, one border, Ibri and Nizwa on the way. Request a quotation.",
      h1: "Riyadh to Muscat by private car on the Empty Quarter road",
      eyebrow: "Cross-border · Riyadh → Muscat",
      answer: "Riyadh to Muscat is about 1,345 to 1,380 km by road on the direct Empty Quarter route, with about 12 to 13 hours of driving before border time, according to Trippy and Navo24. RideSaudi arranges one private car with a driver for your party, via Al Kharj, Haradh, the Rub' al Khali crossing and Ibri, as one long day or two days with a night in Ibri or Nizwa.",
      summary: "A private road journey from Riyadh to Muscat on the direct Empty Quarter road, with one border.",
      sections: [
        {
          h: "The road, stage by stage",
          p: [
            "The car leaves Riyadh south through Al Kharj to the Haradh area, then takes the Empty Quarter road about 564 km to the Saudi border post. On the Omani side, Ramlat Khaylah leads to Ibri, about 160 km on, and from Ibri the road runs through Nizwa to Muscat. Route calculators differ, so treat every figure here as approximate.",
          ],
          list: ["Riyadh to the Haradh area: the last large towns in Saudi Arabia", "Empty Quarter road: about 564 km of open desert to the border", "Border to Ibri: about 160 km", "Ibri to Muscat: about 250 to 300 km through Nizwa"],
        },
        {
          h: "One day or two",
          p: [
            "The driving alone is a long working day, and the border and breaks add more. Most families split it with a night in Ibri or Nizwa and reach Muscat the next morning. Tell us in the enquiry which you prefer, and the quotation covers the driver's rest and the overnight.",
          ],
        },
        {
          h: "Road or flight",
          p: [
            "Flights between Riyadh and Muscat are faster for one or two people with light bags. The road is requested by families with luggage, by people who want their own car in Oman for the first days, and by groups who would need several taxis at each end. If you only need to be in Muscat quickly, fly.",
          ],
        },
        {
          h: "Documents, vehicle permission and the return",
          p: [
            "Oman entry and Saudi re-entry rules depend on nationality, residency and purpose; check each passenger with the official authorities, as RideSaudi does not issue visas. Whether a specific vehicle and driver can cross is confirmed in the quotation. The Muscat to Riyadh return can be requested in the same enquiry, and the [Saudi Arabia to Oman page](services/cross-border-transfers/oman) compares this road with the longer one through the UAE.",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Riyadh to Muscat enquiry",
        items: ["Direction, date and earliest departure time", "Riyadh pickup and exact Muscat destination", "Nationality and residency status of each passenger", "Passengers, children and luggage", "One long day or a night in Ibri or Nizwa", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Riyadh from Muscat by road?", a: "About 1,345 km according to Trippy and 1,380 km according to Navo24 on the direct Empty Quarter road. Border time is extra." },
        { q: "How many hours is Riyadh to Muscat by car?", a: "Trippy gives about 12 hours 17 minutes of driving without stops. With the border, prayer and meals it is a full day or more." },
        { q: "What is the new road from Riyadh to Muscat?", a: "It is the direct road across the Empty Quarter, opened in December 2021, which avoids the UAE and has one border crossing." },
        { q: "Can we stop overnight on the way to Muscat?", a: "Yes. Ibri and Nizwa are the usual overnight towns on the Omani side. Ask for it in the enquiry so it is in the quotation." },
        { q: "Can you bring us from Muscat back to Riyadh?", a: "You can request the journey in that direction or a return in the same enquiry. Saudi entry rules apply to every passenger." },
      ],
    },
    ar: {
      nav: "الرياض إلى مسقط",
      title: "من الرياض إلى مسقط بسيارة خاصة عبر الربع الخالي",
      description: "سيارة خاصة بسائق من الرياض إلى مسقط على طريق الربع الخالي الجديد: نحو 1345 إلى 1380 كم ومنفذ واحد وعبري ونزوى على الطريق. اطلب عرض سعر.",
      h1: "من الرياض إلى مسقط بسيارة خاصة على طريق الربع الخالي",
      eyebrow: "عبر الحدود · من الرياض إلى مسقط",
      answer: "تبعد الرياض عن مسقط نحو 1345 إلى 1380 كم بالطريق المباشر عبر الربع الخالي، مع قرابة 12 إلى 13 ساعة قيادة قبل وقت المنفذ بحسب حاسبات المسافات العامة. وترتّب RideSaudi سيارة خاصة واحدة بسائق لمجموعتك، عبر الخرج وحرض ومنفذ الربع الخالي وعبري، في يوم طويل واحد أو في يومين مع مبيت في عبري أو نزوى.",
      summary: "رحلة برية خاصة من الرياض إلى مسقط على طريق الربع الخالي المباشر بمنفذ واحد.",
      sections: [
        {
          h: "الطريق مرحلةً مرحلة",
          p: [
            "تخرج السيارة من الرياض جنوبًا عبر الخرج إلى منطقة حرض، ثم تسلك طريق الربع الخالي نحو 564 كم حتى المنفذ السعودي. وفي الجانب العماني يقود منفذ رملة خيلة إلى عبري على بعد نحو 160 كم، ومن عبري يمر الطريق بنزوى حتى مسقط. وتختلف حاسبات المسافات، فاعتبر كل رقم هنا تقريبيًا.",
          ],
          list: ["من الرياض إلى منطقة حرض: آخر المدن الكبيرة في السعودية", "طريق الربع الخالي: نحو 564 كم من الصحراء المفتوحة حتى المنفذ", "من المنفذ إلى عبري: نحو 160 كم", "من عبري إلى مسقط: نحو 250 إلى 300 كم عبر نزوى"],
        },
        {
          h: "يوم واحد أم يومان",
          p: [
            "القيادة وحدها يوم عمل طويل، ويضاف إليها المنفذ والاستراحات. وتقسم أغلب العائلات الرحلة بمبيت في عبري أو نزوى والوصول إلى مسقط صباح اليوم التالي. اذكر ما تفضّله في الطلب، ويشمل عرض السعر راحة السائق والمبيت.",
          ],
        },
        {
          h: "الطريق أم الطيران",
          p: [
            "الطيران بين الرياض ومسقط أسرع لشخص أو شخصين بحقائب خفيفة. ويطلب الطريقَ العائلاتُ التي تحمل أمتعة، ومن يريد سيارته معه في الأيام الأولى في سلطنة عمان، والمجموعات التي ستحتاج عدة سيارات أجرة في كل طرف. وإن كان المهم أن تصل إلى مسقط بسرعة فالطيران أنسب.",
          ],
        },
        {
          h: "الوثائق وتصريح المركبة والعودة",
          p: [
            "تعتمد شروط دخول سلطنة عمان والعودة إلى السعودية على الجنسية والإقامة والغرض؛ فتحقق من حالة كل راكب لدى الجهات الرسمية، إذ لا تصدر RideSaudi تأشيرات. وإمكانية عبور مركبة وسائق محددين تُؤكَّد في عرض السعر. ويمكن طلب العودة من مسقط إلى الرياض في الطلب نفسه، وتقارن صفحة [السعودية إلى سلطنة عمان](services/cross-border-transfers/oman) هذا الطريق بالطريق الأطول عبر الإمارات.",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب الرياض إلى مسقط",
        items: ["الاتجاه والتاريخ وأبكر وقت للانطلاق", "عنوان الاستلام في الرياض والوجهة في مسقط بدقة", "جنسية كل راكب وحالة إقامته", "الركاب والأطفال والحقائب", "يوم طويل واحد أم مبيت في عبري أو نزوى", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم كيلو من الرياض إلى مسقط بالسيارة؟", a: "نحو 1345 إلى 1380 كم بحسب حاسبات المسافات على طريق الربع الخالي المباشر، ووقت المنفذ إضافي." },
        { q: "كم ساعة من الرياض إلى مسقط بالسيارة؟", a: "تقدّر حاسبات المسافات القيادة دون توقف بنحو 12 ساعة وربع. ومع المنفذ والصلاة والطعام تصبح يومًا كاملًا أو أكثر." },
        { q: "ما هو الطريق الجديد من الرياض إلى مسقط؟", a: "هو الطريق المباشر عبر الربع الخالي الذي افتُتح في ديسمبر 2021، ولا يمر بالإمارات وفيه منفذ واحد." },
        { q: "هل يمكن المبيت في الطريق إلى مسقط؟", a: "نعم. عبري ونزوى محطتا المبيت المعتادتان في الجانب العماني. اطلب ذلك في الطلب ليدخل في عرض السعر." },
        { q: "هل تعيدوننا من مسقط إلى الرياض؟", a: "يمكنك طلب الرحلة بهذا الاتجاه أو طلب العودة في الطلب نفسه. وتنطبق شروط دخول السعودية على كل راكب." },
      ],
    },
  },
};

const muscatMakkah: ServicePage = {
  path: MUSCAT_MAKKAH,
  parent: I,
  variant: "umrah",
  service: "crossborder",
  related: [OMAN, RIYADH_MUSCAT, `${I}/riyadh-to-makkah`, `${UM}/miqat-transfers`, `${I}/makkah-to-madinah`, `${UM}/family-umrah-transport`, `${I}/dubai-to-makkah`, GMC, SUBURBAN],
  updated: U,
  copy: {
    en: {
      nav: "Muscat to Makkah",
      title: "Muscat to Makkah by Car for Umrah",
      description: "Umrah by road from Muscat or Ibri to Makkah in a private car with a driver: about 2,150 to 2,250 km on the Empty Quarter road, over two or three days, with the Miqat stop.",
      h1: "Muscat to Makkah by private car for Umrah",
      eyebrow: "Cross-border Umrah · Oman → Makkah",
      answer: "Muscat to Makkah is about 2,150 to 2,250 km by road on the direct Empty Quarter route and roughly 22 to 25 hours of driving, according to the GCC Roadwise guide. RideSaudi arranges one private car with a driver for your family only, usually over two or three days through Ibri, the Rub' al Khali crossing and the Riyadh area, with a stop at the Miqat of Qarn al-Manazil to enter Ihram.",
      summary: "Umrah by road from Oman to Makkah in one private car, over two or three days.",
      sections: [
        {
          h: "The route from Oman",
          p: [
            "From Muscat the road runs through Nizwa to Ibri, crosses the Empty Quarter to the Saudi side, and joins the road towards Riyadh. From there it is about 871 km on Route 40 to Makkah, through Taif. Starting from Ibri, Nizwa or Sohar shortens the first day. The older road through the UAE is longer, at about 2,300 to 2,400 km with two borders, and is only worth it if you also visit the Emirates.",
          ],
        },
        {
          h: "How families split the trip",
          p: [
            "Nobody should drive this in one go. A common plan is Muscat to Ibri or the border on day one, the Empty Quarter road and a night near Riyadh on day two, and Makkah on day three. Tell us how many nights you want, and the quotation includes the driver's rest. RideSaudi does not sell shared seats: the car is for your party only.",
          ],
        },
        {
          h: "Ihram and the Miqat",
          p: [
            "On the road from Riyadh, the Miqat is Qarn al-Manazil at As-Sayl al-Kabir, about 80 km before Makkah. The driver stops there so you can enter Ihram, as on [our Miqat transfers](services/umrah-transport/miqat-transfers). For anything about rulings, ask your own scholar.",
          ],
        },
        {
          h: "Permits, documents and the return",
          p: [
            "Umrah appointments are booked on Nusuk, and entry rules depend on nationality and residency. RideSaudi does not issue visas or permits; check with the official Saudi and Omani authorities. Whether a vehicle can cross is confirmed in the quotation. The return to Oman, or a stop in Madinah first, can be requested in the same enquiry.",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Muscat to Makkah enquiry",
        items: ["Start town in Oman and earliest departure date", "Hotel in Makkah, and Madinah if you visit", "Nationality and residency status of each passenger", "Adults, children, wheelchair needs and luggage", "Number of overnight stops", "Return date to Oman"],
      },
      faqs: [
        { q: "How far is Makkah from Muscat by road?", a: "About 2,150 to 2,250 km on the Empty Quarter road, according to the GCC Roadwise guide. Through the UAE it is about 2,300 to 2,400 km." },
        { q: "How many days is Muscat to Makkah by car?", a: "Plan two or three days. The guide puts the driving at 22 to 25 hours before border time and breaks." },
        { q: "Where do we enter Ihram on the road from Oman?", a: "On the road from Riyadh the Miqat is Qarn al-Manazil at As-Sayl al-Kabir. The driver stops there before Makkah." },
        { q: "Can we visit Madinah on the same trip?", a: "Yes. You can request Makkah to Madinah, or Madinah first, and the return to Oman in one enquiry." },
        { q: "Do you share the car with other pilgrims?", a: "No. The car is reserved for your party only, and the price is quoted for the whole vehicle." },
      ],
    },
    ar: {
      nav: "مسقط إلى مكة",
      title: "من مسقط إلى مكة بالسيارة للعمرة",
      description: "العمرة برًّا من مسقط أو عبري إلى مكة بسيارة خاصة بسائق: نحو 2150 إلى 2250 كم على طريق الربع الخالي، في يومين أو ثلاثة، مع التوقف عند الميقات.",
      h1: "من مسقط إلى مكة بسيارة خاصة لأداء العمرة",
      eyebrow: "عمرة عبر الحدود · من سلطنة عمان إلى مكة",
      answer: "تبعد مسقط عن مكة نحو 2150 إلى 2250 كم بالطريق المباشر عبر الربع الخالي، مع قرابة 22 إلى 25 ساعة قيادة بحسب أدلة الطرق المنشورة. وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، في يومين أو ثلاثة عادةً، عبر عبري ومنفذ الربع الخالي ومنطقة الرياض، مع التوقف عند ميقات قرن المنازل للإحرام.",
      summary: "العمرة برًّا من سلطنة عمان إلى مكة بسيارة خاصة واحدة في يومين أو ثلاثة.",
      sections: [
        {
          h: "الطريق من سلطنة عمان",
          p: [
            "من مسقط يمر الطريق بنزوى إلى عبري، ثم يعبر الربع الخالي إلى الجانب السعودي ويتصل بالطريق نحو الرياض. ومن هناك نحو 871 كم على طريق 40 إلى مكة مرورًا بالطائف. والانطلاق من عبري أو نزوى أو صحار يختصر اليوم الأول. أما الطريق الأقدم عبر الإمارات فأطول، نحو 2300 إلى 2400 كم بمنفذين، ولا يستحق إلا إن كنت ستزور الإمارات أيضًا.",
          ],
        },
        {
          h: "كيف تقسم العائلات الرحلة",
          p: [
            "لا ينبغي قطع هذه المسافة دفعة واحدة. ومن الخطط الشائعة: من مسقط إلى عبري أو الحدود في اليوم الأول، ثم طريق الربع الخالي والمبيت قرب الرياض في اليوم الثاني، ثم مكة في اليوم الثالث. أخبرنا بعدد الليالي التي تريدها، ويشمل عرض السعر راحة السائق. ولا تبيع RideSaudi مقاعد مشتركة: السيارة لمجموعتك وحدها.",
          ],
        },
        {
          h: "الإحرام والميقات",
          p: [
            "على الطريق القادم من الرياض يكون الميقات قرن المنازل في السيل الكبير، على بعد نحو 80 كم قبل مكة. ويتوقف السائق هناك لتحرم، كما في [خدمة التوصيل إلى الميقات](services/umrah-transport/miqat-transfers). وفي المسائل الشرعية ارجع إلى من تثق بعلمه.",
          ],
        },
        {
          h: "التصاريح والوثائق والعودة",
          p: [
            "تُحجز مواعيد العمرة عبر منصة نسك، وتعتمد شروط الدخول على الجنسية والإقامة. ولا تصدر RideSaudi تأشيرات أو تصاريح؛ فتحقق لدى الجهات الرسمية السعودية والعمانية. وإمكانية عبور المركبة تُؤكَّد في عرض السعر. ويمكن طلب العودة إلى سلطنة عمان، أو زيارة المدينة المنورة أولًا، في الطلب نفسه.",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب مسقط إلى مكة",
        items: ["مدينة الانطلاق في سلطنة عمان وأقرب تاريخ للسفر", "الفندق في مكة، والمدينة المنورة إن كنت ستزورها", "جنسية كل راكب وحالة إقامته", "البالغون والأطفال واحتياجات الكرسي المتحرك والحقائب", "عدد ليالي المبيت في الطريق", "تاريخ العودة إلى سلطنة عمان"],
      },
      faqs: [
        { q: "كم كيلو من سلطنة عمان إلى مكة بالسيارة؟", a: "من مسقط نحو 2150 إلى 2250 كم على طريق الربع الخالي بحسب أدلة الطرق المنشورة، ونحو 2300 إلى 2400 كم عبر الإمارات." },
        { q: "كم يومًا تستغرق الرحلة من مسقط إلى مكة بالسيارة؟", a: "خطط ليومين أو ثلاثة. فالقيادة وحدها نحو 22 إلى 25 ساعة قبل وقت المنفذ والاستراحات." },
        { q: "أين نحرم على الطريق القادم من سلطنة عمان؟", a: "على الطريق القادم من الرياض يكون الميقات قرن المنازل في السيل الكبير، ويتوقف السائق هناك قبل مكة." },
        { q: "هل يمكن زيارة المدينة المنورة في الرحلة نفسها؟", a: "نعم. يمكنك طلب التنقل من مكة إلى المدينة أو البدء بالمدينة، والعودة إلى سلطنة عمان، في طلب واحد." },
        { q: "هل تشاركون السيارة مع معتمرين آخرين؟", a: "لا. السيارة محجوزة لمجموعتك وحدها، والسعر يُحسب للمركبة كاملة." },
      ],
    },
  },
};

const ammanMakkah: ServicePage = {
  path: AMMAN_MAKKAH,
  parent: I,
  variant: "umrah",
  service: "crossborder",
  related: [`${X}/jordan`, `${I}/tabuk-to-amman`, `${I}/riyadh-to-amman`, `${I}/madinah-to-makkah`, `${UM}/madinah-ziyarat`, `${UM}/miqat-transfers`, `${UM}/family-umrah-transport`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Amman to Makkah",
      title: "Amman to Makkah by Car for Umrah",
      description: "Umrah by road from Amman to Madinah and Makkah in a private car with a driver: about 1,465 km via Al-Mudawwara or Al-Omari. Family SUVs and vans, quoted per trip.",
      h1: "Amman to Makkah by private car for Umrah, through Madinah",
      eyebrow: "Cross-border Umrah · Jordan → Makkah",
      answer: "Amman to Makkah is about 1,465 km by road, and Rome2Rio puts the drive at about 18 hours before border time. RideSaudi arranges one private car with a driver for your family only, usually crossing at Al-Mudawwara and Halat Ammar, then through Tabuk to Madinah and on to Makkah, over two days or more. Pilgrims who stop in Madinah first enter Ihram at Dhul Hulayfah.",
      summary: "Umrah by road from Jordan through Madinah to Makkah in one private car.",
      sections: [
        {
          h: "Which crossing and which road",
          p: [
            "Jordanian pilgrims use two crossings. Al-Mudawwara, about 322 km south of Amman, faces Halat Ammar and leads to Tabuk and the road to Madinah. Al-Omari, about 155 km from Amman, faces Al-Haditha near Al-Qurayyat and suits travellers heading east or into central Saudi Arabia. For Umrah through Madinah, the Mudawwara road is the usual one; the quotation states which crossing it is based on.",
          ],
        },
        {
          h: "Madinah first, then Makkah",
          p: [
            "Most families break the road in Madinah, visit the Prophet's Mosque and the [Madinah Ziyarat](services/umrah-transport/madinah-ziyarat) sites, then continue about 450 km to Makkah. Leaving Madinah for Umrah, the Miqat is Dhul Hulayfah, also called Abyar Ali, and the driver stops there. If you go straight to Makkah without Madinah, ask your scholar about the Miqat on that road.",
          ],
        },
        {
          h: "Peak dates and border waits",
          p: [
            "School holidays bring heavy traffic. Jordan Times has reported families waiting up to 72 hours at border points during the winter-break rush. A private car does not skip the queue, so travel outside peak days if you can and keep the plan flexible. RideSaudi does not sell shared seats: the car is for your party only.",
          ],
        },
        {
          h: "Permits, documents and the return to Amman",
          p: [
            "Umrah appointments are booked on Nusuk, and Saudi entry rules depend on nationality. RideSaudi does not issue visas or permits; check with the official authorities. Whether a vehicle and driver can cross is confirmed in the quotation. The return from Makkah, Jeddah or Madinah to Amman can be requested in the same enquiry.",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Amman to Makkah enquiry",
        items: ["Pickup in Amman or another Jordanian city, and the date", "Nights in Madinah and Makkah, with hotel names", "Nationality and residency status of each passenger", "Adults, children, elderly passengers and luggage", "Preferred crossing, if you have one", "Return date to Jordan"],
      },
      faqs: [
        { q: "How far is Amman from Makkah by road?", a: "About 1,465 km according to Rome2Rio, which puts the driving at around 18 hours before border time and breaks." },
        { q: "Which border do Jordanians use for Umrah by road?", a: "Mostly Al-Mudawwara, facing Halat Ammar, and Al-Omari, facing Al-Haditha. The Mudawwara road leads to Tabuk and Madinah." },
        { q: "Where is the Miqat when coming from Jordan through Madinah?", a: "Pilgrims leaving Madinah for Makkah enter Ihram at Dhul Hulayfah, also known as Abyar Ali." },
        { q: "Can you take us back from Makkah to Amman?", a: "Yes. You can request the return from Makkah, Jeddah or Madinah to Amman in the same enquiry." },
        { q: "Is the border crowded during school holidays?", a: "It can be. Jordan Times has reported waits of up to 72 hours at peak times, so avoid the busiest days if you can." },
      ],
    },
    ar: {
      nav: "عمّان إلى مكة",
      title: "من عمّان إلى مكة بالسيارة للعمرة",
      description: "العمرة برًّا من عمّان إلى المدينة المنورة ومكة بسيارة خاصة بسائق: نحو 1465 كم عبر المدورة أو العمري. سيارات عائلية وفانات بعرض سعر لكل رحلة.",
      h1: "من عمّان إلى مكة بسيارة خاصة للعمرة مرورًا بالمدينة المنورة",
      eyebrow: "عمرة عبر الحدود · من الأردن إلى مكة",
      answer: "تبعد عمّان عن مكة نحو 1465 كم بالطريق، ويقدّر روم تو ريو القيادة بنحو 18 ساعة قبل وقت المنفذ. وترتّب RideSaudi سيارة خاصة واحدة بسائق لعائلتك وحدها، بالعبور عادةً من المدورة وحالة عمار ثم عبر تبوك إلى المدينة المنورة ومنها إلى مكة، في يومين أو أكثر. ومن يبدأ بالمدينة يحرم من ذي الحليفة.",
      summary: "العمرة برًّا من الأردن إلى مكة مرورًا بالمدينة المنورة بسيارة خاصة واحدة.",
      sections: [
        {
          h: "أي منفذ وأي طريق",
          p: [
            "يستخدم المعتمرون الأردنيون منفذين. المدورة، على بعد نحو 322 كم جنوب عمّان، ويقابله منفذ حالة عمار ويقود إلى تبوك وطريق المدينة المنورة. والعمري، على بعد نحو 155 كم من عمّان، ويقابله منفذ الحديثة قرب القريات، ويناسب من يتجه شرقًا أو إلى وسط المملكة. وللعمرة مرورًا بالمدينة يكون طريق المدورة هو المعتاد، ويذكر عرض السعر المنفذ الذي بُني عليه.",
          ],
        },
        {
          h: "المدينة المنورة أولًا ثم مكة",
          p: [
            "تقسم أغلب العائلات الطريق في المدينة المنورة، فتزور المسجد النبوي و[مزارات المدينة](services/umrah-transport/madinah-ziyarat)، ثم تتابع نحو 450 كم إلى مكة. وعند الخروج من المدينة للعمرة يكون الميقات ذا الحليفة المعروف بأبيار علي، ويتوقف السائق هناك. وإن اتجهت إلى مكة مباشرة دون المرور بالمدينة فاسأل من تثق بعلمه عن الميقات على ذلك الطريق.",
          ],
        },
        {
          h: "أيام الذروة والانتظار في المنافذ",
          p: [
            "تجلب الإجازات المدرسية زحامًا كبيرًا. وقد نقلت صحيفة جوردان تايمز أن عائلات انتظرت حتى 72 ساعة في المنافذ خلال ذروة العطلة الشتوية. والسيارة الخاصة لا تتجاوز الطابور، فسافر خارج أيام الذروة إن استطعت واجعل خطتك مرنة. ولا تبيع RideSaudi مقاعد مشتركة: السيارة لمجموعتك وحدها.",
          ],
        },
        {
          h: "التصاريح والوثائق والعودة إلى عمّان",
          p: [
            "تُحجز مواعيد العمرة عبر منصة نسك، وتعتمد شروط دخول السعودية على الجنسية. ولا تصدر RideSaudi تأشيرات أو تصاريح؛ فتحقق لدى الجهات الرسمية. وإمكانية عبور مركبة وسائق محددين تُؤكَّد في عرض السعر. ويمكن طلب العودة من مكة أو جدة أو المدينة المنورة إلى عمّان في الطلب نفسه.",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب عمّان إلى مكة",
        items: ["مكان الاستلام في عمّان أو مدينة أردنية أخرى والتاريخ", "عدد الليالي في المدينة المنورة ومكة وأسماء الفنادق", "جنسية كل راكب وحالة إقامته", "البالغون والأطفال وكبار السن والحقائب", "المنفذ المفضل إن وجد", "تاريخ العودة إلى الأردن"],
      },
      faqs: [
        { q: "كم كيلو من عمّان إلى مكة بالسيارة؟", a: "نحو 1465 كم بحسب روم تو ريو، الذي يقدّر القيادة بقرابة 18 ساعة قبل وقت المنفذ والاستراحات." },
        { q: "أي منفذ يستخدمه الأردنيون للعمرة برًّا؟", a: "غالبًا المدورة ويقابله حالة عمار، والعمري ويقابله الحديثة. وطريق المدورة يقود إلى تبوك والمدينة المنورة." },
        { q: "أين الميقات للقادم من الأردن عبر المدينة المنورة؟", a: "من يخرج من المدينة المنورة إلى مكة يحرم من ذي الحليفة المعروف بأبيار علي." },
        { q: "هل تعيدوننا من مكة إلى عمّان؟", a: "نعم. يمكنك طلب العودة من مكة أو جدة أو المدينة المنورة إلى عمّان في الطلب نفسه." },
        { q: "هل يزدحم المنفذ في الإجازات المدرسية؟", a: "قد يزدحم. ونقلت جوردان تايمز انتظارًا حتى 72 ساعة في أوقات الذروة، فتجنب أكثر الأيام ازدحامًا إن استطعت." },
      ],
    },
  },
};

const dammamAbuDhabi: ServicePage = {
  path: DAMMAM_ABU_DHABI,
  parent: `${X}/uae`,
  variant: "default",
  service: "crossborder",
  related: [`${X}/uae`, `${I}/dammam-to-dubai`, `${I}/riyadh-to-abu-dhabi`, `${I}/dammam-to-doha`, `${C}/dammam`, `${A}/dammam-airport`, GMC, STARIA],
  updated: U,
  copy: {
    en: {
      nav: "Dammam to Abu Dhabi",
      title: "Dammam to Abu Dhabi Private Car via Batha",
      description: "Private car with a driver from Dammam, Al Khobar or Dhahran to Abu Dhabi, Ruwais or Al Ain through the Batha and Ghuwaifat crossing. About 680 to 750 km. Get a quotation.",
      h1: "Dammam to Abu Dhabi by private car through the Batha crossing",
      eyebrow: "Cross-border · Eastern Province → Abu Dhabi",
      answer: "A private Dammam to Abu Dhabi transfer is a pre-booked car with a driver from Dammam, Al Khobar or Dhahran to Abu Dhabi, leaving Saudi Arabia at Al Batha and entering the UAE at Ghuwaifat. Rome2Rio gives about 684 km and some six hours of driving from Dhahran; other calculators give more, so plan for a full day with the border. RideSaudi quotes each journey individually.",
      summary: "A private road journey from the Eastern Province to Abu Dhabi through Batha and Ghuwaifat.",
      sections: [
        {
          h: "Shorter than Dubai, same road",
          p: [
            "From the Eastern Province the road runs south through the Al Ahsa area to Al Batha, crosses at Ghuwaifat and follows the coast of the emirate of Abu Dhabi. Abu Dhabi city is reached well before Dubai, so this is the shorter journey; if Dubai is your real destination, read [Dammam to Dubai](services/intercity-transfers/dammam-to-dubai).",
          ],
        },
        {
          h: "Where you are going in Abu Dhabi",
          p: [
            "Name the destination exactly: Zayed International Airport, a hotel on the Corniche, Yas or Saadiyat Island, Khalifa City, Mussafah or a private address. Ruwais and the Al Dhafra region lie on the way, before the city, which suits plant and project staff. Al Ain is a separate leg inland and changes the quotation.",
          ],
        },
        {
          h: "Planning the day",
          p: [
            "Leave early so the border falls in daytime. Breaks for prayer, meals and fuel belong in the plan, and border processing time varies, so we do not publish or promise it. For a flight from Zayed International Airport on the same day, leave a wide margin or travel the day before.",
          ],
        },
        {
          h: "Documents, vehicle permission and the return",
          p: [
            "UAE entry and Saudi re-entry rules depend on nationality, residency and purpose; check each passenger with the official authorities, as RideSaudi does not issue visas. Whether a specific vehicle and driver can cross is confirmed in the quotation. The Abu Dhabi to Dammam journey can be requested in the same enquiry.",
          ],
        },
      ],
      checklist: {
        h: "Include this in your Dammam to Abu Dhabi enquiry",
        items: ["Direction, date and earliest departure time", "Pickup in Dammam, Al Khobar or Dhahran, and exact Abu Dhabi destination", "Nationality and residency status of each passenger", "Passengers and luggage", "Flight time if you are going to Zayed International Airport", "Return date, if any"],
      },
      faqs: [
        { q: "How far is Dammam from Abu Dhabi by road?", a: "Rome2Rio gives about 684 km from Dhahran and other calculators give up to about 750 km. Border time is extra." },
        { q: "Which border is used from Dammam to Abu Dhabi?", a: "Al Batha on the Saudi side and Ghuwaifat on the UAE side, the same crossing as for Dubai." },
        { q: "Can you drop us in Ruwais on the way?", a: "Yes. Ruwais lies on the road before Abu Dhabi city. Name the site or camp in the enquiry." },
        { q: "Can you bring us from Abu Dhabi to Al Khobar?", a: "You can request the journey in that direction. Saudi entry rules apply to every passenger." },
        { q: "Is Dammam to Abu Dhabi a day trip?", a: "The drive fits in one day, but with the border it is a long one. A same-day return is possible to request, with waiting time quoted." },
      ],
    },
    ar: {
      nav: "الدمام إلى أبوظبي",
      title: "من الدمام إلى أبوظبي بسيارة خاصة عبر البطحاء",
      description: "سيارة خاصة بسائق من الدمام أو الخبر أو الظهران إلى أبوظبي أو الرويس أو العين عبر منفذ البطحاء والغويفات. نحو 680 إلى 750 كم. اطلب عرض سعر.",
      h1: "من الدمام إلى أبوظبي بسيارة خاصة عبر منفذ البطحاء",
      eyebrow: "عبر الحدود · من المنطقة الشرقية إلى أبوظبي",
      answer: "التوصيل الخاص من الدمام إلى أبوظبي سيارة بسائق محجوزة مسبقًا من الدمام أو الخبر أو الظهران إلى أبوظبي، بالخروج من السعودية عبر منفذ البطحاء والدخول إلى الإمارات عبر الغويفات. ويقدّر روم تو ريو المسافة من الظهران بنحو 684 كم وقرابة ست ساعات قيادة، وتذكر حاسبات أخرى أكثر من ذلك، فخطط ليوم كامل مع المنفذ. تُسعِّر RideSaudi كل رحلة على حدة.",
      summary: "رحلة برية خاصة من المنطقة الشرقية إلى أبوظبي عبر البطحاء والغويفات.",
      sections: [
        {
          h: "أقصر من دبي وعلى الطريق نفسه",
          p: [
            "يتجه الطريق من المنطقة الشرقية جنوبًا عبر منطقة الأحساء إلى البطحاء، ثم يعبر من الغويفات ويسير مع ساحل إمارة أبوظبي. وتصل إلى مدينة أبوظبي قبل دبي بمسافة كبيرة، فهذه الرحلة الأقصر؛ وإن كانت دبي وجهتك الفعلية فاقرأ صفحة [الدمام إلى دبي](services/intercity-transfers/dammam-to-dubai).",
          ],
        },
        {
          h: "وجهتك في أبوظبي",
          p: [
            "حدّد الوجهة بدقة: مطار زايد الدولي، أو فندق على الكورنيش، أو جزيرة ياس أو السعديات، أو مدينة خليفة، أو مصفح، أو عنوان خاص. والرويس ومنطقة الظفرة على الطريق قبل المدينة، وهذا يناسب موظفي المصانع والمشاريع. أما العين فمرحلة منفصلة إلى الداخل وتغيّر عرض السعر.",
          ],
        },
        {
          h: "التخطيط ليوم السفر",
          p: [
            "انطلق مبكرًا ليكون المنفذ نهارًا. واستراحات الصلاة والطعام والوقود جزء من الخطة، وزمن الإجراءات في المنفذ متغير فلا ننشره ولا نعد به. وإن كانت لديك رحلة طيران من مطار زايد الدولي في اليوم نفسه فاترك هامشًا واسعًا أو سافر قبلها بيوم.",
          ],
        },
        {
          h: "الوثائق وتصريح المركبة والعودة",
          p: [
            "تعتمد شروط دخول الإمارات والعودة إلى السعودية على الجنسية والإقامة والغرض؛ فتحقق من حالة كل راكب لدى الجهات الرسمية، إذ لا تصدر RideSaudi تأشيرات. وإمكانية عبور مركبة وسائق محددين تُؤكَّد في عرض السعر. ويمكن طلب الرحلة من أبوظبي إلى الدمام في الطلب نفسه.",
          ],
        },
      ],
      checklist: {
        h: "ما الذي تضيفه إلى طلب الدمام إلى أبوظبي",
        items: ["الاتجاه والتاريخ وأبكر وقت للانطلاق", "الاستلام من الدمام أو الخبر أو الظهران والوجهة في أبوظبي بدقة", "جنسية كل راكب وحالة إقامته", "الركاب والحقائب", "موعد الرحلة إن كانت الوجهة مطار زايد الدولي", "تاريخ العودة إن وجد"],
      },
      faqs: [
        { q: "كم تبعد الدمام عن أبوظبي بالسيارة؟", a: "يقدّرها روم تو ريو بنحو 684 كم من الظهران، وتذكر حاسبات أخرى حتى نحو 750 كم. ووقت المنفذ إضافي." },
        { q: "أي منفذ يُستخدم من الدمام إلى أبوظبي؟", a: "منفذ البطحاء في الجانب السعودي والغويفات في الجانب الإماراتي، وهو المنفذ نفسه المستخدم إلى دبي." },
        { q: "هل توصلوننا إلى الرويس في الطريق؟", a: "نعم. الرويس على الطريق قبل مدينة أبوظبي. اذكر الموقع أو السكن في الطلب." },
        { q: "هل تستلموننا من أبوظبي إلى الخبر؟", a: "يمكنك طلب الرحلة بهذا الاتجاه. وتنطبق شروط دخول السعودية على كل راكب." },
        { q: "هل يمكن الذهاب من الدمام إلى أبوظبي والعودة في يوم واحد؟", a: "القيادة تتسع ليوم واحد لكنه يوم طويل مع المنفذ. ويمكن طلب عودة في اليوم نفسه ويُسعَّر وقت الانتظار." },
      ],
    },
  },
};

export const crossBorderPhase5Pages: ServicePage[] = [oman, riyadhMuscat, muscatMakkah, ammanMakkah, dammamAbuDhabi];

type L = Record<Locale, string>;
/** Sentences added to the last paragraph of an existing page's last section, so readers and Google reach the new pages. */
const links: { path: string; text: L }[] = [
  {
    path: X,
    text: {
      en: "Oman can now be reached directly across the Empty Quarter: see [Saudi Arabia to Oman](services/cross-border-transfers/oman) and [Riyadh to Muscat](services/intercity-transfers/riyadh-to-muscat).",
      ar: "ويمكن الآن الوصول إلى سلطنة عمان مباشرة عبر الربع الخالي: راجع [السعودية إلى سلطنة عمان](services/cross-border-transfers/oman) و[الرياض إلى مسقط](services/intercity-transfers/riyadh-to-muscat).",
    },
  },
  {
    path: `${X}/uae`,
    text: {
      en: "From the Eastern Province, see [Dammam to Abu Dhabi](services/intercity-transfers/dammam-to-abu-dhabi). Going on to Oman? The direct road is on [Saudi Arabia to Oman](services/cross-border-transfers/oman).",
      ar: "ومن المنطقة الشرقية راجع [الدمام إلى أبوظبي](services/intercity-transfers/dammam-to-abu-dhabi). وإن كنت متجهًا إلى سلطنة عمان فالطريق المباشر في صفحة [السعودية إلى سلطنة عمان](services/cross-border-transfers/oman).",
    },
  },
  {
    path: `${I}/riyadh-to-abu-dhabi`,
    text: {
      en: "Heading to Oman instead? The direct road skips the UAE: see [Riyadh to Muscat](services/intercity-transfers/riyadh-to-muscat).",
      ar: "وإن كانت وجهتك سلطنة عمان فالطريق المباشر لا يمر بالإمارات: راجع [الرياض إلى مسقط](services/intercity-transfers/riyadh-to-muscat).",
    },
  },
  {
    path: `${I}/dammam-to-dubai`,
    text: {
      en: "Only going as far as Abu Dhabi? See [Dammam to Abu Dhabi](services/intercity-transfers/dammam-to-abu-dhabi).",
      ar: "وإن كانت وجهتك أبوظبي فقط فراجع [الدمام إلى أبوظبي](services/intercity-transfers/dammam-to-abu-dhabi).",
    },
  },
  {
    path: `${C}/dammam`,
    text: {
      en: "Across the border, see [Dammam to Abu Dhabi](services/intercity-transfers/dammam-to-abu-dhabi).",
      ar: "وعبر الحدود راجع [الدمام إلى أبوظبي](services/intercity-transfers/dammam-to-abu-dhabi).",
    },
  },
  {
    path: `${X}/jordan`,
    text: {
      en: "For Umrah by road from Jordan, see [Amman to Makkah through Madinah](services/intercity-transfers/amman-to-makkah).",
      ar: "وللعمرة برًّا من الأردن راجع [من عمّان إلى مكة مرورًا بالمدينة](services/intercity-transfers/amman-to-makkah).",
    },
  },
  {
    path: `${I}/tabuk-to-amman`,
    text: {
      en: "Pilgrims coming the other way for Umrah use the same crossing: see [Amman to Makkah](services/intercity-transfers/amman-to-makkah).",
      ar: "ويستخدم المعتمرون القادمون في الاتجاه المعاكس المنفذ نفسه: راجع [من عمّان إلى مكة](services/intercity-transfers/amman-to-makkah).",
    },
  },
  {
    path: `${I}/riyadh-to-makkah`,
    text: {
      en: "Families from Oman also take this road on the last day: see [Muscat to Makkah](services/intercity-transfers/muscat-to-makkah).",
      ar: "وتسلك العائلات القادمة من سلطنة عمان هذا الطريق في اليوم الأخير أيضًا: راجع [من مسقط إلى مكة](services/intercity-transfers/muscat-to-makkah).",
    },
  },
  {
    path: `${I}/madinah-to-makkah`,
    text: {
      en: "Coming from Jordan for Umrah? See [Amman to Makkah](services/intercity-transfers/amman-to-makkah).",
      ar: "قادم من الأردن للعمرة؟ راجع [من عمّان إلى مكة](services/intercity-transfers/amman-to-makkah).",
    },
  },
  {
    path: UM,
    text: {
      en: "From Oman and Jordan by road, see [Muscat to Makkah](services/intercity-transfers/muscat-to-makkah) and [Amman to Makkah](services/intercity-transfers/amman-to-makkah).",
      ar: "وبرًّا من سلطنة عمان والأردن راجع [من مسقط إلى مكة](services/intercity-transfers/muscat-to-makkah) و[من عمّان إلى مكة](services/intercity-transfers/amman-to-makkah).",
    },
  },
  {
    path: `${C}/riyadh`,
    text: {
      en: "Across the Empty Quarter, see [Riyadh to Muscat](services/intercity-transfers/riyadh-to-muscat).",
      ar: "وعبر الربع الخالي راجع [الرياض إلى مسقط](services/intercity-transfers/riyadh-to-muscat).",
    },
  },
];

export function applyCrossBorderPhase5(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`cross-border-2026-12-17: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const secs = p.copy[l].sections;
      const s = secs[secs.length - 1];
      if (!s) throw new Error(`cross-border-2026-12-17: no section on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    for (const target of NEW) if (a.text.en.includes(target) && !p.related.includes(target)) p.related.push(target);
  }
}
