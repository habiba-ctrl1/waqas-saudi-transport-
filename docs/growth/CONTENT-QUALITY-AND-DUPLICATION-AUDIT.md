# Content quality and duplication audit

Date: 2026-12-20. Method: the repository's own build-time and test checks (they run on every build), plus the 14 Dec live crawl.

## Automated guards already in place
| Guard | Where |
|---|---|
| No duplicate title, description or H1 across all pages; every page has Arabic; no broken internal links; no orphans | `validateRegistry()` in src/content/registry.ts (build fails) |
| No FAQ question repeated verbatim on two pages | `scopeDuplicateFaqs()` in registry.ts |
| Titles ≤ 60 characters with " \| RideSaudi" | tests/seo-growth.test.ts |
| One-way eyebrow when the reverse page exists | tests/seo-growth.test.ts |
| 3+ inline links into each inbound cross-border page | tests/cross-border.test.ts |
| Old phone number never appears | `git grep "3544560"` before deploy |

## Live crawl (14 Dec, reports/GSC-DIAGNOSIS.md)
514/514 URLs 200, 0 non-self canonicals, 0 noindex, hreflang on every page, 0 duplicate titles, every URL ≥ 3 internal links
and ≥ 700 words. No harmful cannibalisation: the 82 "page with redirect" items are old URL forms that 308 to the canonical.

## doha-to-dammam vs its neighbours (new page, 20 Dec)
| Page | Angle | Overlap check |
|---|---|---|
| dammam-to-doha | Saudi side out: Saudi pickups, Qatar entry, Doha destinations | different pickup, documents, destinations, FAQs |
| doha-to-riyadh | Qatar side in, to Riyadh via Al Ahsa and Route 10 | different destination; shares only the Hamad → Al Hofuf and Hamad → Dammam table rows (same verified figures) |
| doha-to-dammam | Qatar side in, Hamad airport arrivals, Eastern Province drop-offs, DMM onward flights, round trips | 5 new FAQs, none repeated elsewhere |

## Open risks
- Many route pages share the same section pattern (pickup / border / drop-off / documents / vehicles). That is a template
  of headings, not of text; keep every paragraph route-specific.
- Blog distance guides and route pages answer the same "how far" question for AlUla routes; the 14 Dec read showed the guides
  take the impressions. Acceptable while the guides link to the booking page.
