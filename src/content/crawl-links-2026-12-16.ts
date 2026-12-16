import type { ServicePage } from "./types";

/**
 * Authority pass for the weakest location pages, 16 Dec 2026. Counted in the built site (links inside <main> only), these
 * city and airport pages had the fewest internal links pointing at them: Qassim airport 3, Hafar Al Batin 3, Buraydah 4,
 * King Abdullah Economic City 5, Najran 5, Al Ahsa airport 6, Jazan 6, Khamis Mushait 6 (Riyadh city has 41, Jeddah
 * airport 38). Each link below comes from a neighbouring page on the same road or in the same region, where a reader
 * would actually want the target: the source names the target town in its text, or (Khamis Mushait) the two cities form one
 * urban area. No link is added to a page that already lists it. An unknown path fails the build.
 */
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;

export const crawlLinks1216: Record<string, string[]> = {
  // Al Qassim: Buraydah and its airport
  [`${I}/riyadh-to-buraydah`]: [`${A}/qassim-airport`, `${C}/buraidah`],
  [`${I}/riyadh-to-hail`]: [`${C}/buraidah`, `${A}/qassim-airport`],
  [`${I}/dammam-to-madinah`]: [`${C}/buraidah`],
  // North-east: Hafar Al Batin
  [`${I}/riyadh-to-hafar-al-batin`]: [`${C}/hafar-al-batin`],
  // Jeddah coast: King Abdullah Economic City
  [`${A}/jeddah-airport`]: [`${C}/king-abdullah-economic-city`],
  [`${C}/jeddah`]: [`${C}/king-abdullah-economic-city`],
  // South: Abha, Khamis Mushait, Najran, Jazan
  [`${C}/abha`]: [`${C}/khamis-mushait`, `${C}/jazan`],
  [`${I}/riyadh-to-abha`]: [`${C}/khamis-mushait`],
  [`${I}/jeddah-to-abha`]: [`${C}/khamis-mushait`],
  [`${I}/riyadh-to-najran`]: [`${C}/najran`],
  [`${I}/abha-to-jazan`]: [`${C}/jazan`],
  [`${I}/jeddah-to-jazan`]: [`${C}/jazan`],
  // East: Al Ahsa airport
  [`${I}/riyadh-to-al-ahsa`]: [`${A}/al-ahsa-airport`],
  [`${I}/dammam-to-al-ahsa`]: [`${A}/al-ahsa-airport`],
  [`${C}/al-ahsa`]: [`${A}/al-ahsa-airport`],
};

export function applyCrawlLinks1216(pages: ServicePage[]) {
  const byPath = new Map(pages.map((p) => [p.path, p]));
  for (const [source, targets] of Object.entries(crawlLinks1216)) {
    const page = byPath.get(source);
    if (!page) throw new Error(`crawlLinks1216: unknown source page ${source}`);
    for (const t of targets) {
      if (!byPath.has(t)) throw new Error(`crawlLinks1216: unknown target page ${t}`);
      if (t !== source && !page.related.includes(t)) page.related.push(t);
    }
  }
}
