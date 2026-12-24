# AIO, GEO and LLM visibility strategy

Date: 2026-12-20. No AI-citation data was measured (Ahrefs Brand Radar needs a paid plan). Nothing here promises AI visibility.

## Entity (keep identical everywhere: site, schema, llms.txt, Google Business Profile, directories)
- Name: **RideSaudi**
- Category: private transportation booking and coordination platform
- Market: Saudi Arabia and supported GCC / Jordan cross-border routes
- Model: pre-booked private rides arranged through independent transportation partners. **Never** "our fleet" or fleet owner.
- Contact: WhatsApp +966 53 854 7672 only (src/config/contact.ts). Hours: replies within 15 minutes, 8 am – 12 am KSA.

## What is already in place
- Answer-first opening (`answer` field) on every service page: a direct, factual 2–3 sentence reply with the verified distance.
- FAQs written as standalone question/answer pairs, unique site-wide (`scopeDuplicateFaqs`).
- Organization / WebSite / Service / BreadcrumbList / FAQPage JSON-LD; Article on guides. No aggregateRating, reviews,
  awards, licences or addresses.
- `/llms.txt` generated from the registry (every page, plain text, no link markup). Treated as a discovery aid only.
- Official-source links for documents (Saudi visa portal, Qatar MOI, KFCA) instead of restating rules.

## Questions from the brief and the page that answers each
| Question | Answering page |
|---|---|
| Can I book a private car from Riyadh to Doha? | riyadh-to-doha (answer + FAQ) |
| How can I travel from Doha to Dammam by private car? | **doha-to-dammam** (new 20 Dec) |
| Is a private transfer available from Dubai to Riyadh? | dubai-to-riyadh |
| Which airport transfer options are available in Riyadh? | airport-transfers/riyadh-airport |
| Can a family travel from Jeddah Airport to Makkah in one private vehicle? | umrah-transport/jeddah-airport-to-makkah |
| What information is needed to arrange a cross-border transfer? | blog/cross-border-private-transfer-checklist + every route's checklist |

## Next
1. Third-party consistency matters more than on-site work now: Google Business Profile (needs an address the owner can
   verify), Bing Places, two or three travel directories, using the exact entity text above.
2. Measure: once a month, ask ChatGPT search, Perplexity and Gemini the six questions above and log whether RideSaudi is cited.
