import type { ServicePage } from "./types";

/**
 * Crawl paths, 2026-12-14. Search Console (28 days to 11 Dec, reports/GSC-DIAGNOSIS.md) shows 163 URLs as
 * "Discovered - currently not indexed": Google knows them but has never fetched them, and they include the booking pages
 * that matter most (Makkah-Madinah both ways, Riyadh-Dammam, Jeddah-Riyadh, the Umrah hub, the Riyadh, Jeddah, Makkah and
 * Madinah city pages, most Arabic airport pages). reports/INDEXATION-AUDIT.csv marks 76 of them "add links from crawled pages".
 *
 * Each source below is a page Google has already crawled and indexed (in at least one language), and each target is one of
 * those uncrawled pages on the same road, the reverse trip, the next leg or the city at either end. The link sits in the
 * source page's "related" list, which is part of its main content, in both languages. Sources and targets were checked
 * against the 514-URL audit: every source is indexed in at least one locale and every target is uncrawled in at least one.
 * An unknown path fails the build, as in link-boosts.ts.
 */
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;
const U = `${S}/umrah-transport`;

export const crawlLinks: Record<string, string[]> = {
  [`${I}/riyadh-to-jeddah`]: [`${I}/jeddah-to-riyadh`, `${C}/riyadh`, `${C}/jeddah`],
  [`${I}/riyadh-to-al-khobar`]: [`${I}/riyadh-to-dammam`, `${I}/dammam-to-riyadh`],
  [`${I}/al-khobar-to-riyadh`]: [`${I}/dammam-to-riyadh`, `${I}/riyadh-to-dammam`],
  [`${I}/riyadh-to-jubail`]: [`${I}/riyadh-to-dammam`],
  [`${I}/dammam-to-jubail`]: [`${I}/dammam-to-riyadh`],
  [`${I}/riyadh-to-al-ahsa`]: [`${I}/riyadh-to-dammam`, `${I}/dammam-to-al-ahsa`],
  [`${I}/makkah-to-riyadh`]: [`${I}/riyadh-to-makkah`, `${C}/makkah`],
  [`${I}/riyadh-to-madinah`]: [`${I}/madinah-to-makkah`, `${C}/madinah`],
  [`${I}/madinah-to-riyadh`]: [`${I}/madinah-to-makkah`, `${C}/madinah`],
  [`${I}/jeddah-to-madinah`]: [`${I}/madinah-to-jeddah`, `${I}/makkah-to-madinah`, `${C}/madinah`],
  [`${I}/jeddah-to-makkah`]: [`${I}/makkah-to-jeddah`, `${I}/makkah-to-madinah`, `${C}/makkah`, U],
  [`${I}/makkah-to-jeddah`]: [`${C}/jeddah`],
  [`${I}/makkah-to-taif`]: [`${I}/taif-to-makkah`],
  [`${I}/jeddah-to-taif`]: [`${I}/taif-to-makkah`, `${I}/riyadh-to-taif`],
  [`${I}/dammam-to-makkah`]: [`${I}/makkah-to-madinah`, U],
  [`${I}/dammam-to-madinah`]: [`${I}/madinah-to-makkah`],
  [`${I}/makkah-to-yanbu`]: [`${I}/madinah-to-yanbu`],
  [`${I}/riyadh-to-dubai`]: [`${I}/dammam-to-dubai`],
  [`${I}/dubai-to-riyadh`]: [`${I}/dammam-to-dubai`],
  [`${I}/riyadh-to-kuwait-city`]: [`${I}/kuwait-to-riyadh`],
  [`${I}/dammam-to-kuwait-city`]: [`${I}/kuwait-to-dammam`, `${I}/kuwait-to-riyadh`],
  [`${I}/doha-to-riyadh`]: [`${I}/riyadh-to-doha`],
  [`${I}/bahrain-to-dammam`]: [`${I}/dammam-to-bahrain`],
  [`${I}/hail-to-alula`]: [`${I}/madinah-to-alula`, `${I}/alula-to-madinah`],
  [`${I}/yanbu-to-alula`]: [`${I}/madinah-to-alula`, `${I}/alula-to-madinah`],
  [`${I}/tabuk-to-alula`]: [`${I}/madinah-to-alula`],
  [`${I}/jeddah-to-alula`]: [`${I}/alula-to-jeddah`, `${I}/madinah-to-alula`],
  [`${I}/riyadh-to-alula`]: [`${I}/alula-to-riyadh`],
  [`${I}/riyadh-to-yanbu`]: [`${I}/madinah-to-yanbu`],
  [`${I}/jeddah-to-yanbu`]: [`${I}/yanbu-to-jeddah`, `${I}/madinah-to-yanbu`],
  [`${I}/abha-to-jazan`]: [`${I}/jeddah-to-jazan`, `${I}/jazan-to-jeddah`],
  [`${I}/jeddah-to-tabuk`]: [`${I}/madinah-to-tabuk`],
  [`${I}/riyadh-to-tabuk`]: [`${I}/madinah-to-tabuk`],
  [`${I}/riyadh-to-hail`]: [`${I}/riyadh-to-buraydah`],
  [`${U}/jeddah-airport-to-madinah`]: [`${I}/madinah-to-makkah`, `${U}/private-umrah-chauffeur`],
  [`${U}/madinah-airport-to-makkah`]: [`${I}/makkah-to-madinah`, `${U}/makkah-ziyarat`, `${U}/family-umrah-transport`],
  [`${A}/riyadh-airport`]: [`${C}/riyadh`],
  [`${A}/jeddah-airport`]: [`${C}/jeddah`, `${U}/group-umrah-transport`],
  [`${A}/madinah-airport`]: [`${C}/madinah`],
  [`${A}/vip-airport-transfer`]: [`${A}/private-airport-pickup`, `${A}/airport-to-hotel`],
  [`${A}/dammam-airport`]: [`${A}/al-ahsa-airport`],
};

export function applyCrawlLinks(pages: ServicePage[]) {
  const byPath = new Map(pages.map((p) => [p.path, p]));
  for (const [source, targets] of Object.entries(crawlLinks)) {
    const page = byPath.get(source);
    if (!page) throw new Error(`crawlLinks: unknown source page ${source}`);
    for (const t of targets) {
      if (!byPath.has(t)) throw new Error(`crawlLinks: unknown target page ${t}`);
      if (t !== source && !page.related.includes(t)) page.related.push(t);
    }
  }
}
