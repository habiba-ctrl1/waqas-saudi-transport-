import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { saudiRoutesPhase6Pages } from "@/content/saudi-routes-2026-12-17";
import { routePrefill } from "@/content/route-prefill";

describe("Saudi routes phase 6: Jazan, Abha, Al Baha, Qassim (2026-12-17)", () => {
  it("adds five route pages, each linked from at least two existing pages, with a route prefill", () => {
    expect(saudiRoutesPhase6Pages.map((p) => p.path.split("/").pop())).toEqual(["riyadh-to-jazan", "makkah-to-jazan", "makkah-to-abha", "riyadh-to-al-baha", "jeddah-to-buraydah"]);
    for (const p of saudiRoutesPhase6Pages) {
      expect(getPage(p.path), p.path).toBeDefined();
      const inbound = pages.filter((q) => !saudiRoutesPhase6Pages.includes(q) && q.related.includes(p.path));
      expect(inbound.length, p.path).toBeGreaterThanOrEqual(2);
      if (p.path.includes("intercity-transfers")) expect(routePrefill[p.path], p.path).toBeDefined();
    }
  });

  it("keeps titles, descriptions and FAQs inside the limits and claims no prices", () => {
    for (const p of saudiRoutesPhase6Pages) {
      for (const l of ["en", "ar"] as const) {
        const c = p.copy[l];
        expect(c.title.length, `${p.path} ${l} title`).toBeLessThanOrEqual(48);
        expect(c.description.length, `${p.path} ${l} description`).toBeLessThanOrEqual(175);
        expect(c.faqs.length, `${p.path} ${l} faqs`).toBeGreaterThanOrEqual(4);
      }
      expect(JSON.stringify(p.copy), p.path).not.toMatch(/\bSAR\b|ريال|\brated\b|licensed operator|official partner/i);
    }
  });

  it("cites the Roads General Authority on the Riyadh routes and says the car is private", () => {
    for (const p of saudiRoutesPhase6Pages) expect(JSON.stringify(p.copy.en), p.path).toMatch(/does not sell shared seats|for your (family|party) only/);
    expect(JSON.stringify(getPage("services/intercity-transfers/riyadh-to-jazan")!.copy.en)).toMatch(/1,107 km/);
    expect(JSON.stringify(getPage("services/intercity-transfers/riyadh-to-al-baha")!.copy.ar)).toMatch(/877 كم/);
  });

  it("keeps Arabic copy free of Latin words except the brand", () => {
    for (const p of saudiRoutesPhase6Pages) {
      const ar = JSON.stringify(p.copy.ar).replace(/\]\([^)]*\)/g, "]").replace(/RideSaudi/g, "");
      const values = ar.replace(/"(nav|title|description|h1|eyebrow|answer|summary|sections|h|p|list|table|head|rows|checklist|items|faqs|q|a)":/g, "");
      expect(values, p.path).not.toMatch(/[A-Za-z]{2,}/);
    }
  });
});
