import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { redSeaPages } from "@/content/red-sea-2026-12-16";
import { citiesInPath, pageSchema } from "@/lib/schema";

describe("Red Sea coast cluster (2026-12-16)", () => {
  it("adds four Umluj pages, each linked from at least one existing page", () => {
    expect(redSeaPages).toHaveLength(4);
    for (const p of redSeaPages) {
      expect(getPage(p.path), p.path).toBeDefined();
      const inbound = pages.filter((q) => q.path !== p.path && !redSeaPages.includes(q) && q.related.includes(p.path));
      expect(inbound.length, p.path).toBeGreaterThanOrEqual(1);
    }
  });

  it("claims no prices, ratings or resort partnerships", () => {
    for (const p of redSeaPages) {
      const text = JSON.stringify(p.copy);
      expect(text).not.toMatch(/SAR|ريال|\d+(\.\d+)? ?stars?|rated|partner resort|official partner/i);
    }
  });
});

describe("schema areaServed names the cities of a location page", () => {
  it("reads cities from route, city and airport paths", () => {
    expect(citiesInPath("services/intercity-transfers/jeddah-to-umluj")).toEqual(["jeddah", "umluj"]);
    expect(citiesInPath("services/city-transport/abha")).toEqual(["abha"]);
    expect(citiesInPath("services/airport-transfers/jeddah-airport")).toEqual(["jeddah"]);
    expect(citiesInPath("services/airport-transfers/al-wajh-airport")).toEqual([]);
    expect(citiesInPath("services/umrah-transport/makkah-ziyarat")).toEqual([]);
  });

  it("emits City nodes before the country, in the page language", () => {
    const page = getPage("services/intercity-transfers/jeddah-to-umluj")!;
    const svc = (pageSchema(page, "ar")["@graph"] as Record<string, unknown>[]).find((n) => n["@type"] === "Service")!;
    expect(svc.areaServed).toEqual([
      { "@type": "City", name: "جدة" },
      { "@type": "City", name: "أملج" },
      { "@type": "Country", name: "المملكة العربية السعودية" },
    ]);
  });
});

describe("no overlap with Taxi Saudi Arabia's Red Sea airport page", () => {
  it("has no Red Sea airport page or link on this site", () => {
    expect(getPage("services/airport-transfers/red-sea-airport")).toBeUndefined();
    expect(JSON.stringify(pages)).not.toContain("red-sea-airport");
  });
});
