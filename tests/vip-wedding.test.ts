import { describe, expect, it } from "vitest";
import { getPage, pages } from "@/content/registry";
import { vipWeddingPages } from "@/content/vip-wedding-2026-12-17";
import { navItems } from "@/lib/nav";

describe("VIP and wedding categories (2026-12-17)", () => {
  it("adds seven pages, each linked from at least two other pages", () => {
    expect(vipWeddingPages).toHaveLength(7);
    for (const p of vipWeddingPages) {
      expect(getPage(p.path), p.path).toBeDefined();
      const inbound = pages.filter((q) => q.path !== p.path && q.related.includes(p.path));
      expect(inbound.length, p.path).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps titles and descriptions inside the limits and claims no prices", () => {
    for (const p of [...vipWeddingPages, getPage("luxury-transportation")!, getPage("services/event-transportation/wedding-transport")!]) {
      for (const l of ["en", "ar"] as const) {
        const c = p.copy[l];
        expect(c.title.length, `${p.path} ${l} title`).toBeLessThanOrEqual(48);
        expect(c.description.length, `${p.path} ${l} description`).toBeLessThanOrEqual(175);
        expect(c.faqs.length, `${p.path} ${l} faqs`).toBeGreaterThanOrEqual(4);
      }
      expect(JSON.stringify(p.copy), p.path).not.toMatch(/\bSAR\b|ريال|\brated\b|licensed operator|official partner/i);
    }
  });

  it("keeps Arabic copy free of Latin words except the brand", () => {
    for (const p of vipWeddingPages) {
      const ar = JSON.stringify(p.copy.ar).replace(/\]\([^)]*\)/g, "]").replace(/RideSaudi/g, "");
      const values = ar.replace(/"(nav|title|description|h1|eyebrow|answer|summary|sections|h|p|list|table|head|rows|checklist|items|faqs|q|a)":/g, "");
      expect(values, p.path).not.toMatch(/[A-Za-z]{2,}/);
    }
  });

  it("shows the VIP and wedding pages in the main menu", () => {
    const lux = navItems.find((n) => n.key === "luxury")!.children ?? [];
    const ev = navItems.find((n) => n.key === "events")!.children ?? [];
    expect(lux).toContain("luxury-transportation/riyadh");
    expect(ev).toContain("services/event-transportation/wedding-transport/bridal-car");
    for (const path of [...lux, ...ev]) expect(getPage(path), path).toBeDefined();
  });
});
