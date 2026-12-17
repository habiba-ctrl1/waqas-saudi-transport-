import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { gulfUmrahPages } from "@/content/gulf-umrah-2026-12-17";
import { routePrefill } from "@/content/route-prefill";

describe("Umrah by road from the Gulf (2026-12-17)", () => {
  it("adds Dubai, Doha, Kuwait and Bahrain to Makkah, each linked from at least two existing pages", () => {
    expect(gulfUmrahPages.map((p) => p.path.split("/").pop())).toEqual(["dubai-to-makkah", "doha-to-makkah", "kuwait-to-makkah", "bahrain-to-makkah"]);
    for (const p of gulfUmrahPages) {
      expect(getPage(p.path), p.path).toBeDefined();
      const inbound = pages.filter((q) => !gulfUmrahPages.includes(q) && q.related.includes(p.path));
      expect(inbound.length, p.path).toBeGreaterThanOrEqual(2);
      expect(routePrefill[p.path], p.path).toBeDefined();
    }
  });

  it("names the Miqat, says private only and claims no prices or permits", () => {
    for (const p of gulfUmrahPages) {
      const en = JSON.stringify(p.copy.en);
      const ar = JSON.stringify(p.copy.ar);
      expect(en).toMatch(/Qarn al-Manazil/);
      expect(ar).toMatch(/قرن المنازل/);
      expect(en).toMatch(/does not sell (shared )?seats|not sell shared seats|for your party only/);
      expect(en + ar).not.toMatch(/SAR|ريال|rated|licensed operator|official partner/i);
    }
  });
});
