/**
 * Suggestions for the pickup / destination fields. Visitors can still type any address: this list only speeds up the
 * common answers. Matching works in both languages; the suggestion is shown in the page's language.
 * Places only (no claims about service): airports, cities, holy sites, stations and the cross-border cities RideSaudi
 * already has pages for.
 */
export type Place = { en: string; ar: string; kind: "airport" | "city" | "landmark" | "station"; code?: string };

export const PLACES: Place[] = [
  { en: "Jeddah Airport (JED)", ar: "مطار جدة", kind: "airport", code: "JED" },
  { en: "Riyadh Airport (RUH)", ar: "مطار الرياض", kind: "airport", code: "RUH" },
  { en: "Madinah Airport (MED)", ar: "مطار المدينة المنورة", kind: "airport", code: "MED" },
  { en: "Dammam Airport (DMM)", ar: "مطار الدمام", kind: "airport", code: "DMM" },
  { en: "Taif Airport (TIF)", ar: "مطار الطائف", kind: "airport", code: "TIF" },
  { en: "AlUla Airport (ULH)", ar: "مطار العلا", kind: "airport", code: "ULH" },
  { en: "Abha Airport (AHB)", ar: "مطار أبها", kind: "airport", code: "AHB" },
  { en: "Tabuk Airport (TUU)", ar: "مطار تبوك", kind: "airport", code: "TUU" },
  { en: "Yanbu Airport (YNB)", ar: "مطار ينبع", kind: "airport", code: "YNB" },
  { en: "Makkah", ar: "مكة المكرمة", kind: "city" },
  { en: "Masjid al-Haram, Makkah", ar: "المسجد الحرام، مكة المكرمة", kind: "landmark" },
  { en: "Madinah", ar: "المدينة المنورة", kind: "city" },
  { en: "Masjid an-Nabawi, Madinah", ar: "المسجد النبوي، المدينة المنورة", kind: "landmark" },
  { en: "Jeddah", ar: "جدة", kind: "city" },
  { en: "Riyadh", ar: "الرياض", kind: "city" },
  { en: "Dammam", ar: "الدمام", kind: "city" },
  { en: "Al Khobar", ar: "الخبر", kind: "city" },
  { en: "Dhahran", ar: "الظهران", kind: "city" },
  { en: "Jubail", ar: "الجبيل", kind: "city" },
  { en: "Al Ahsa", ar: "الأحساء", kind: "city" },
  { en: "Taif", ar: "الطائف", kind: "city" },
  { en: "AlUla", ar: "العلا", kind: "city" },
  { en: "Abha", ar: "أبها", kind: "city" },
  { en: "Khamis Mushait", ar: "خميس مشيط", kind: "city" },
  { en: "Tabuk", ar: "تبوك", kind: "city" },
  { en: "Yanbu", ar: "ينبع", kind: "city" },
  { en: "Al Baha", ar: "الباحة", kind: "city" },
  { en: "Hail", ar: "حائل", kind: "city" },
  { en: "Buraidah (Qassim)", ar: "بريدة (القصيم)", kind: "city" },
  { en: "Jazan", ar: "جازان", kind: "city" },
  { en: "Najran", ar: "نجران", kind: "city" },
  { en: "King Abdullah Economic City (KAEC)", ar: "مدينة الملك عبدالله الاقتصادية", kind: "city" },
  { en: "Haramain Train Station, Makkah", ar: "محطة قطار الحرمين، مكة المكرمة", kind: "station" },
  { en: "Haramain Train Station, Madinah", ar: "محطة قطار الحرمين، المدينة المنورة", kind: "station" },
  { en: "Haramain Train Station, Jeddah (Al Sulimaniyah)", ar: "محطة قطار الحرمين، جدة (السليمانية)", kind: "station" },
  { en: "Doha, Qatar", ar: "الدوحة، قطر", kind: "city" },
  { en: "Manama, Bahrain", ar: "المنامة، البحرين", kind: "city" },
  { en: "Kuwait City, Kuwait", ar: "مدينة الكويت، الكويت", kind: "city" },
  { en: "Amman, Jordan", ar: "عمّان، الأردن", kind: "city" },
];

/** Folds Arabic letter variants and case so "makka", "مكه" and "Makkah" all match. */
export function fold(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ًͯ-ٰٟ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/^ال/, "")
    .replace(/\s+ال/g, " ")
    .replace(/[^\p{L}\p{N} ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function suggestPlaces(query: string, locale: "en" | "ar", limit = 6): string[] {
  const q = fold(query);
  if (q.length < 1) return [];
  const scored: { label: string; score: number }[] = [];
  for (const p of PLACES) {
    const hay = [fold(p.en), fold(p.ar), p.code?.toLowerCase() ?? ""];
    let score = -1;
    for (const h of hay) {
      if (!h) continue;
      if (h.startsWith(q)) score = Math.max(score, 3);
      else if (h.split(" ").some((w) => w.startsWith(q))) score = Math.max(score, 2);
      else if (q.length >= 3 && h.includes(q)) score = Math.max(score, 1);
    }
    if (score >= 0) scored.push({ label: p[locale], score: score + (p.kind === "airport" ? 0.1 : 0) });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.label).filter((l) => fold(l) !== q);
}
