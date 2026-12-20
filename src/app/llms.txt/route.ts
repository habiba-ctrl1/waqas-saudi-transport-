import { pages } from "@/content/registry";
import { pageUrl, SITE_URL } from "@/lib/site";
import { blogPosts } from "@/content/blog/posts";
import { legalPages } from "@/content/legal";
import { PARTNER_PATHS, partnerPages } from "@/content/partners";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text map of the site for language models and AI search tools.
 * Generated from the content registry so it never drifts from the real pages.
 * It does not guarantee indexing, citations or rankings.
 */
export function GET() {
  const section = (locale: "en" | "ar") =>
    pages.map((p) => `- [${p.copy[locale].nav}](${pageUrl(locale, p.path)}): ${p.copy[locale].summary}`).join("\n");

  const guides = (["en", "ar"] as const)
    .flatMap((l) => blogPosts.map((b) => `- [${b.copy[l].nav}](${pageUrl(l, `blog/${b.slug}`)})`))
    .join("\n");

  const body = `# RideSaudi

> RideSaudi arranges pre-booked private transport in Saudi Arabia: airport transfers, Umrah transport, intercity journeys, private chauffeurs, event transportation and luxury transportation. Every journey is quoted individually and arranged only after the customer confirms. The website collects enquiries; an enquiry is not a confirmed reservation. No fixed fares are published.

## Key facts
- Website: ${SITE_URL}/
- Languages: English (/en/) and Arabic (/ar/, right-to-left)
- Booking model: enquiry first, quotation, then confirmation
- RideSaudi is a booking and enquiry service: journeys are carried out by the transport partners it books with, and RideSaudi does not claim to own every vehicle or employ every driver
- Every journey is private: the vehicle is reserved for one customer party only. RideSaudi does not sell shared seats or combine separate bookings in one car.
- Vehicles that can be requested, each with a driver supplied by transport partners: sedans (Toyota Camry, Hyundai Sonata, Ford Taurus), SUVs (GMC Yukon, Chevrolet Suburban, Chevrolet Tahoe, Toyota Prado), Hyundai Staria van, luxury and VIP SUVs. Models and availability are confirmed per quotation
- Route availability is confirmed per quotation, not published as a fleet or route list
- Not affiliated with any religious or government authority; does not issue Umrah visas or permits

## Riyadh coverage
- Riyadh city hub: private car with a driver by trip, hour or day, plus airport, sightseeing, events and intercity routes: ${SITE_URL}/en/services/city-transport/riyadh/ (Arabic: ${SITE_URL}/ar/services/city-transport/riyadh/)
- Routes from Riyadh are quoted individually and can be requested in either direction: Dammam, Jeddah, Makkah, Madinah, Al Ahsa, AlUla, Taif, Abha, Tabuk, Hail, Buraydah, Jubail, Yanbu, Hafar Al Batin, and cross-border to Doha, Dubai, Manama and Kuwait City.
- Prices are not published. Road distance and driving time are stated on a route page only where they have been checked; entry rules for cross-border journeys must be checked with official authorities.

## Jeddah coverage
- Jeddah city hub and King Abdulaziz Airport transfers: ${SITE_URL}/en/services/city-transport/jeddah/ and ${SITE_URL}/en/services/airport-transfers/jeddah-airport/
- Private intercity routes from Jeddah, each requestable in both directions: Riyadh, Dammam, AlUla, Jazan, Abha, Makkah, Madinah, Taif and Yanbu. Each direction has its own page (for example /en/services/intercity-transfers/jeddah-to-dammam/ and /en/services/intercity-transfers/dammam-to-jeddah/; Arabic under /ar/).
- Distances quoted on route pages are approximate public mapping figures before stops; prices and availability are confirmed per quotation.

## Jordan coverage
- Inside Jordan (private car with a driver, quoted per trip): ${SITE_URL}/en/services/tourism-transport/jordan/ (Arabic: ${SITE_URL}/ar/services/tourism-transport/jordan/). Queen Alia International Airport (AMM) and Aqaba King Hussein International Airport (AQJ) transfers; Amman to Petra, the Dead Sea, Wadi Rum and Aqaba; Aqaba to Petra and Wadi Rum; Petra to Wadi Rum; Dead Sea to Petra. Each route page covers both directions.
- Saudi Arabia to Jordan by road: ${SITE_URL}/en/services/cross-border-transfers/jordan/ (crossings: Al-Haditha/Al-Omari, Halat Ammar/Al-Mudawwara, Haql area/Al-Durra). Routes: Tabuk to Amman, Tabuk to Aqaba, Haql to Aqaba, NEOM to Aqaba, Duba to Aqaba, Umluj to Aqaba, Riyadh to Amman.
- Ordinary cars stop at the Wadi Rum Visitor Centre or Rum village; desert camps use licensed 4x4s inside the protected area. Entry tickets, guides, visas and border processing are not included or promised.

## Oman and Umrah by road from abroad
- Saudi Arabia to Oman by road: ${SITE_URL}/en/services/cross-border-transfers/oman/ (Arabic under /ar/). Two roads: the direct Empty Quarter road (one border, Rub' al Khali and Ramlat Khaylah, opened December 2021) or through the UAE (two borders). Route: Riyadh to Muscat, ${SITE_URL}/en/services/intercity-transfers/riyadh-to-muscat/.
- Umrah by road in one private car, with the Miqat stop: from Oman (${SITE_URL}/en/services/intercity-transfers/muscat-to-makkah/), Jordan through Madinah (${SITE_URL}/en/services/intercity-transfers/amman-to-makkah/), and from Dubai, Doha, Kuwait and Bahrain.
- Eastern Province to the UAE: Dammam to Abu Dhabi and Dammam to Dubai through the Al Batha and Ghuwaifat crossing.

## Heavy transport, satha recovery and machinery haulage
- Category hub: ${SITE_URL}/en/services/recovery-heavy-transport/ (Arabic: ${SITE_URL}/ar/services/recovery-heavy-transport/)
- Recovery trucks (satha, flatbed tow truck) for broken-down and accident cars and SUVs, hydraulic (full-down) satha on request, truck and heavy vehicle recovery by lowbed or tow truck when a partner confirms it, car transport between cities, lowbed and flatbed trailer transport (arranged per move with tractor head and driver), excavator, wheel loader (shuwel), forklift and crane transport, oversized loads and industrial machinery relocation.
- Focus regions: Riyadh (with Al Kharj, Sudair, Diriyah), Jeddah (with Makkah, Rabigh, KAEC, Yanbu) and Dammam (with Al Khobar, Dhahran, Jubail, Qatif, Ras Tanura, Al Ahsa); intercity moves across Saudi Arabia quoted per job.
- Every job is quoted from the load's weight, dimensions and route. No fixed prices, response times or 24/7 dispatch are published. No roadside repairs, fuel delivery or jump-starts. Exceptional-load permits are checked per load against current Roads General Authority rules.

## Luxury, sports and exotic car recovery and transport
- Main page: ${SITE_URL}/en/services/recovery-heavy-transport/luxury-car-recovery/ (Arabic: ${SITE_URL}/ar/services/recovery-heavy-transport/luxury-car-recovery/)
- Enclosed car transport (closed carrier, Arabic سطحة مغلقة): ${SITE_URL}/en/services/recovery-heavy-transport/luxury-car-recovery/enclosed-car-transport/ (Arabic under /ar/)
- Three methods: hydraulic half-down recovery (deck slides and tilts until its tail touches the road, Arabic نص هيدروليك / نص نزول), hydraulic full-down recovery (whole deck lowers almost flat, Arabic فل داون, for supercars and lowered cars) and fully enclosed transport. Half-down and full-down are open flatbeds; enclosed is a closed carrier.
- Requests for luxury cars (Rolls-Royce, Bentley, Mercedes S-Class and Maybach, BMW 7 Series, Range Rover, G-Class), sports cars (Porsche 911, Corvette, AMG GT, BMW M, Audi R8) and supercars (Lamborghini, Ferrari, McLaren, Aston Martin, Bugatti, Maserati). Suitability of each car (dimensions, weight, ground clearance, loading) is confirmed per job.
- RideSaudi arranges these jobs through independent recovery partners; it does not own recovery trucks. Truck type, availability and price are confirmed in writing before anything moves. No insurance cover, 24/7 service or fixed prices are promised.

## Guides
${guides}

## About, contact and policies
${(["en", "ar"] as const).flatMap((l) => legalPages.map((p) => `- [${p.copy[l].nav}](${pageUrl(l, p.slug)})`)).join("\n")}

## Transport partners (vehicle owners and companies, not job seekers)
RideSaudi works with independent vehicle owners and transport companies. Owners of lowbeds, flatbeds, equipment carriers, recovery trucks and passenger vehicles can apply; every application is verified by hand, partners quote their own price, terms are agreed before any job, and no jobs or income are guaranteed.
${(["en", "ar"] as const).flatMap((l) => (["heavy", "passenger"] as const).map((k) => `- [${partnerPages[k][l].nav}](${pageUrl(l, PARTNER_PATHS[k])})`)).join("\n")}

## Services (English)
${section("en")}

## الخدمات (العربية)
${section("ar")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
