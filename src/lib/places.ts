/**
 * Places the team works in, used to say where a driver works and to suggest a driver for a booking.
 * Pure functions, English and Arabic spellings. `country` marks places outside Saudi Arabia.
 */
export type Area = { key: string; label: string; country?: true; words: string[] };

export const AREAS: Area[] = [
  { key: "jeddah", label: "Jeddah", words: ["jeddah", "jiddah", "jedda", "jed", "king abdulaziz international", "جدة", "جده"] },
  { key: "makkah", label: "Makkah", words: ["makkah", "mecca", "makka", "مكة", "مكه"] },
  { key: "madinah", label: "Madinah", words: ["madinah", "medina", "madina", "med", "المدينة المنورة", "المدينه المنوره", "المدينة", "المدينه"] },
  { key: "taif", label: "Taif", words: ["taif", "الطائف"] },
  { key: "yanbu", label: "Yanbu", words: ["yanbu", "ينبع"] },
  { key: "riyadh", label: "Riyadh", words: ["riyadh", "riyad", "ruh", "king khalid international", "الرياض"] },
  { key: "eastern", label: "Dammam / Khobar", words: ["dammam", "khobar", "al khobar", "dhahran", "dmm", "jubail", "al ahsa", "hofuf", "king fahd international", "الدمام", "الخبر", "الظهران", "الجبيل", "الأحساء", "الاحساء", "الهفوف"] },
  { key: "north", label: "Tabuk / AlUla / NEOM", words: ["tabuk", "alula", "al ula", "neom", "hail", "haql", "تبوك", "العلا", "نيوم", "حائل", "حقل"] },
  { key: "south", label: "Abha / Jazan", words: ["abha", "khamis mushait", "jazan", "jizan", "najran", "al baha", "أبها", "ابها", "خميس مشيط", "جازان", "جيزان", "نجران", "الباحة"] },
  { key: "uae", label: "Dubai / UAE", country: true, words: ["dubai", "abu dhabi", "sharjah", "ajman", "al ain", "ras al khaimah", "uae", "united arab emirates", "دبي", "أبوظبي", "أبو ظبي", "ابوظبي", "ابو ظبي", "الشارقة", "عجمان", "العين", "الإمارات", "الامارات"] },
  { key: "kuwait", label: "Kuwait", country: true, words: ["kuwait", "kuwait city", "hawally", "salmiya", "الكويت"] },
  { key: "qatar", label: "Qatar", country: true, words: ["qatar", "doha", "قطر", "الدوحة", "الدوحه"] },
  { key: "bahrain", label: "Bahrain", country: true, words: ["bahrain", "manama", "البحرين", "المنامة", "المنامه"] },
  { key: "jordan", label: "Jordan", country: true, words: ["jordan", "amman", "aqaba", "petra", "wadi rum", "الأردن", "الاردن", "عمان الأردن", "العقبة", "العقبه", "البتراء"] },
  { key: "oman", label: "Oman", country: true, words: ["oman", "muscat", "salalah", "سلطنة عمان", "مسقط", "صلالة"] },
];
/** A driver who takes any border trip, not one country only. */
export const CROSS_BORDER = { key: "cross_border", label: "Cross-border (any)" } as const;
export const AREA_KEYS = [...AREAS.map((a) => a.key), CROSS_BORDER.key];
export const areaLabel = (k: string) => (k === CROSS_BORDER.key ? CROSS_BORDER.label : AREAS.find((a) => a.key === k)?.label ?? k);
const isBorderKey = (k: string) => k === CROSS_BORDER.key || !!AREAS.find((a) => a.key === k)?.country;

const norm = (s: string) => s.toLowerCase().normalize("NFKC").replace(/[ً-ْ]/g, "").replace(/[-_]/g, " ");
const patterns = AREAS.map((a) => ({
  key: a.key,
  re: new RegExp(`(?<![\\p{L}\\p{N}])[ول]?(?:${a.words.map((w) => norm(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "u"),
}));

/** Areas named in a free-text place ("Jeddah Airport T1" gives ["jeddah"]). */
export function areasIn(text: string): string[] {
  const t = norm(text);
  return patterns.filter((p) => p.re.test(t)).map((p) => p.key);
}

export const isCrossBorder = (pickup: string, dropoff: string) => [...areasIn(pickup), ...areasIn(dropoff)].some((k) => AREAS.find((a) => a.key === k)?.country);

export type DriverGroup = "saudi" | "cross_border" | "unset";
export const driverGroup = (areas: string[]): DriverGroup => (!areas.length ? "unset" : areas.some(isBorderKey) ? "cross_border" : "saudi");

export type SuggestableDriver = { id: string; name: string; areas: string[]; vehicleModel: string | null };
export type DriverMatch<T> = { driver: T; score: number; why: string };

/**
 * Best drivers for a route, best first. A border trip needs a driver who covers that country (or any border); a trip
 * inside Saudi Arabia needs one who covers the pickup or the destination. A matching car only breaks ties.
 */
export function suggestDrivers<T extends SuggestableDriver>(drivers: T[], ride: { pickup: string; dropoff: string; vehicle?: string | null }): DriverMatch<T>[] {
  const from = areasIn(ride.pickup), to = areasIn(ride.dropoff);
  const countries = [...from, ...to].filter(isBorderKey);
  const wanted = norm(ride.vehicle ?? "").split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2 && !["suv", "sedan", "car", "van", "black", "class", "seater"].includes(w));
  return drivers.map((driver) => {
    let score = 0;
    const why: string[] = [];
    if (countries.length) {
      const country = countries.find((k) => driver.areas.includes(k));
      if (country) { score += 100; why.push(`covers ${areaLabel(country)}`); }
      else if (driver.areas.includes(CROSS_BORDER.key)) { score += 45; why.push("does cross-border trips"); }
      else return { driver, score: 0, why: "" };
    }
    if (from.some((k) => !isBorderKey(k) && driver.areas.includes(k))) { score += 30; why.push(`works in ${areaLabel(from.find((k) => driver.areas.includes(k))!)}`); }
    if (to.some((k) => !isBorderKey(k) && driver.areas.includes(k))) { score += 15; if (!why.length) why.push(`goes to ${areaLabel(to.find((k) => driver.areas.includes(k))!)}`); }
    const car = norm(driver.vehicleModel ?? "");
    if (score && car && wanted.some((w) => car.includes(w))) { score += 5; why.push(driver.vehicleModel!); }
    return { driver, score, why: why.join(", ") };
  }).filter((m) => m.score > 0).sort((a, b) => b.score - a.score);
}
