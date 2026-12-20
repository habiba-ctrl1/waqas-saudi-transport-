import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { inSaudiPages, RIYADH_CITY } from "@/content/in-saudi-2026-12-20";
import { routePrefill } from "@/content/route-prefill";

describe("In-Saudi rides: Riyadh city page, Jeddah to Rabigh, Riyadh to Sakaka (2026-12-20)", () => {
  it("adds two route pages, each linked from at least two existing pages, with a route prefill", () => {
    expect(inSaudiPages.map((p) => p.path.split("/").pop())).toEqual(["jeddah-to-rabigh", "riyadh-to-sakaka"]);
    for (const p of inSaudiPages) {
      expect(getPage(p.path), p.path).toBeDefined();
      const inbound = pages.filter((q) => !inSaudiPages.includes(q) && q.related.includes(p.path));
      expect(inbound.length, p.path).toBeGreaterThanOrEqual(2);
      expect(routePrefill[p.path], p.path).toBeDefined();
    }
  });

  it("keeps titles, descriptions and FAQs inside the limits and claims no prices", () => {
    for (const p of [...inSaudiPages, getPage(RIYADH_CITY)!]) {
      for (const l of ["en", "ar"] as const) {
        const c = p.copy[l];
        expect(c.title.length, `${p.path} ${l} title`).toBeLessThanOrEqual(48);
        expect(c.description.length, `${p.path} ${l} description`).toBeLessThanOrEqual(175);
        expect(c.faqs.length, `${p.path} ${l} faqs`).toBeGreaterThanOrEqual(5);
      }
      expect(JSON.stringify(p.copy), p.path).not.toMatch(/\bSAR\b|ريال|\brated\b|licensed operator|official partner|24\/7/i);
    }
  });

  it("rewrites the Riyadh city page without links to removed pages and keeps its old outbound routes", () => {
    const en = JSON.stringify(getPage(RIYADH_CITY)!.copy.en);
    expect(en).not.toMatch(/hourly driver|full-day driver/i);
    for (const target of ["luxury-transportation/riyadh", "services/intercity-transfers/riyadh-to-muscat", "services/intercity-transfers/riyadh-to-amman", "services/airport-transfers/riyadh-airport"])
      expect(en, target).toContain(`](${target})`);
    expect(JSON.stringify(getPage(RIYADH_CITY)!.copy.ar)).toMatch(/مشاوير/);
  });

  it("keeps Arabic copy free of Latin words except the brand", () => {
    for (const p of [...inSaudiPages, getPage(RIYADH_CITY)!]) {
      const ar = JSON.stringify(p.copy.ar).replace(/\]\([^)]*\)/g, "]").replace(/RideSaudi/g, "");
      const values = ar.replace(/"(nav|title|description|h1|eyebrow|answer|summary|sections|h|p|list|table|head|rows|checklist|items|faqs|q|a)":/g, "");
      expect(values, p.path).not.toMatch(/[A-Za-z]{2,}/);
    }
  });
});
