import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { crossBorderPhase5Pages } from "@/content/cross-border-2026-12-17";
import { routePrefill } from "@/content/route-prefill";

describe("Cross-border phase 5: Oman, Umrah from Oman and Jordan, Dammam to Abu Dhabi (2026-12-17)", () => {
  it("adds five pages, each linked from at least two existing pages, with a route prefill on route pages", () => {
    expect(crossBorderPhase5Pages.map((p) => p.path.split("/").pop())).toEqual(["oman", "riyadh-to-muscat", "muscat-to-makkah", "amman-to-makkah", "dammam-to-abu-dhabi"]);
    for (const p of crossBorderPhase5Pages) {
      expect(getPage(p.path), p.path).toBeDefined();
      const inbound = pages.filter((q) => !crossBorderPhase5Pages.includes(q) && q.related.includes(p.path));
      expect(inbound.length, p.path).toBeGreaterThanOrEqual(2);
      if (p.path.includes("intercity-transfers")) expect(routePrefill[p.path], p.path).toBeDefined();
    }
  });

  it("keeps titles, descriptions and FAQs inside the limits and claims no prices", () => {
    for (const p of crossBorderPhase5Pages) {
      for (const l of ["en", "ar"] as const) {
        const c = p.copy[l];
        expect(c.title.length, `${p.path} ${l} title`).toBeLessThanOrEqual(48);
        expect(c.description.length, `${p.path} ${l} description`).toBeLessThanOrEqual(175);
        expect(c.faqs.length, `${p.path} ${l} faqs`).toBeGreaterThanOrEqual(4);
      }
      expect(JSON.stringify(p.copy), p.path).not.toMatch(/\bSAR\b|ريال|\brated\b|licensed operator|official partner/i);
    }
  });

  it("names the Miqat on the Umrah pages and says the car is private", () => {
    const muscat = getPage("services/intercity-transfers/muscat-to-makkah")!;
    const amman = getPage("services/intercity-transfers/amman-to-makkah")!;
    expect(JSON.stringify(muscat.copy.en)).toMatch(/Qarn al-Manazil/);
    expect(JSON.stringify(muscat.copy.ar)).toMatch(/قرن المنازل/);
    expect(JSON.stringify(amman.copy.en)).toMatch(/Dhul Hulayfah/);
    expect(JSON.stringify(amman.copy.ar)).toMatch(/ذي الحليفة/);
    for (const p of [muscat, amman]) expect(JSON.stringify(p.copy.en)).toMatch(/does not sell shared seats|for your (family|party) only/);
  });

  it("keeps Arabic copy free of Latin words except the brand", () => {
    for (const p of crossBorderPhase5Pages) {
      const ar = JSON.stringify(p.copy.ar).replace(/\]\([^)]*\)/g, "]").replace(/RideSaudi/g, "");
      const values = ar.replace(/"(nav|title|description|h1|eyebrow|answer|summary|sections|h|p|list|table|head|rows|checklist|items|faqs|q|a)":/g, "");
      expect(values, p.path).not.toMatch(/[A-Za-z]{2,}/);
    }
  });
});
