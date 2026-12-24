/**
 * Paste-to-booking parser for the CRM "Add booking" page. Pure and dependency-free so it also runs in the browser
 * (live preview while staff paste). It reads whatever text arrives (WhatsApp chat export, the site's pre-filled
 * WhatsApp message in Arabic, an email, a hand-typed line) and returns the fields it is reasonably sure about.
 * Rule: the LAST mention wins for date, time, price and vehicle, because customers change their mind later in a chat.
 * Staff always review the result in the form before saving; nothing is stored from the parser directly.
 */
export type ParsedBooking = {
  name?: string;
  phone?: string;
  email?: string;
  pickup?: string;
  dropoff?: string;
  date?: string;   // YYYY-MM-DD
  time?: string;   // HH:MM
  adults?: number;
  bags?: number;
  vehicle?: string;
  tripType?: "one_way" | "round_trip";
  price?: string;
  reference?: string;
  /** Field keys that were found, so the UI can mark them. */
  found: string[];
};

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
export const normalizeDigits = (s: string) =>
  s.replace(/[٠-٩۰-۹]/g, (c) => String(AR_DIGITS.includes(c) ? AR_DIGITS.indexOf(c) : FA_DIGITS.indexOf(c)));

const MONTHS: Record<string, number> = {
  jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4, may: 5, jun: 6, june: 6, jul: 7, july: 7,
  aug: 8, august: 8, sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
  "يناير": 1, "فبراير": 2, "مارس": 3, "أبريل": 4, "ابريل": 4, "مايو": 5, "يونيو": 6, "يوليو": 7, "أغسطس": 8, "اغسطس": 8,
  "سبتمبر": 9, "أكتوبر": 10, "اكتوبر": 10, "نوفمبر": 11, "ديسمبر": 12,
};
const WEEKDAYS: Record<string, number> = {
  sunday: 0, sun: 0, monday: 1, mon: 1, tuesday: 2, tue: 2, tues: 2, wednesday: 3, wed: 3, thursday: 4, thu: 4, thur: 4, thurs: 4,
  friday: 5, fri: 5, saturday: 6, sat: 6,
  "الأحد": 0, "الاحد": 0, "الإثنين": 1, "الاثنين": 1, "الإتنين": 1, "الثلاثاء": 2, "الأربعاء": 3, "الاربعاء": 3, "الخميس": 4, "الجمعة": 5, "السبت": 6,
};
const VEHICLES: [RegExp, string][] = [
  [/\b(?:ford\s*)?taurus\b|توروس|تورس/i, "Ford Taurus"],
  [/\baccord\b|اكورد|أكورد/i, "Honda Accord"],
  [/\blexus\s*es\b/i, "Lexus ES"],
  [/\b(?:mercedes\s*)?s[\s-]?class\b/i, "Mercedes S-Class"],
  [/\b(?:gmc\s*)?yukon\b|يوكن/i, "GMC Yukon"],
  [/\bsuburban\b|سوبربان|سابربان/i, "Chevrolet Suburban"],
  [/\btahoe\b|تاهو/i, "Chevrolet Tahoe"],
  [/\bprado\b|برادو/i, "Toyota Prado"],
  [/\bstaria\b|ستاريا/i, "Hyundai Staria"],
  [/\bcamry\b|كامري/i, "Toyota Camry"],
  [/\bsonata\b|سوناتا/i, "Hyundai Sonata"],
  [/\bsedan\b|سيدان/i, "Sedan"],
  [/\bsuv\b|دفع رباعي/i, "SUV"],
  [/\bhiace\b|هايس/i, "Toyota Hiace"],
  [/\bcoaster\b|كوستر/i, "Coaster"],
  [/\bmini ?bus\b|ميني باص/i, "Minibus"],
  [/\bvan\b|فان/i, "Van"],
];

/** Places staff type without capitals ("riyadh to dammam"), including the Roman Urdu "riyadh se dammam". */
const CITIES = ["riyadh airport", "dammam airport", "jeddah airport", "madinah airport", "medina airport", "bahrain airport", "doha airport", "riyadh", "jeddah", "dammam", "makkah", "mecca", "madinah", "medina",
  "al khobar", "khobar", "dhahran", "jubail", "al ahsa", "hofuf", "taif", "tabuk", "abha", "khamis mushait", "jazan", "najran", "hail", "buraidah", "qassim", "alula", "al ula", "yanbu", "neom", "hafar al batin",
  "dubai", "abu dhabi", "sharjah", "doha", "bahrain", "manama", "kuwait", "kuwait city", "muscat", "amman", "aqaba"].sort((a, b) => b.length - a.length).join("|");
