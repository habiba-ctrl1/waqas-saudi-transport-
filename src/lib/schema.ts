import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "@/content/types";
import { childrenOf, trail } from "@/content/registry";
import { getImage } from "@/content/images";
import { jordanPages } from "@/content/jordan";
import { JORDAN_ONLY_PATHS, jordanDomesticPages } from "@/content/jordan-domestic";
import { pageUrl, localeUrl, SITE_URL } from "@/lib/site";
import { CONTACT } from "@/config/contact";
import { CITY } from "@/content/auto-links";

/** The single Organization node (with official contact points), shared by every page's JSON-LD graph. */
export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "RideSaudi",
    url: SITE_URL,
    email: CONTACT.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        url: `https://wa.me/${CONTACT.whatsapp}`,
        email: CONTACT.email,
        availableLanguage: ["English", "Arabic"],
        areaServed: "SA",
      },
    ],
  };
}

/** Heavy transport city pages state the places they cover in visible copy; mirror those (and nothing more) in areaServed. */
const heavyAreas: Record<string, Record<Locale, string[]>> = {
  riyadh: { en: ["Riyadh", "Al Kharj", "Diriyah"], ar: ["الرياض", "الخرج", "الدرعية"] },
  jeddah: { en: ["Jeddah", "Makkah", "Rabigh"], ar: ["جدة", "مكة المكرمة", "رابغ"] },
  dammam: { en: ["Dammam", "Al Khobar", "Jubail"], ar: ["الدمام", "الخبر", "الجبيل"] },
};
const HEAVY_HUB = "services/recovery-heavy-transport";
const JORDAN_PATHS = new Set([...jordanPages, ...jordanDomesticPages].map((p) => p.path));
function areaServed(path: string, locale: Locale) {
  const areas = path.startsWith(`${HEAVY_HUB}/`) ? heavyAreas[path.split("/").pop() ?? ""] : undefined;
  if (areas) return areas[locale].map((name) => ({ "@type": "City", name }));
  const saudi = { "@type": "Country", name: locale === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia" };
  // Saudi–Jordan cross-border pages (src/content/jordan.ts) serve both countries, as their visible copy says.
  if (JORDAN_ONLY_PATHS.has(path)) return { "@type": "Country", name: locale === "ar" ? "الأردن" : "Jordan" };
  if (JORDAN_PATHS.has(path)) return [saudi, { "@type": "Country", name: locale === "ar" ? "الأردن" : "Jordan" }];
  // Location pages: name the cities in the URL (and so in the page's title and H1) before the country.
  const cities = citiesInPath(path).map((k) => ({ "@type": "City", name: CITY[k][locale === "ar" ? 1 : 0][0] }));
  return cities.length ? [...cities, saudi] : saudi;
}

/** City slugs a location page is about: "intercity-transfers/jeddah-to-umluj" -> jeddah, umluj; "city-transport/abha" -> abha. */
export function citiesInPath(path: string): string[] {
  const m = path.match(/^services\/(intercity-transfers|city-transport|airport-transfers|tourism-transport)\/([a-z-]+)$/);
  if (!m) return [];
  const slug = m[2].replace(/-airport$/, "");
  const parts = m[1] === "intercity-transfers" ? slug.split("-to-") : [slug];
  return parts.filter((k) => k in CITY);
}

const home = (l: Locale) => (l === "ar" ? "الرئيسية" : "Home");

/**
 * JSON-LD for a content page. Everything here mirrors visible page content:
 * no ratings, reviews, prices, awards or credentials are ever emitted.
 */
export function pageSchema(page: ServicePage, locale: Locale) {
  const c = page.copy[locale];
  const url = pageUrl(locale, page.path);
  const crumbs = trail(page);
  const isHub = page.path === "services";
  const img = getImage(page.path);

  const graph: Record<string, unknown>[] = [
    organizationSchema(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "RideSaudi",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["en", "ar"],
    },
    {
      "@type": isHub ? "CollectionPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: c.title,
      description: c.description,
      inLanguage: locale,
      dateModified: page.updated,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(img ? { primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${img.src}`, width: img.width, height: img.height, caption: img.alt[locale] } } : {}),
      ...(isHub ? {} : { about: { "@id": `${url}#service` } }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home(locale), item: localeUrl(locale) },
        ...crumbs.map((p, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: p.copy[locale].nav,
          item: pageUrl(locale, p.path),
        })),
      ],
    },
  ];

  if (!isHub) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: c.h1,
      serviceType: c.nav,
      description: c.answer,
      url,
      inLanguage: locale,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: areaServed(page.path, locale),
      ...(page.path === HEAVY_HUB
        ? { hasOfferCatalog: { "@type": "OfferCatalog", name: c.nav, itemListElement: childrenOf(page.path).map((k) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${pageUrl(locale, k.path)}#service`, name: k.copy[locale].nav, url: pageUrl(locale, k.path) } })) } }
        : {}),
    });
  }

  // FAQ markup mirrors the visible FAQ list exactly.
  graph.push({
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: locale,
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });

  return { "@context": "https://schema.org", "@graph": graph };
}