const titleCase = (s: string) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => {
  if (m < 1 || m > 12 || d < 1 || d > 31) return undefined;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCMonth() === m - 1 ? `${y}-${pad(m)}-${pad(d)}` : undefined;
};
const addDays = (ymd: string, n: number) => {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const clean = (s: string) => s.replace(/[\s‎‏]+/g, " ").replace(/^[\s,:;.\-–—]+|[\s,:;.\-–—،]+$/g, "").trim();

/** Normalises a phone to "+966 5X XXX XXXX" (Saudi) or "+<digits>" (other). Returns undefined when it does not look like one. */
export function normalizePhone(raw: string): string | undefined {
  let d = normalizeDigits(raw).replace(/[^\d+]/g, "");
  if (d.startsWith("00")) d = "+" + d.slice(2);
  if (/^05\d{8}$/.test(d)) d = "+966" + d.slice(1);
  else if (/^5\d{8}$/.test(d)) d = "+966" + d;
  else if (/^966\d{9}$/.test(d)) d = "+" + d;
  if (!d.startsWith("+")) return undefined;
  const digits = d.slice(1);
  if (digits.length < 8 || digits.length > 15) return undefined;
  const m = /^966(5\d)(\d{3})(\d{4})$/.exec(digits);
  return m ? `+966 ${m[1]} ${m[2]} ${m[3]}` : d;
}

const OWN_SENDERS = /^(ride\s?saudi|ridesaudi|رايد\s?سعودي)/i;

export function parseBooking(input: string, today = new Date().toISOString().slice(0, 10)): ParsedBooking {
  const found: string[] = [];
  const out: ParsedBooking = { found };
  // Bullets and WhatsApp bold marks in front of a label ("• Pickup:", "*Name:*") are only decoration.
  const raw = normalizeDigits(input || "").replace(/\r/g, "").replace(/\*/g, "").replace(/^[ \t]*(?:[•●▪◦‣·]+|[-–](?=\s))[ \t]*/gm, "");
  if (!raw.trim()) return out;

  // 1. Split a WhatsApp export into sender + message so "[12/5, 5:31 PM]" is never read as a date or time.
  type Msg = { sender: string; text: string; ours: boolean };
  const msgs: Msg[] = [];
  const HEADER = /^\s*\[?\d{1,2}\/\d{1,2}(?:\/\d{2,4})?,?\s+\d{1,2}:\d{2}(?::\d{2})?\s*(?:[AaPp][Mm])?\]?\s*[-–]?\s*([^:]{1,60}?):\s?(.*)$/;
  const lines = raw.split("\n");
  const chat = HEADER.test(lines.find((l) => l.trim()) ?? "");
  for (const line of lines) {
    const m = HEADER.exec(line);
    if (m) msgs.push({ sender: m[1].trim(), text: m[2], ours: OWN_SENDERS.test(m[1].trim()) });
    else if (chat && msgs.length) msgs[msgs.length - 1].text += "\n" + line;
    else msgs.push({ sender: "", text: line, ours: false });
  }
  const customerText = msgs.filter((m) => !m.ours).map((m) => m.text).join("\n");
  const allText = msgs.map((m) => m.text).join("\n");
  const text = customerText.trim() ? customerText : allText;

  // 2. Contact details.
  const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.exec(allText);
  if (email) { out.email = email[0]; found.push("email"); }

  const senderPhone = msgs.find((m) => !m.ours && normalizePhone(m.sender));
  let phone = senderPhone ? normalizePhone(senderPhone.sender) : undefined;
  if (!phone) {
    const re = /(?:\+|00)\d[\d\s().-]{7,17}\d|\b0?5\d[\s-]?\d{3}[\s-]?\d{4}\b|\b966[\s-]?5\d[\s-]?\d{3}[\s-]?\d{4}\b/g;
    for (const m of text.replace(/RS-\d{4}-\d{4}/g, "").matchAll(re)) {
      const p = normalizePhone(m[0]);
      if (p) { phone = p; break; }
    }
  }
  if (phone) { out.phone = phone; found.push("phone"); }

  const ref = /\bRS-\d{4}-\d{4}\b/.exec(allText);
  if (ref) { out.reference = ref[0]; found.push("reference"); }

  // 3. Name: "Name: X", "الاسم: X", "my name is X", or the WhatsApp contact name when it is not a number.
  const nameM = /(?:^|\n)\s*(?:(?:(?:full|customer|client|guest|passenger)(?:'s)?\s*)?name|customer|client|guest)\s*[:=\-]\s*([^\n,;]{2,60})/i.exec(text) || /(?:الاسم(?:\s*الكامل)?)\s*[:=\-]\s*([^\n,;]{2,60})/.exec(text)
    || /\bmy name is\s+([A-Za-z][A-Za-z .'-]{1,50}?)(?=[,.\n]|\s+and\b|$)/i.exec(text) || /(?:اسمي)\s+([^\n,.؛]{2,40})/.exec(text);
  const contactName = msgs.find((m) => !m.ours && m.sender && !normalizePhone(m.sender))?.sender;
  const name = nameM ? clean(nameM[1]) : contactName ? clean(contactName) : undefined;
  if (name) { out.name = name; found.push("name"); }

  // 4. Route.
  const stop = String.raw`(?=\s+(?:on|at|by|for|date|tomorrow|today|next|with|and|please|plz|بتاريخ|يوم|الساعة|لعدد|في|غدا|غداً|اليوم|مع)(?=\s|$)|\s+\d|[,.
;،]|$)`;
  const labelled = (re: RegExp) => { const m = re.exec(text); return m ? clean(m[1]) : undefined; };
  let pickup = labelled(/(?:^|\n)\s*(?:pick\s?-?up(?:\s*(?:location|point))?|origin|from)\s*[:=\-]\s*([^\n]{2,80})/i) || labelled(/(?:^|\n)\s*(?:موقع\s*)?(?:الانطلاق|الاستلام|من)\s*[:=\-]\s*([^\n]{2,80})/);
  let dropoff = labelled(/(?:^|\n)\s*(?:drop\s?-?off(?:\s*(?:location|point))?|destination|to)\s*[:=\-]\s*([^\n]{2,80})/i) || labelled(/(?:^|\n)\s*(?:موقع\s*)?(?:الوصول|الوجهة|إلى|الى)\s*[:=\-]\s*([^\n]{2,80})/);
  if (!pickup || !dropoff) {
    const en = [...text.matchAll(new RegExp(String.raw`\bfrom\s+([A-Za-z][\w .'’/&-]{1,50}?)\s+to\s+([A-Za-z][\w .'’/&-]{1,50}?)` + stop, "gi"))].pop();
    const ar = [...text.matchAll(new RegExp(String.raw`من\s+([^\n,.؛]{2,40}?)\s+(?:إلى|الى)\s+([^\n,.؛]{2,40}?)` + stop, "g"))].pop();
    const plain = [...text.matchAll(new RegExp(String.raw`(?:^|\n|\s)([A-Z][A-Za-z.'’-]+(?:\s[A-Z][A-Za-z.'’-]+){0,3})\s+(?:to|→|->|-)\s+([A-Z][A-Za-z.'’-]+(?:\s[A-Z][A-Za-z.'’-]+){0,3})` + stop, "g"))].pop();
    const known = [...text.matchAll(new RegExp(String.raw`\b(${CITIES})\s+(?:to|se|→|->|-)\s+(${CITIES})\b`, "gi"))].pop();
    const r = en ?? ar ?? plain ?? (known ? [known[0], titleCase(known[1]), titleCase(known[2])] : undefined);
    if (r) { pickup ||= clean(r[1]); dropoff ||= clean(r[2]); }
  }
  if (pickup) { out.pickup = pickup; found.push("pickup"); }
  if (dropoff) { out.dropoff = dropoff; found.push("dropoff"); }

  // 5. Date (last mention wins).
  const dates: { at: number; ymd: string }[] = [];
  const push = (at: number, ymd?: string) => { if (ymd) dates.push({ at, ymd }); };
  for (const m of text.matchAll(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/g)) push(m.index!, iso(+m[1], +m[2], +m[3]));
  for (const m of text.matchAll(/(?<![\d:])(\d{1,2})[/.](\d{1,2})[/.](20\d{2}|\d{2})(?![\d:])/g)) push(m.index!, iso(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]));
  const monthNames = Object.keys(MONTHS).join("|");
  for (const m of text.matchAll(new RegExp(String.raw`(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(${monthNames})[a-z]*\.?(?:\s*,?\s*(20\d{2}))?`, "gi"))) {
    const mo = MONTHS[m[2].toLowerCase()]; const year = m[3] ? +m[3] : +today.slice(0, 4);
    let y = iso(year, mo, +m[1]); if (y && !m[3] && y < today) y = iso(year + 1, mo, +m[1]);
    push(m.index!, y);
  }
  for (const m of text.matchAll(new RegExp(String.raw`\b(${monthNames})[a-z]*\.?\s+(\d{1,2})(?!\d)(?:st|nd|rd|th)?(?:\s*,?\s*(20\d{2}))?`, "gi"))) {
    const mo = MONTHS[m[1].toLowerCase()]; const year = m[3] ? +m[3] : +today.slice(0, 4);
    let y = iso(year, mo, +m[2]); if (y && !m[3] && y < today) y = iso(year + 1, mo, +m[2]);
    push(m.index!, y);
  }
  const todayDow = new Date(`${today}T00:00:00Z`).getUTCDay();
  for (const m of text.matchAll(/\b(today|tonight|tomorrow|tmrw|day after tomorrow)\b|(اليوم|الليلة|غدا|غداً|بكرة|بكره|بعد غد)/gi)) {
    const w = (m[1] || m[2]).toLowerCase();
    push(m.index!, /^(today|tonight|اليوم|الليلة)$/.test(w) ? today : /^(day after tomorrow|بعد غد)$/.test(w) ? addDays(today, 2) : addDays(today, 1));
  }
  for (const m of text.matchAll(/\b(aaj|kal|parso(?:n)?)\b/gi)) push(m.index!, addDays(today, { a: 0, k: 1, p: 2 }[m[1][0].toLowerCase() as "a" | "k" | "p"]));
  const wdNames = Object.keys(WEEKDAYS).join("|");
  for (const m of text.matchAll(new RegExp(String.raw`(?:^|[\s,(])(?:next\s+|on\s+|يوم\s+)?(${wdNames})(?=[\s,.)!?؟]|$)`, "gi"))) {
    const dow = WEEKDAYS[m[1].toLowerCase()];
    let diff = (dow - todayDow + 7) % 7; if (diff === 0) diff = 7;
    push(m.index!, addDays(today, diff));
  }
  dates.sort((a, b) => a.at - b.at);
  if (dates.length) { out.date = dates[dates.length - 1].ymd; found.push("date"); }

  // 6. Time (last mention wins).
  const times: { at: number; hm: string }[] = [];
  const hm = (h: number, mi: number, mer?: string) => {
    const x = (mer || "").toLowerCase().replace(/\./g, "");
    if (/^(pm|مساء|مساءً|مساءا|م|عصرا|ظهرا|ليلا)$/.test(x) && h < 12) h += 12;
    if (/^(am|صباحا|صباحًا|صباحاً|ص|فجرا)$/.test(x) && h === 12) h = 0;
    return h <= 23 && mi <= 59 ? `${pad(h)}:${pad(mi)}` : undefined;
  };
  const merid = String.raw`(?:\s*(am|pm|a\.m\.|p\.m\.|صباحا|صباحًا|صباحاً|مساء|مساءً|مساءا|ص|م|ظهرا|عصرا|ليلا|فجرا))?`;
  const noDateDigits = text.replace(/\b20\d{2}-\d{1,2}-\d{1,2}\b/g, (s) => " ".repeat(s.length)).replace(/\d{1,2}[/.]\d{1,2}[/.]\d{2,4}/g, (s) => " ".repeat(s.length));
  for (const m of noDateDigits.matchAll(new RegExp(String.raw`(?<![\d.])(\d{1,2})[:.](\d{2})` + merid, "gi"))) { const v = hm(+m[1], +m[2], m[3]); if (v) times.push({ at: m.index!, hm: v }); }
  for (const m of noDateDigits.matchAll(new RegExp(String.raw`(?<![\d:.])(\d{1,2})\s*(am|pm|a\.m\.|p\.m\.|صباحا|صباحًا|صباحاً|مساء|مساءً|مساءا|ظهرا|عصرا|ليلا|فجرا)(?![A-Za-z؀-ۿ])`, "gi"))) { const v = hm(+m[1], 0, m[2]); if (v) times.push({ at: m.index!, hm: v }); }
  for (const m of noDateDigits.matchAll(new RegExp(String.raw`(?:الساعة|\bat\b|\bby\b)\s*(\d{1,2})(?![\d:.])` + merid, "gi"))) { const v = hm(+m[1], 0, m[2]); if (v) times.push({ at: m.index!, hm: v }); }
  for (const m of noDateDigits.matchAll(/(?:\b(subah|savere|dopahar|dopehar|shaam|sham|raat)\s+)?(?:ko\s+)?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s*baje/gi)) {
    const part = (m[1] ?? "").toLowerCase(), h = +m[2];
    const mer = m[4] || (/^(subah|savere)$/.test(part) ? "am" : /^(sham|shaam|dopahar|dopehar)$/.test(part) ? "pm" : part === "raat" ? (h === 12 || h < 5 ? "am" : "pm") : undefined);
    const v = hm(h, +(m[3] ?? 0), mer); if (v) times.push({ at: m.index! + m[0].length, hm: v });
  }
  times.sort((a, b) => a.at - b.at);
  if (times.length) { out.time = times[times.length - 1].hm; found.push("time"); }

  // 7. Passengers, bags, trip type, vehicle, price.
  const pax = [...text.matchAll(/(\d{1,2})\s*(?:passengers?|pax|persons?|people|adults?|راكب|ركاب|اشخاص|أشخاص|شخص|افراد|أفراد)/gi)].pop();
  const paxAlt = /(?:passengers?|pax|persons?|people|adults?|عدد(?: الركاب)?|لعدد)\s*[:=\-]?\s*(\d{1,2})\b/i.exec(text);
  if (pax) { out.adults = +pax[1]; found.push("adults"); } else if (paxAlt) { out.adults = +paxAlt[1]; found.push("adults"); }
  const bags = [...text.matchAll(/(\d{1,2})\s*(?:bags?|luggage|suitcases?|حقيبة|حقائب|شنط|شنطة|شنطه)/gi)].pop();
  const bagsAlt = /(?:bags?|luggage|suitcases?|الحقائب)\s*[:=\-]\s*(\d{1,2})\b/i.exec(text);
  if (bagsAlt) { out.bags = +bagsAlt[1]; found.push("bags"); } else if (bags) { out.bags = +bags[1]; found.push("bags"); }
  if (/round\s*-?\s*trip|return\s+(?:trip|journey|ticket)|ذهاب\s*(?:و|ثم)?\s*عودة|ذهاب وإياب|رايح جاي/i.test(text)) { out.tripType = "round_trip"; found.push("tripType"); }
  else if (/one\s*-?\s*way|ذهاب فقط|اتجاه واحد/i.test(text)) { out.tripType = "one_way"; found.push("tripType"); }
  let vAt = -1;
  for (const [re, label] of VEHICLES) for (const m of text.matchAll(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g"))) if (m.index! >= vAt) { vAt = m.index!; out.vehicle = label; }
  const vehicleLine = labelled(/(?:^|\n)\s*(?:vehicle|car)(?:\s*(?:type|model))?\s*[:=\-]\s*([^\n]{2,60})/i);
  if (!out.vehicle && vehicleLine && !/^(?:any|not sure|tbc|n\/a)/i.test(vehicleLine)) out.vehicle = vehicleLine;
  if (out.vehicle) found.push("vehicle");
  const price = [...allText.matchAll(/(\d[\d,]{2,8}(?:\.\d{1,2})?)\s*(?:sar|sr|s\.r\.?|riyals?|ريال|﷼)|(?:sar|sr)\s*(\d[\d,]{2,8}(?:\.\d{1,2})?)/gi)].pop();
  const priceAlt = /\b(?:price|fare|rate|total|cost)\s*[:=\-]?\s*(\d[\d,]{2,8}(?:\.\d{1,2})?)\b(?!\s*km)/i.exec(allText);
  if (!price && priceAlt) { out.price = priceAlt[1].replace(/,/g, ""); found.push("price"); }
  if (price) { out.price = (price[1] || price[2]).replace(/,/g, ""); found.push("price"); }

  return out;
}

/** Message text shown in the CRM when a field is missing, so staff know what to ask the customer. */
export const REQUIRED_FIELDS: { key: "name" | "phone" | "pickup" | "dropoff" | "date" | "time"; label: string }[] = [
  { key: "name", label: "name" }, { key: "phone", label: "phone / WhatsApp" }, { key: "pickup", label: "pickup" },
  { key: "dropoff", label: "destination" }, { key: "date", label: "travel date" }, { key: "time", label: "pickup time" },
];
